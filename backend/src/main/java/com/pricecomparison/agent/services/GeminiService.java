package com.pricecomparison.agent.services;

import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import org.springframework.http.*;
import org.springframework.web.client.HttpClientErrorException;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
@Slf4j
public class GeminiService {

    @Value("${gemini.api.key}")
    private String apiKey;

    @Value("${gemini.api.url}")
    private String apiUrl;

    private final RestTemplate restTemplate = new RestTemplate();

    public String generateContent(String prompt) {
        if (apiKey == null || apiKey.isEmpty()) {
            log.warn("Gemini API key is not set. Returning mock response.");
            return "Mock AI response: Please set your GEMINI_API_KEY.";
        }

        try {
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);

            Map<String, Object> requestBody = new HashMap<>();
            Map<String, Object> content = new HashMap<>();
            Map<String, Object> part = new HashMap<>();
            part.put("text", prompt);
            content.put("parts", List.of(part));
            requestBody.put("contents", List.of(content));

            HttpEntity<Map<String, Object>> entity = new HttpEntity<>(requestBody, headers);
            String url = apiUrl + "?key=" + apiKey;

            ResponseEntity<Map> response = restTemplate.postForEntity(url, entity, Map.class);

            if (response.getStatusCode() == HttpStatus.OK && response.getBody() != null) {
                List candidates = (List) response.getBody().get("candidates");
                if (candidates != null && !candidates.isEmpty()) {
                    Map firstCandidate = (Map) candidates.get(0);
                    Map contentObj = (Map) firstCandidate.get("content");
                    List parts = (List) contentObj.get("parts");
                    if (parts != null && !parts.isEmpty()) {
                        return (String) ((Map) parts.get(0)).get("text");
                    }
                }
            }
            return "No response from Gemini.";
        } catch (HttpClientErrorException e) {
            if (e.getStatusCode() == HttpStatus.TOO_MANY_REQUESTS) {
                log.warn("Gemini API quota exceeded (429). Free tier limit reached.");
                return "AI analysis temporarily unavailable — free tier quota reached. Product price data above is still fully accurate. Please try again later or use a fresh API key from https://aistudio.google.com/app/apikey";
            }
            log.error("Gemini API HTTP error {}: {}", e.getStatusCode(), e.getMessage());
            return "AI analysis unavailable at this time.";
        } catch (Exception e) {
            log.error("Error calling Gemini API: {}", e.getMessage());
            return "AI analysis unavailable at this time.";
        }
    }

    public String summarizeReviews(String reviews) {
        String prompt = "Summarize the following customer reviews. Mention positive points, negative points, and overall sentiment. Return within 150 words.\n\n" + reviews;
        return generateContent(prompt);
    }

    public String getRecommendation(String productData) {
        String prompt = "You are a shopping expert. Based on the following product data (prices, ratings, delivery), recommend the best option and explain why.\n\n" + productData;
        return generateContent(prompt);
    }
}
