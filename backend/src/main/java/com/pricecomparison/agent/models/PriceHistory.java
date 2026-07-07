package com.pricecomparison.agent.models;

import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;

/**
 * Stores historical price snapshots for a product on a given store.
 * Collection: "price_history"
 */
@Document(collection = "price_history")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class PriceHistory {
    @Id
    private String id;

    private String productId;
    private String productName;
    private String storeName;
    private Double price;
    private String currency;

    @Builder.Default
    private LocalDateTime recordedAt = LocalDateTime.now();
}
