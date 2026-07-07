package com.pricecomparison.agent.controllers;

import com.pricecomparison.agent.models.WishlistItem;
import com.pricecomparison.agent.repositories.WishlistRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

/**
 * POST /api/wishlist  - add item
 * GET  /api/wishlist  - get all for logged-in user
 * DELETE /api/wishlist/{productId} - remove item
 */
@RestController
@RequestMapping("/api/wishlist")
public class WishlistController {

    @Autowired
    private WishlistRepository wishlistRepository;

    @GetMapping
    public ResponseEntity<List<WishlistItem>> getWishlist(@AuthenticationPrincipal UserDetails user) {
        return ResponseEntity.ok(wishlistRepository.findByUserId(user.getUsername()));
    }

    @PostMapping
    public ResponseEntity<?> addToWishlist(
            @AuthenticationPrincipal UserDetails user,
            @RequestBody Map<String, Object> body) {

        String productId = (String) body.get("productId");
        String productName = (String) body.get("productName");
        Double targetPrice = body.get("targetPrice") != null
                ? ((Number) body.get("targetPrice")).doubleValue() : null;

        if (wishlistRepository.findByUserIdAndProductId(user.getUsername(), productId).isPresent()) {
            return ResponseEntity.badRequest().body("Already in wishlist.");
        }

        WishlistItem item = WishlistItem.builder()
                .userId(user.getUsername())
                .productId(productId)
                .productName(productName)
                .targetPrice(targetPrice)
                .build();

        return ResponseEntity.ok(wishlistRepository.save(item));
    }

    @DeleteMapping("/{productId}")
    public ResponseEntity<?> removeFromWishlist(
            @AuthenticationPrincipal UserDetails user,
            @PathVariable String productId) {
        wishlistRepository.deleteByUserIdAndProductId(user.getUsername(), productId);
        return ResponseEntity.ok("Removed from wishlist.");
    }
}
