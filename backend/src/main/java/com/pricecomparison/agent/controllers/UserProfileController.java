package com.pricecomparison.agent.controllers;

import com.pricecomparison.agent.models.Settings;
import com.pricecomparison.agent.models.User;
import com.pricecomparison.agent.services.UserProfileService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

/**
 * GET    /api/user/profile        - get own profile
 * PUT    /api/user/profile        - update name / email
 * PUT    /api/user/password       - change password
 * GET    /api/user/settings       - get notification settings
 * PUT    /api/user/settings       - update settings
 */
@RestController
@RequestMapping("/api/user")
@RequiredArgsConstructor
public class UserProfileController {

    private final UserProfileService profileService;

    @GetMapping("/profile")
    public ResponseEntity<User> getProfile(@AuthenticationPrincipal UserDetails userDetails) {
        User user = profileService.getProfile(userDetails.getUsername());
        // zero out password before sending
        user.setPassword(null);
        return ResponseEntity.ok(user);
    }

    @PutMapping("/profile")
    public ResponseEntity<User> updateProfile(
            @AuthenticationPrincipal UserDetails userDetails,
            @RequestBody Map<String, String> updates) {
        User updated = profileService.updateProfile(userDetails.getUsername(), updates);
        updated.setPassword(null);
        return ResponseEntity.ok(updated);
    }

    @PutMapping("/password")
    public ResponseEntity<String> changePassword(
            @AuthenticationPrincipal UserDetails userDetails,
            @RequestBody Map<String, String> body) {
        profileService.changePassword(
                userDetails.getUsername(),
                body.get("currentPassword"),
                body.get("newPassword"));
        return ResponseEntity.ok("Password updated successfully.");
    }

    @GetMapping("/settings")
    public ResponseEntity<Settings> getSettings(@AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(profileService.getSettings(userDetails.getUsername()));
    }

    @PutMapping("/settings")
    public ResponseEntity<Settings> updateSettings(
            @AuthenticationPrincipal UserDetails userDetails,
            @RequestBody Settings settings) {
        return ResponseEntity.ok(profileService.updateSettings(userDetails.getUsername(), settings));
    }
}
