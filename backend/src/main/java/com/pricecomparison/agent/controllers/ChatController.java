package com.pricecomparison.agent.controllers;

import com.pricecomparison.agent.models.ChatHistory;
import com.pricecomparison.agent.repositories.ChatHistoryRepository;
import com.pricecomparison.agent.services.GeminiService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

/**
 * RAG Chatbot endpoint.
 * GET  /api/chat       - chat history
 * POST /api/chat       - ask a shopping question (uses Gemini)
 *
 * Example prompts:
 *   "Which laptop is best under ₹60,000?"
 *   "Is now a good time to buy a Sony TV?"
 */
@RestController
@RequestMapping("/api/chat")
public class ChatController {

    @Autowired
    private GeminiService geminiService;

    @Autowired
    private ChatHistoryRepository chatHistoryRepository;

    @GetMapping
    public ResponseEntity<List<ChatHistory>> getHistory(@AuthenticationPrincipal UserDetails user) {
        return ResponseEntity.ok(chatHistoryRepository.findByUserIdOrderByTimestampDesc(user.getUsername()));
    }

    @PostMapping
    public ResponseEntity<?> chat(
            @AuthenticationPrincipal UserDetails user,
            @RequestBody Map<String, String> body) {

        String prompt = body.get("prompt");
        if (prompt == null || prompt.isBlank()) {
            return ResponseEntity.badRequest().body("prompt is required.");
        }

        // Build rich shopping-focused system prompt
        String systemPrompt = "You are an intelligent AI shopping assistant for the Indian e-commerce market. "
                + "Help users find the best deals, compare products, and give buying advice. "
                + "Consider prices in INR, delivery times, ratings, and value for money.\n\n"
                + "User question: " + prompt;

        String response = geminiService.generateContent(systemPrompt);

        // Persist the conversation turn
        ChatHistory history = ChatHistory.builder()
                .userId(user.getUsername())
                .prompt(prompt)
                .response(response)
                .build();
        chatHistoryRepository.save(history);

        return ResponseEntity.ok(Map.of("response", response));
    }
}
