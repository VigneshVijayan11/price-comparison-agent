package com.pricecomparison.agent.repositories;

import com.pricecomparison.agent.models.PriceAlert;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;

public interface PriceAlertRepository extends MongoRepository<PriceAlert, String> {
    List<PriceAlert> findByUserIdAndTriggeredFalse(String userId);
    List<PriceAlert> findByUserId(String userId);
    List<PriceAlert> findAllByTriggeredFalse();
}
