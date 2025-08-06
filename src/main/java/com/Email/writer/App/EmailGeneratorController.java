package com.Email.writer.App;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;
import lombok.extern.slf4j.Slf4j;
import java.util.Map;

@RestController
@RequestMapping("/api/email")
@Slf4j
public class EmailGeneratorController {
    
    @Autowired
    private EmailGeneratorService emailGeneratorService;
    
    @PostMapping("/generate")
    public ResponseEntity<Map<String, Object>> generateEmail(@Valid @RequestBody EmailRequest emailRequest) {
        log.info("Received email generation request with tone: {}", emailRequest.getTone());
        
        try {
            String generatedEmail = emailGeneratorService.generateEmailReply(emailRequest);
            
            Map<String, Object> response = Map.of(
                "success", true,
                "generatedEmail", generatedEmail,
                "originalTone", emailRequest.getTone() != null ? emailRequest.getTone() : "professional"
            );
            
            return ResponseEntity.ok(response);
            
        } catch (Exception e) {
            log.error("Error generating email reply", e);
            
            Map<String, Object> errorResponse = Map.of(
                "success", false,
                "error", "Failed to generate email reply: " + e.getMessage()
            );
            
            return ResponseEntity.status(500).body(errorResponse);
        }
    }
    
    @GetMapping("/health")
    public ResponseEntity<Map<String, String>> health() {
        Map<String, String> status = Map.of(
            "status", "UP",
            "service", "Email Generator API"
        );
        return ResponseEntity.ok(status);
    }
}