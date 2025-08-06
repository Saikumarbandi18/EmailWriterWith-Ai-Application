package com.Email.writer.App;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public class EmailRequest {
    
    @NotBlank(message = "Email content cannot be empty")
    @Size(min = 10, max = 5000, message = "Email content must be between 10 and 5000 characters")
    private String emailContent;
    
    @Size(max = 50, message = "Tone description cannot exceed 50 characters")
    private String tone;
    
    // Default constructor
    public EmailRequest() {}
    
    // Constructor with parameters
    public EmailRequest(String emailContent, String tone) {
        this.emailContent = emailContent;
        this.tone = tone;
    }
    
    // Getters and setters
    public String getEmailContent() {
        return emailContent;
    }
    
    public void setEmailContent(String emailContent) {
        this.emailContent = emailContent;
    }
    
    public String getTone() {
        return tone;
    }
    
    public void setTone(String tone) {
        this.tone = tone;
    }
    
    @Override
    public String toString() {
        return "EmailRequest{" +
                "emailContent='" + (emailContent != null ? emailContent.substring(0, Math.min(50, emailContent.length())) + "..." : "null") + '\'' +
                ", tone='" + tone + '\'' +
                '}';
    }
}