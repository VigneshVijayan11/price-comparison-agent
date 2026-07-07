package com.pricecomparison.agent.models;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.util.List;
import java.util.Map;

@Document(collection = "products")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Product {
    @Id
    private String id;
    private String name;
    private String brand;
    private String category;
    private String description;
    
    private List<StoreOffer> offers;
    private Map<String, String> specifications;
    private List<ReviewSummary> reviewSummaries;
    
    @Data
    @Builder
    public static class StoreOffer {
        private String storeName;
        private Double price;
        private String currency;
        private String productUrl;
        private String availability;
        private String deliveryTime;
        private Double rating;
    }
    
    @Data
    @Builder
    public static class ReviewSummary {
        private String source;
        private String summary;
        private List<String> pros;
        private List<String> cons;
        private Double sentimentScore;
    }
}
