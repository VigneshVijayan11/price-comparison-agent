package com.pricecomparison.agent.controllers;

import com.pricecomparison.agent.models.User;
import com.pricecomparison.agent.repositories.ChatHistoryRepository;
import com.pricecomparison.agent.repositories.UserRepository;
import com.pricecomparison.agent.repositories.WishlistRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * Admin-only endpoints (requires ROLE_ADMIN).
 * Security rule is enforced in SecurityConfig.
 *
 * GET  /api/admin/users          - list all users
 * GET  /api/admin/stats          - platform statistics
 * DELETE /api/admin/users/{id}   - delete a user
 */
@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
public class AdminController {

    private final UserRepository userRepository;
    private final WishlistRepository wishlistRepository;
    private final ChatHistoryRepository chatHistoryRepository;

    @GetMapping("/users")
    public ResponseEntity<List<User>> getAllUsers(@AuthenticationPrincipal UserDetails userDetails) {
        verifyAdmin(userDetails);
        List<User> users = userRepository.findAll();
        users.forEach(u -> u.setPassword(null));       // never expose hashed password
        return ResponseEntity.ok(users);
    }

    @DeleteMapping("/users/{id}")
    public ResponseEntity<String> deleteUser(
            @AuthenticationPrincipal UserDetails userDetails,
            @PathVariable String id) {
        verifyAdmin(userDetails);
        userRepository.deleteById(id);
        return ResponseEntity.ok("User deleted.");
    }

    @GetMapping("/stats")
    public ResponseEntity<Map<String, Object>> getStats(@AuthenticationPrincipal UserDetails userDetails) {
        verifyAdmin(userDetails);
        Map<String, Object> stats = new HashMap<>();
        stats.put("totalUsers",       userRepository.count());
        stats.put("totalWishlists",   wishlistRepository.count());
        stats.put("totalChats",       chatHistoryRepository.count());
        return ResponseEntity.ok(stats);
    }

    /** Throws if the caller does not have ROLE_ADMIN. */
    private void verifyAdmin(UserDetails userDetails) {
        boolean isAdmin = userDetails.getAuthorities().stream()
                .anyMatch(a -> a.getAuthority().equals("ROLE_ADMIN"));
        if (!isAdmin) throw new RuntimeException("Access denied — admin only.");
    }
}
