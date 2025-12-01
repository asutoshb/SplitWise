package com.smartsplit;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * Main application class for SmartSplit Backend
 * 
 * This is the entry point of our Spring Boot application.
 * The @SpringBootApplication annotation tells Spring Boot to:
 * - Auto-configure everything
 * - Scan for components in this package and sub-packages
 * - Start the embedded web server
 */
@SpringBootApplication
public class SmartSplitApplication {

    public static void main(String[] args) {
        // This starts the Spring Boot application
        // It will run on http://localhost:8080 by default
        SpringApplication.run(SmartSplitApplication.class, args);
    }
}
