package com.pricecomparison.agent.controllers;

import com.pricecomparison.agent.services.RecommendationService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * GET /api/recommendations        - returns up to 5 personalised product suggestions
 * POST /api/recommendations/event - records a search event for a user
 */
@RestController
@RequestMapping("/api/recommendations")
@RequiredArgsConstructor
public class RecommendationController {

    private final RecommendationService recommendationService;

    @GetMapping
    public ResponseEntity<List<String>> getRecommendations(@AuthenticationPrincipal UserDetails user) {
        return ResponseEntity.ok(recommendationService.recommend(user.getUsername()));
    }

    @PostMapping("/event")
    public ResponseEntity<String> recordEvent(
            @AuthenticationPrincipal UserDetails user,
            @RequestParam String product) {
        recommendationService.recordSearch(user.getUsername(), product);
        return ResponseEntity.ok("Event recorded.");
    }
}
