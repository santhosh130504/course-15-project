package com.todotracker.user.controller;

import com.todotracker.user.dto.AuthResponse;
import com.todotracker.user.dto.LoginRequest;
import com.todotracker.user.dto.RegisterRequest;
import com.todotracker.user.model.User;
import com.todotracker.user.model.NotificationPreferences;
import com.todotracker.user.service.AuthService;
import com.todotracker.user.service.NotificationPreferencesService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;
// REST API endpoints for user authentication, registration, profile management, and subscription handling
@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:3000")
public class AuthController {

    @Autowired
    private AuthService authService;

    @Autowired
    private NotificationPreferencesService notificationPreferencesService;

    @PostMapping("/register")
    public ResponseEntity<AuthResponse> register(@Valid @RequestBody RegisterRequest request) {
        try {
            // Log the request (but not the password or full image)
            System.out.println("Registration request for username: " + request.getUsername());
            if (request.getProfileImage() != null) {
                System.out.println("Profile image size: " + request.getProfileImage().length() + " characters");
            }

            AuthResponse response = authService.register(request);
            return new ResponseEntity<>(response, HttpStatus.CREATED);
        } catch (RuntimeException e) {
            System.err.println("Registration error: " + e.getMessage());
            e.printStackTrace();
            return new ResponseEntity(e.getMessage(), HttpStatus.BAD_REQUEST);
        }
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@Valid @RequestBody LoginRequest request) {
        try {
            AuthResponse response = authService.login(request);
            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            return new ResponseEntity(e.getMessage(), HttpStatus.UNAUTHORIZED);
        }
    }

    @GetMapping("/profile/{userId}")
    public ResponseEntity<User> getProfile(@PathVariable Long userId) {
        try {
            User user = authService.getUserById(userId);
            user.setPassword(null);
            return ResponseEntity.ok(user);
        } catch (RuntimeException e) {
            return new ResponseEntity(e.getMessage(), HttpStatus.NOT_FOUND);
        }
    }

    @PutMapping("/profile/{userId}")
    public ResponseEntity<User> updateProfile(@PathVariable Long userId, @RequestBody User user) {
        try {
            User updatedUser = authService.updateUser(userId, user);
            updatedUser.setPassword(null);
            return ResponseEntity.ok(updatedUser);
        } catch (RuntimeException e) {
            return new ResponseEntity(e.getMessage(), HttpStatus.BAD_REQUEST);
        }
    }

    @PutMapping("/profile/{userId}/image")
    public ResponseEntity<User> updateProfileImage(@PathVariable Long userId, @RequestBody java.util.Map<String, String> payload) {
        try {
            String profileImage = payload.get("profileImage");
            User updatedUser = authService.updateProfileImage(userId, profileImage);
            updatedUser.setPassword(null);
            return ResponseEntity.ok(updatedUser);
        } catch (RuntimeException e) {
            return new ResponseEntity(e.getMessage(), HttpStatus.BAD_REQUEST);
        }
    }

    @GetMapping("/users")
    public ResponseEntity<?> getAllUsers() {
        try {
            var users = authService.getAllUsers();
            // Remove passwords from response
            users.forEach(u -> u.setPassword(null));
            return ResponseEntity.ok(users);
        } catch (RuntimeException e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    @PutMapping("/users/{userId}/role")
    public ResponseEntity<?> updateUserRole(@PathVariable Long userId, @RequestBody String role) {
        try {
            User updatedUser = authService.updateUserRole(userId, role);
            updatedUser.setPassword(null);
            return ResponseEntity.ok(updatedUser);
        } catch (RuntimeException e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.BAD_REQUEST);
        }
    }

    @PostMapping("/users/create")
    public ResponseEntity<?> createUser(@Valid @RequestBody RegisterRequest request) {
        try {
            User createdUser = authService.createUserByAdmin(request);
            createdUser.setPassword(null);
            return new ResponseEntity<>(createdUser, HttpStatus.CREATED);
        } catch (RuntimeException e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.BAD_REQUEST);
        }
    }

    @GetMapping("/notifications/preferences/{userId}")
    public ResponseEntity<?> getNotificationPreferences(@PathVariable Long userId) {
        try {
            NotificationPreferences preferences = notificationPreferencesService.getPreferences(userId);
            return ResponseEntity.ok(preferences);
        } catch (RuntimeException e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    @PutMapping("/notifications/preferences/{userId}")
    public ResponseEntity<?> updateNotificationPreferences(
            @PathVariable Long userId,
            @RequestBody NotificationPreferences preferences) {
        try {
            NotificationPreferences updated = notificationPreferencesService.updatePreferences(userId, preferences);
            return ResponseEntity.ok(updated);
        } catch (RuntimeException e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.BAD_REQUEST);
        }
    }

    @PostMapping("/notifications/preferences/{userId}/reset")
    public ResponseEntity<?> resetNotificationPreferences(@PathVariable Long userId) {
        try {
            NotificationPreferences reset = notificationPreferencesService.resetToDefaults(userId);
            return ResponseEntity.ok(reset);
        } catch (RuntimeException e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.BAD_REQUEST);
        }
    }

    @GetMapping("/ping")
    public ResponseEntity<String> ping() {
        return ResponseEntity.ok("User Service is running!");
    }

    // Subscription endpoints
    @PostMapping("/subscription/activate/{userId}")
    public ResponseEntity<?> activateSubscription(@PathVariable Long userId) {
        try {
            User user = authService.activateSubscription(userId);
            user.setPassword(null);
            return ResponseEntity.ok(user);
        } catch (RuntimeException e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.BAD_REQUEST);
        }
    }

    @GetMapping("/subscription/status/{userId}")
    public ResponseEntity<?> getSubscriptionStatus(@PathVariable Long userId) {
        try {
            User user = authService.getUserById(userId);
            java.util.Map<String, Object> subscriptionInfo = new java.util.HashMap<>();
            subscriptionInfo.put("subscriptionStatus", user.getSubscriptionStatus());
            subscriptionInfo.put("subscriptionStartDate", user.getSubscriptionStartDate());
            subscriptionInfo.put("subscriptionEndDate", user.getSubscriptionEndDate());
            subscriptionInfo.put("hasActiveSubscription", user.hasActiveSubscription());
            return ResponseEntity.ok(subscriptionInfo);
        } catch (RuntimeException e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.NOT_FOUND);
        }
    }
}
