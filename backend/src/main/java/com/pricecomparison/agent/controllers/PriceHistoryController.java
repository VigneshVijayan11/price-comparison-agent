package com.pricecomparison.agent.controllers;

import com.pricecomparison.agent.models.PriceHistory;
import com.pricecomparison.agent.repositories.PriceHistoryRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * GET /api/price-history/{productId}
 */
@RestController
@RequestMapping("/api/price-history")
public class PriceHistoryController {

    @Autowired
    private PriceHistoryRepository priceHistoryRepository;

    @GetMapping("/{productId}")
    public ResponseEntity<List<PriceHistory>> getHistory(@PathVariable String productId) {
        return ResponseEntity.ok(priceHistoryRepository.findByProductIdOrderByRecordedAtDesc(productId));
    }
}
