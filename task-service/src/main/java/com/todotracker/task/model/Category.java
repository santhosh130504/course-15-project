package com.todotracker.task.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;
import java.time.LocalDateTime;
//Organize tasks into groups
// Category - to organize tasks (like "Work", "Personal", "Shopping")
@Document(collection = "categories")
public class Category {

    @Id
    private String id;

    // Category name - required
    @Field("name")
    private String name;

    // Color code for UI (hex color like "#FF5733")
    @Field("color")
    private String color;

    // Icon name (can use from icon library like FontAwesome)
    @Field("icon")
    private String icon;

    // Who created this category?
    @Field("user_id")
    private Long userId;

    // When was this created?
    @Field("created_at")
    private LocalDateTime createdAt;

    // Empty constructor for JPA
    public Category() {
    }

    // Constructor for creating new category
    public Category(String name, Long userId) {
        this.name = name;
        this.userId = userId;
        this.color = "#6C757D"; // Default gray color
        this.createdAt = LocalDateTime.now();
    }

    // Full constructor
    public Category(String name, String color, String icon, Long userId) {
        this.name = name;
        this.color = color;
        this.icon = icon;
        this.userId = userId;
        this.createdAt = LocalDateTime.now();
    }

    // Helper method to set timestamp before saving
    public void onCreate() {
        if (createdAt == null) {
            createdAt = LocalDateTime.now();
        }
    }

    // Getters and Setters

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getColor() {
        return color;
    }

    public void setColor(String color) {
        this.color = color;
    }

    public String getIcon() {
        return icon;
    }

    public void setIcon(String icon) {
        this.icon = icon;
    }

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    @Override
    public String toString() {
        return "Category{" +
                "id=" + id +
                ", name='" + name + '\'' +
                ", color='" + color + '\'' +
                ", icon='" + icon + '\'' +
                '}';
    }
}
