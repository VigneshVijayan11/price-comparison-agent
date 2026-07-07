package com.pricecomparison.agent.models;

import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;

/**
 * Stores RAG chatbot conversation turns per user.
 * Collection: "chat_history"
 */
@Document(collection = "chat_history")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ChatHistory {
    @Id
    private String id;

    private String userId;
    private String prompt;
    private String response;

    @Builder.Default
    private LocalDateTime timestamp = LocalDateTime.now();
}
