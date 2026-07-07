package com.pricecomparison.agent.repositories;

import com.pricecomparison.agent.models.Settings;
import org.springframework.data.mongodb.repository.MongoRepository;
import java.util.Optional;

public interface SettingsRepository extends MongoRepository<Settings, String> {
    Optional<Settings> findByUserId(String userId);
}
