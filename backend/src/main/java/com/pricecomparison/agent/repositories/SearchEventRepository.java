package com.pricecomparison.agent.repositories;

import com.pricecomparison.agent.models.SearchEvent;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;

public interface SearchEventRepository extends MongoRepository<SearchEvent, String> {
    List<SearchEvent> findByUserIdOrderBySearchedAtDesc(String userId);
    // For popular products across all users
    List<SearchEvent> findTop50ByOrderBySearchedAtDesc();
}
