package com.todotracker.task.dto;

import java.time.LocalTime;
//Receives user notification settings from User Service
public class NotificationPreferencesDTO {
    private Long userId;
    private boolean emailEnabled;
    private boolean dailyReminderEnabled;
    private LocalTime dailyReminderTime;
    private boolean deadlineTodayEnabled;
    private boolean deadlineTomorrowEnabled;
    private boolean overdueReminderEnabled;
    private boolean taskAssignedEnabled;
    private boolean priorityChangedEnabled;
    private boolean taskCompletedEnabled;

    // Constructors
    public NotificationPreferencesDTO() {
    }

    // Getters and Setters
    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public boolean isEmailEnabled() {
        return emailEnabled;
    }

    public void setEmailEnabled(boolean emailEnabled) {
        this.emailEnabled = emailEnabled;
    }

    public boolean isDailyReminderEnabled() {
        return dailyReminderEnabled;
    }

    public void setDailyReminderEnabled(boolean dailyReminderEnabled) {
        this.dailyReminderEnabled = dailyReminderEnabled;
    }

    public LocalTime getDailyReminderTime() {
        return dailyReminderTime;
    }

    public void setDailyReminderTime(LocalTime dailyReminderTime) {
        this.dailyReminderTime = dailyReminderTime;
    }

    public boolean isDeadlineTodayEnabled() {
        return deadlineTodayEnabled;
    }

    public void setDeadlineTodayEnabled(boolean deadlineTodayEnabled) {
        this.deadlineTodayEnabled = deadlineTodayEnabled;
    }

    public boolean isDeadlineTomorrowEnabled() {
        return deadlineTomorrowEnabled;
    }

    public void setDeadlineTomorrowEnabled(boolean deadlineTomorrowEnabled) {
        this.deadlineTomorrowEnabled = deadlineTomorrowEnabled;
    }

    public boolean isOverdueReminderEnabled() {
        return overdueReminderEnabled;
    }

    public void setOverdueReminderEnabled(boolean overdueReminderEnabled) {
        this.overdueReminderEnabled = overdueReminderEnabled;
    }

    public boolean isTaskAssignedEnabled() {
        return taskAssignedEnabled;
    }

    public void setTaskAssignedEnabled(boolean taskAssignedEnabled) {
        this.taskAssignedEnabled = taskAssignedEnabled;
    }

    public boolean isPriorityChangedEnabled() {
        return priorityChangedEnabled;
    }

    public void setPriorityChangedEnabled(boolean priorityChangedEnabled) {
        this.priorityChangedEnabled = priorityChangedEnabled;
    }

    public boolean isTaskCompletedEnabled() {
        return taskCompletedEnabled;
    }

    public void setTaskCompletedEnabled(boolean taskCompletedEnabled) {
        this.taskCompletedEnabled = taskCompletedEnabled;
    }
}
