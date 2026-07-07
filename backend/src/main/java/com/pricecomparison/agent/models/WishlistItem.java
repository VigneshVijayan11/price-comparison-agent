package com.pricecomparison.agent.models;

import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

/**
 * Stores saved product IDs per user.
 * Collection: "wishlist"
 */
@Document(collection = "wishlist")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class WishlistItem {
    @Id
    private String id;

    private String userId;
    private String productId;
    private String productName;
    private Double targetPrice; // alert user when price drops below this
}
