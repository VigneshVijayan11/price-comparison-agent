package com.pricecomparison.agent.models;

import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.Instant;

/**
 * Stores price alert records — when price drops below targetPrice,
 * the alert scheduler notifies the user.
 */
@Document(collection = "price_alerts")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class PriceAlert {
    @Id
    private String id;

    private String userId;
    private String email;
    private String productName;
    private double targetPrice;
    private double lastCheckedPrice;
    private boolean triggered;

    @Builder.Default
    private Instant createdAt = Instant.now();
}
