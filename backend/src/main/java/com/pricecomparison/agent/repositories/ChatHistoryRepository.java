package com.pricecomparison.agent.repositories;

import com.pricecomparison.agent.models.ChatHistory;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;

public interface ChatHistoryRepository extends MongoRepository<ChatHistory, String> {
    List<ChatHistory> findByUserIdOrderByTimestampDesc(String userId);
}
