package com.pricecomparison.agent.models;

import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.Instant;
import java.util.List;

/**
 * Stores browsing/search history per user for driving recommendations.
 */
@Document(collection = "search_events")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class SearchEvent {
    @Id
    private String id;

    private String userId;
    private String productName;
    private List<String> categories; // e.g. ["Electronics", "Smartphone"]

    @Builder.Default
    private Instant searchedAt = Instant.now();
}
