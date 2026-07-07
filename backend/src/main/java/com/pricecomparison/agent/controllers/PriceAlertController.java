package com.pricecomparison.agent.controllers;

import com.pricecomparison.agent.models.PriceAlert;
import com.pricecomparison.agent.repositories.PriceAlertRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

/**
 * POST   /api/alerts        - create a price alert
 * GET    /api/alerts        - list user's alerts
 * DELETE /api/alerts/{id}   - delete an alert
 */
@RestController
@RequestMapping("/api/alerts")
@RequiredArgsConstructor
public class PriceAlertController {

    private final PriceAlertRepository alertRepository;

    @GetMapping
    public ResponseEntity<List<PriceAlert>> getAlerts(@AuthenticationPrincipal UserDetails user) {
        return ResponseEntity.ok(alertRepository.findByUserId(user.getUsername()));
    }

    @PostMapping
    public ResponseEntity<PriceAlert> createAlert(
            @AuthenticationPrincipal UserDetails user,
            @RequestBody Map<String, Object> body) {

        PriceAlert alert = PriceAlert.builder()
                .userId(user.getUsername())
                .email((String) body.getOrDefault("email", ""))
                .productName((String) body.get("productName"))
                .targetPrice(((Number) body.get("targetPrice")).doubleValue())
                .lastCheckedPrice(0.0)
                .triggered(false)
                .build();

        return ResponseEntity.ok(alertRepository.save(alert));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteAlert(
            @AuthenticationPrincipal UserDetails user,
            @PathVariable String id) {
        alertRepository.findById(id).ifPresent(a -> {
            if (a.getUserId().equals(user.getUsername())) alertRepository.delete(a);
        });
        return ResponseEntity.ok("Alert deleted.");
    }
}
