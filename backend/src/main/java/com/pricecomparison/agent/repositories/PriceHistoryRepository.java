package com.pricecomparison.agent.repositories;

import com.pricecomparison.agent.models.PriceHistory;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;

public interface PriceHistoryRepository extends MongoRepository<PriceHistory, String> {
    List<PriceHistory> findByProductIdOrderByRecordedAtDesc(String productId);
    List<PriceHistory> findByProductNameContainingIgnoreCaseOrderByRecordedAtDesc(String name);
}
