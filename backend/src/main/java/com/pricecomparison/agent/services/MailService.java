package com.pricecomparison.agent.services;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class MailService {

    @Autowired(required = false)
    private JavaMailSender mailSender;

    public void sendPriceAlert(String to, String productName, double price) {
        if (mailSender == null) {
            System.out.println("MailSender not configured. Email suppressed for: " + to);
            return;
        }

        SimpleMailMessage message = new SimpleMailMessage();
        message.setFrom("alerts@smartpriceai.com");
        message.setTo(to);
        message.setSubject("Price Drop Alert: " + productName);
        message.setText("Great news! The product '" + productName + "' has dropped to ₹" + price + ". Check it out now!");

        try {
            mailSender.send(message);
        } catch (Exception e) {
            System.err.println("Error sending email: " + e.getMessage());
        }
    }
}
