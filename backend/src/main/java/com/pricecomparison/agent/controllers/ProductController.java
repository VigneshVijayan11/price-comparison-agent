package com.pricecomparison.agent.controllers;

import com.pricecomparison.agent.models.PriceHistory;
import com.pricecomparison.agent.models.Product;
import com.pricecomparison.agent.repositories.PriceHistoryRepository;
import com.pricecomparison.agent.repositories.ProductRepository;
import com.pricecomparison.agent.services.GeminiService;
import com.pricecomparison.agent.services.RecommendationService;
import com.pricecomparison.agent.services.ScraperService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.Collections;
import java.util.List;
import java.util.Map;
import java.util.Objects;

/**
 * GET /api/products/search?q=iPhone
 * GET /api/compare/{productId}
 * POST /api/recommend
 */
@RestController
@RequestMapping("/api/products")
public class ProductController {

    @Autowired
    private ScraperService scraperService;

    @Autowired
    private GeminiService geminiService;

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private PriceHistoryRepository priceHistoryRepository;

    @Autowired
    private RecommendationService recommendationService;

    /**
     * Main search endpoint. Scrapes prices, gets AI recommendation, saves to DB.
     */
    @GetMapping("/search")
    public ResponseEntity<Product> searchProduct(
            @RequestParam String q,
            @AuthenticationPrincipal UserDetails userDetails) {
        // 1. Fetch offers and specs, then sort offers by price ascending
        List<Product.StoreOffer> offers = scraperService.scrapeOffers(q);
        offers.sort(java.util.Comparator.comparingDouble(Product.StoreOffer::getPrice));
        Map<String, String> specs = scraperService.getSpecs(q);

        // 2. Build and persist product
        Product product = Product.builder()
                .name(q)
                .offers(offers)
                .specifications(specs)
                .build();
        Product savedProduct = Objects.requireNonNull(productRepository.save(product), "Persisted product must not be null");
        product = savedProduct;

        // 3. Handle Price History (Simulate data if none exists, else record new snapshot)
        String productId = product.getId();
        List<PriceHistory> existingHistory = priceHistoryRepository.findByProductIdOrderByRecordedAtDesc(productId);

        if (existingHistory.isEmpty()) {
            // GENERATE SIMULATED DATA FOR COOL CHARTS (Demo mode)
            java.time.LocalDateTime now = java.time.LocalDateTime.now();
            for (int i = 7; i > 0; i--) {
                java.time.LocalDateTime pastDate = now.minusDays(i).plusHours((long)(Math.random() * 5));
                for (Product.StoreOffer offer : offers) {
                    double historicalPrice = offer.getPrice() * (1 + (Math.random() * 0.1 - 0.05)); // +/- 5%
                    PriceHistory historyEntry = PriceHistory.builder()
                            .productId(productId)
                            .productName(q)
                            .storeName(offer.getStoreName())
                            .price(Math.round(historicalPrice * 100.0) / 100.0)
                            .currency(offer.getCurrency())
                            .recordedAt(pastDate)
                            .build();
                    Objects.requireNonNull(priceHistoryRepository.save(historyEntry), "Persisted price history entry must not be null");
                }
            }
        }

        // Record current snapshot if last one was > 1 hour ago
        boolean shouldRecordNow = existingHistory.isEmpty() || 
            existingHistory.get(0).getRecordedAt().isBefore(java.time.LocalDateTime.now().minusHours(1));

        if (shouldRecordNow) {
            for (Product.StoreOffer offer : offers) {
                PriceHistory historyEntry = PriceHistory.builder()
                        .productId(productId)
                        .productName(q)
                        .storeName(offer.getStoreName())
                        .price(offer.getPrice())
                        .currency(offer.getCurrency())
                        .build();
                Objects.requireNonNull(priceHistoryRepository.save(historyEntry), "Persisted price history entry must not be null");
            }
        }

        // 4. Get AI recommendation from Gemini
        String offerSummary = "Product: " + q + "\nOffers:\n" + offers.toString();
        String recommendation = geminiService.getRecommendation(offerSummary);

        Product.ReviewSummary aiSummary = Product.ReviewSummary.builder()
                .source("Gemini AI Agent")
                .summary(recommendation)
                .build();
        product.setReviewSummaries(Collections.singletonList(aiSummary));

        // 5. Record search event for recommendation engine (only for logged-in users)
        if (userDetails != null) {
            recommendationService.recordSearch(userDetails.getUsername(), q);
        }

        return ResponseEntity.ok(product);
    }

    /**
     * Get a detailed view of a specific product by its MongoDB ID.
     */
    @GetMapping("/compare/{productId}")
    public ResponseEntity<?> compareProduct(@PathVariable String productId) {
        String normalizedProductId = Objects.requireNonNull(productId, "productId must not be null");
        return productRepository.findById(normalizedProductId)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/history/{productId}")
    public ResponseEntity<List<PriceHistory>> getHistory(@PathVariable String productId) {
        return ResponseEntity.ok(priceHistoryRepository.findByProductIdOrderByRecordedAtDesc(productId));
    }

    /**
     * POST /api/recommend — accepts raw offer data and returns an AI recommendation.
     */
    @PostMapping("/recommend")
    public ResponseEntity<Map<String, String>> recommend(@RequestBody Map<String, String> body) {
        String data = body.getOrDefault("data", "");
        String recommendation = geminiService.getRecommendation(data);
        return ResponseEntity.ok(Map.of("recommendation", recommendation));
    }
}
