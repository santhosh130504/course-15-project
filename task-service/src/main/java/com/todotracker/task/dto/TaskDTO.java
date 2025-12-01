package com.todotracker.task.dto;

import com.todotracker.task.model.Task;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;

/**
 * Data Transfer Object for Task
 * Includes calculated fields like effectivePriority
 */

//Safely sends task data to frontend with calculated priorities
public class TaskDTO {
    private String id;
    private String title;
    private String description;
    private String priority; // Original priority
    private String effectivePriority; // Calculated priority based on due date
    private boolean priorityEscalated; // Whether priority was auto-escalated
    private String status;
    private LocalDate startDate;
    private LocalDate dueDate;
    private LocalTime dueTime;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private boolean archived;
    private String categoryId;
    private Long userId;
    private Long assignedTo;
    private Long assignedBy;

    // Constructor from Task entity
    public TaskDTO(Task task) {
        this.id = task.getId();
        this.title = task.getTitle();
        this.description = task.getDescription();
        this.priority = task.getPriority();
        this.effectivePriority = task.getEffectivePriority();
        this.priorityEscalated = task.isPriorityEscalated();
        this.status = task.getStatus();
        this.startDate = task.getStartDate();
        this.dueDate = task.getDueDate();
        this.dueTime = task.getDueTime();
        this.createdAt = task.getCreatedAt();
        this.updatedAt = task.getUpdatedAt();
        this.archived = task.isArchived();
        this.categoryId = task.getCategoryId();
        this.userId = task.getUserId();
        this.assignedTo = task.getAssignedTo();
        this.assignedBy = task.getAssignedBy();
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

    public String getEffectivePriority() {
        return effectivePriority;
    }

    public void setEffectivePriority(String effectivePriority) {
        this.effectivePriority = effectivePriority;
    }

    public boolean isPriorityEscalated() {
        return priorityEscalated;
    }

    public void setPriorityEscalated(boolean priorityEscalated) {
        this.priorityEscalated = priorityEscalated;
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
}
