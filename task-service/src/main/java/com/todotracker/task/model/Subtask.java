package com.todotracker.task.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;
import java.time.LocalDateTime;
//Break down large tasks into smaller steps
@Document(collection = "subtasks")
public class Subtask {

    @Id
    private String id;

    @Field("title")
    private String title;

    @Field("completed")
    private boolean completed = false;

    @Field("task_id")
    private String taskId;

    @Field("created_at")
    private LocalDateTime createdAt;

    public Subtask() {
    }

    public Subtask(String title, String taskId) {
        this.title = title;
        this.taskId = taskId;
        this.completed = false;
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

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public boolean isCompleted() {
        return completed;
    }

    public void setCompleted(boolean completed) {
        this.completed = completed;
    }

    public String getTaskId() {
        return taskId;
    }

    public void setTaskId(String taskId) {
        this.taskId = taskId;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    @Override
    public String toString() {
        return "Subtask{" +
                "id=" + id +
                ", title='" + title + '\'' +
                ", completed=" + completed +
                ", taskId=" + taskId +
                '}';
    }
}
