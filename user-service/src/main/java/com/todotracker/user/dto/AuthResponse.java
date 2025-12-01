package com.todotracker.user.dto;

import java.time.LocalDateTime;

// This is what we send back after successful login/register
public class AuthResponse {

    private String token; // JWT token
    private String username;
    private String email;
    private Long userId;
    private String subscriptionStatus;
    private LocalDateTime subscriptionEndDate;
    private String profileImage;

    public AuthResponse() {
    }

    public AuthResponse(String token, String username, String email, Long userId) {
        this.token = token;
        this.username = username;
        this.email = email;
        this.userId = userId;
    }

    public AuthResponse(String token, String username, String email, Long userId,
                        String subscriptionStatus, LocalDateTime subscriptionEndDate) {
        this.token = token;
        this.username = username;
        this.email = email;
        this.userId = userId;
        this.subscriptionStatus = subscriptionStatus;
        this.subscriptionEndDate = subscriptionEndDate;
    }

    public AuthResponse(String token, String username, String email, Long userId,
                        String subscriptionStatus, LocalDateTime subscriptionEndDate, String profileImage) {
        this.token = token;
        this.username = username;
        this.email = email;
        this.userId = userId;
        this.subscriptionStatus = subscriptionStatus;
        this.subscriptionEndDate = subscriptionEndDate;
        this.profileImage = profileImage;
    }

    public String getToken() {
        return token;
    }

    public void setToken(String token) {
        this.token = token;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public String getSubscriptionStatus() {
        return subscriptionStatus;
    }

    public void setSubscriptionStatus(String subscriptionStatus) {
        this.subscriptionStatus = subscriptionStatus;
    }

    public LocalDateTime getSubscriptionEndDate() {
        return subscriptionEndDate;
    }

    public void setSubscriptionEndDate(LocalDateTime subscriptionEndDate) {
        this.subscriptionEndDate = subscriptionEndDate;
    }

    public String getProfileImage() {
        return profileImage;
    }

    public void setProfileImage(String profileImage) {
        this.profileImage = profileImage;
    }
}
