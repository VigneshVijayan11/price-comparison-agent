package com.pricecomparison.agent.services;

import com.pricecomparison.agent.models.User;
import com.pricecomparison.agent.models.Settings;
import com.pricecomparison.agent.repositories.UserRepository;
import com.pricecomparison.agent.repositories.SettingsRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Map;

@Service
@RequiredArgsConstructor
public class UserProfileService {

    private final UserRepository userRepository;
    private final SettingsRepository settingsRepository;
    private final PasswordEncoder passwordEncoder;

    public User getProfile(String username) {
        return userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    public User updateProfile(String username, Map<String, String> updates) {
        User user = getProfile(username);
        if (updates.containsKey("name")) user.setName(updates.get("name"));
        if (updates.containsKey("email")) user.setEmail(updates.get("email"));
        return userRepository.save(user);
    }

    public void changePassword(String username, String currentPassword, String newPassword) {
        User user = getProfile(username);
        if (!passwordEncoder.matches(currentPassword, user.getPassword())) {
            throw new RuntimeException("Current password is incorrect");
        }
        user.setPassword(passwordEncoder.encode(newPassword));
        userRepository.save(user);
    }

    public Settings getSettings(String username) {
        return settingsRepository.findByUserId(username)
                .orElse(Settings.builder()
                        .userId(username)
                        .emailNotifications(true)
                        .priceAlertEnabled(true)
                        .build());
    }

    public Settings updateSettings(String username, Settings incoming) {
        Settings existing = getSettings(username);
        existing.setUserId(username);
        existing.setEmailNotifications(incoming.isEmailNotifications());
        existing.setPriceAlertEnabled(incoming.isPriceAlertEnabled());
        return settingsRepository.save(existing);
    }
}
