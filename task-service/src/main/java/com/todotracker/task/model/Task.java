package com.todotracker.task.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;
import jakarta.validation.constraints.*;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
//Main task entity with due dates, priorities, and assignment info
// This tells Spring that this class represents a MongoDB document
@Document(collection = "tasks")
public class Task {

    // Primary key - MongoDB will auto-generate ObjectId, but we use String
    @Id
    private String id;

    // Task title - required field
    @Field("title")
    private String title;

    // Description can be long text
    @Field("description")
    private String description;

    // Priority: HIGH, MEDIUM, LOW
    @Field("priority")
    private String priority;

    // Status: PENDING, IN_PROGRESS, COMPLETED
    @Field("status")
    private String status;

    // When does this task start?
    @Field("start_date")
    private LocalDate startDate;

    // When is this task due?
    @Field("due_date")
    private LocalDate dueDate;

    // What time is this task scheduled?
    @Field("due_time")
    private LocalTime dueTime;

    // When was this task created?
    @Field("created_at")
    private LocalDateTime createdAt;

    // When was this task last updated?
    @Field("updated_at")
    private LocalDateTime updatedAt;

    // Is this task archived (hidden)?
    @Field("archived")
    private boolean archived = false;

    // Which category does this belong to? (optional)
    @Field("category_id")
    private String categoryId;

    // Which user owns this task?
    @Field("user_id")
    private Long userId;

    // Task assignment: who is this task assigned to?
    @Field("assigned_to")
    private Long assignedTo;

    // Who assigned this task?
    @Field("assigned_by")
    private Long assignedBy;

    // JPA needs an empty constructor
    public Task() {
    }

    // Constructor for creating a new task
    public Task(String title, String description, Long userId) {
        this.title = title;
        this.description = description;
        this.userId = userId;
        this.status = "PENDING"; // New tasks start as PENDING
        this.priority = "MEDIUM"; // Default priority
        this.archived = false;
        this.createdAt = LocalDateTime.now();
        this.updatedAt = LocalDateTime.now();
    }

    // Helper method to set timestamps before saving
    public void onCreate() {
        if (createdAt == null) {
            createdAt = LocalDateTime.now();
        }
        updatedAt = LocalDateTime.now();
    }

    // Helper method to update timestamp before updating
    public void onUpdate() {
        updatedAt = LocalDateTime.now();
    }

    // Getters and Setters
    // (Eclipse/IntelliJ can generate these automatically!)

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

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getPriority() {
        return priority;
    }

    public void setPriority(String priority) {
        this.priority = priority;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public LocalDate getStartDate() {
        return startDate;
    }

    public void setStartDate(LocalDate startDate) {
        this.startDate = startDate;
    }

    public LocalDate getDueDate() {
        return dueDate;
    }

    public void setDueDate(LocalDate dueDate) {
        this.dueDate = dueDate;
    }

    public LocalTime getDueTime() {
        return dueTime;
    }

    public void setDueTime(LocalTime dueTime) {
        this.dueTime = dueTime;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }

    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }

    public boolean isArchived() {
        return archived;
    }

    public void setArchived(boolean archived) {
        this.archived = archived;
    }

    public String getCategoryId() {
        return categoryId;
    }

    public void setCategoryId(String categoryId) {
        this.categoryId = categoryId;
    }

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public Long getAssignedTo() {
        return assignedTo;
    }

    public void setAssignedTo(Long assignedTo) {
        this.assignedTo = assignedTo;
    }

    public Long getAssignedBy() {
        return assignedBy;
    }

    public void setAssignedBy(Long assignedBy) {
        this.assignedBy = assignedBy;
    }

    // Calculate effective priority based on due date proximity
    // This overrides the stored priority if task is approaching due date
    public String getEffectivePriority() {
        if (dueDate == null || "COMPLETED".equals(status)) {
            return priority; // Return original priority if no due date or completed
        }

        LocalDate today = LocalDate.now();
        long daysUntilDue = java.time.temporal.ChronoUnit.DAYS.between(today, dueDate);

        // Auto-escalate priority based on days until due
        if (daysUntilDue < 0) {
            return "HIGH"; // Overdue tasks are always HIGH
        } else if (daysUntilDue == 0) {
            return "HIGH"; // Due today is always HIGH
        } else if (daysUntilDue <= 2) {
            // Within 2 days: upgrade to HIGH if not already
            return "HIGH";
        } else if (daysUntilDue <= 5) {
            // Within 5 days: upgrade to MEDIUM if LOW
            if ("LOW".equals(priority)) {
                return "MEDIUM";
            }
            return priority;
        }

        // More than 5 days away: use original priority
        return priority;
    }

    // Check if priority was auto-escalated
    public boolean isPriorityEscalated() {
        return !priority.equals(getEffectivePriority());
    }

    // toString() method - useful for debugging
    @Override
    public String toString() {
        return "Task{" +
                "id=" + id +
                ", title='" + title + '\'' +
                ", status='" + status + '\'' +
                ", priority='" + priority + '\'' +
                ", effectivePriority='" + getEffectivePriority() + '\'' +
                ", dueDate=" + dueDate +
                ", archived=" + archived +
                '}';
    }
}