package com.todotracker.task.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;
import java.time.LocalDateTime;
//Add labels to tasks for better filtering
@Document(collection = "tags")
public class Tag {

    @Id
    private String id;

    @Field("name")
    private String name;

    @Field("color")
    private String color;

    @Field("user_id")
    private Long userId;

    @Field("created_at")
    private LocalDateTime createdAt;

    public Tag() {
    }

    public Tag(String name, Long userId) {
        this.name = name;
        this.userId = userId;
        this.color = "#9E9E9E"; // Default gray
        this.createdAt = LocalDateTime.now();
    }

    public Tag(String name, String color, Long userId) {
        this.name = name;
        this.color = color;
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
        return "Tag{" +
                "id=" + id +
                ", name='" + name + '\'' +
                ", color='" + color + '\'' +
                '}';
    }
}
