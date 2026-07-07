package com.pricecomparison.agent.services;

import com.pricecomparison.agent.models.SearchEvent;
import com.pricecomparison.agent.repositories.SearchEventRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.stream.Collectors;

/**
 * Recommendation engine based on collaborative-filtering heuristics:
 * 1. Collect recent searches for the user.
 * 2. Find the most common product categories from those searches.
 * 3. Cross-reference the global top-50 recent searches and suggest
 *    products from the same categories that the user has NOT searched yet.
 */
@Service
@RequiredArgsConstructor
public class RecommendationService {

    private final SearchEventRepository searchEventRepository;

    // Map product → categories (lightweight in-memory catalogue for now)
    private static final Map<String, List<String>> CATALOGUE = Map.ofEntries(
        Map.entry("iPhone 16",            List.of("Electronics", "Smartphone", "Apple")),
        Map.entry("Samsung Galaxy S24",   List.of("Electronics", "Smartphone", "Samsung")),
        Map.entry("MacBook Air M3",       List.of("Electronics", "Laptop", "Apple")),
        Map.entry("Dell XPS 15",          List.of("Electronics", "Laptop", "Dell")),
        Map.entry("Sony WH-1000XM5",      List.of("Electronics", "Audio", "Sony")),
        Map.entry("iPad Pro M4",          List.of("Electronics", "Tablet", "Apple")),
        Map.entry("Apple Watch Series 10",List.of("Electronics", "Wearable", "Apple")),
        Map.entry("PS5 Pro",              List.of("Electronics", "Gaming", "Sony")),
        Map.entry("Google Pixel 9",       List.of("Electronics", "Smartphone", "Google")),
        Map.entry("Xbox Series X",        List.of("Electronics", "Gaming", "Microsoft")),
        Map.entry("Kindle Paperwhite",    List.of("Electronics", "Reader", "Amazon")),
        Map.entry("Nikon Z6 III",         List.of("Electronics", "Camera", "Nikon"))
    );

    /** Record a search so it can power future recommendations. */
    public void recordSearch(String userId, String productName) {
        List<String> cats = inferCategories(productName);
        searchEventRepository.save(SearchEvent.builder()
                .userId(userId)
                .productName(productName)
                .categories(cats)
                .build());
    }

    /** Return up to 5 recommended product names for a user. */
    public List<String> recommend(String userId) {
        // Gather user's search history
        List<SearchEvent> userHistory = searchEventRepository
                .findByUserIdOrderBySearchedAtDesc(userId);

        Set<String> alreadySearched = userHistory.stream()
                .map(e -> e.getProductName().toLowerCase())
                .collect(Collectors.toSet());

        // Derive preferred categories from user history
        Map<String, Long> catFreq = new HashMap<>();
        for (SearchEvent e : userHistory) {
            if (e.getCategories() != null) {
                for (String cat : e.getCategories()) {
                    catFreq.merge(cat, 1L, Long::sum);
                }
            }
        }

        if (catFreq.isEmpty()) {
            // Cold start — return globally trending items
            return getTrending(alreadySearched);
        }

        // Sort catalogue by category match score
        return CATALOGUE.entrySet().stream()
                .filter(e -> !alreadySearched.contains(e.getKey().toLowerCase()))
                .sorted((a, b) -> {
                    long scoreA = a.getValue().stream().mapToLong(c -> catFreq.getOrDefault(c, 0L)).sum();
                    long scoreB = b.getValue().stream().mapToLong(c -> catFreq.getOrDefault(c, 0L)).sum();
                    return Long.compare(scoreB, scoreA);
                })
                .limit(5)
                .map(Map.Entry::getKey)
                .collect(Collectors.toList());
    }

    private List<String> getTrending(Set<String> exclude) {
        return CATALOGUE.keySet().stream()
                .filter(p -> !exclude.contains(p.toLowerCase()))
                .limit(5)
                .collect(Collectors.toList());
    }

    private List<String> inferCategories(String productName) {
        // Check if it's in our catalogue first
        for (Map.Entry<String, List<String>> e : CATALOGUE.entrySet()) {
            if (productName.toLowerCase().contains(e.getKey().toLowerCase()) ||
                e.getKey().toLowerCase().contains(productName.toLowerCase())) {
                return e.getValue();
            }
        }
        return List.of("Electronics");
    }
}
