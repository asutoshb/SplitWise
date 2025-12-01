package com.smartsplit.api;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.Map;

/**
 * Simple "Hello World" controller to test our setup
 * 
 * This controller demonstrates:
 * - @RestController: Marks this as a REST API controller
 * - @RequestMapping: Base path for all endpoints in this controller
 * - @GetMapping: HTTP GET endpoint
 */
@RestController
@RequestMapping("/api/v1")
public class HelloController {

    /**
     * GET /api/v1/hello
     * 
     * Returns a simple JSON response to verify the backend is working
     */
    @GetMapping("/hello")
    public Map<String, String> hello() {
        Map<String, String> response = new HashMap<>();
        response.put("message", "Hello from SmartSplit Backend!");
        response.put("status", "running");
        return response;
    }

    /**
     * GET /api/v1/health
     * 
     * Health check endpoint (useful for monitoring)
     */
    @GetMapping("/health")
    public Map<String, String> health() {
        Map<String, String> response = new HashMap<>();
        response.put("status", "UP");
        response.put("service", "SmartSplit Backend");
        return response;
    }
}





