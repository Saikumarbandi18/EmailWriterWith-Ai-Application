package com.Email.writer;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.ComponentScan;

@SpringBootApplication
@ComponentScan(basePackages = {"com.Email.writer", "com.Email.writer.App"})
public class EmailWriterwithAiApplication {

    public static void main(String[] args) {
        SpringApplication.run(EmailWriterwithAiApplication.class, args);
    }
}