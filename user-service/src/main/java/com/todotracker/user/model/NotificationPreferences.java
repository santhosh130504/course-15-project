package com.todotracker.user.model;

import jakarta.persistence.*;
import java.time.LocalTime;

@Entity
@Table(name = "notification_preferences")
public class NotificationPreferences {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "user_id", unique = true, nullable = false)
    private Long userId;

    // Email notification preferences
    @Column(name = "email_enabled")
    private boolean emailEnabled = true;

    // Daily reminder preferences
    @Column(name = "daily_reminder_enabled")
    private boolean dailyReminderEnabled = true;

    @Column(name = "daily_reminder_time")
    private LocalTime dailyReminderTime = LocalTime.of(9, 0); // Default 9:00 AM

    // Deadline notifications
    @Column(name = "deadline_today_enabled")
    private boolean deadlineTodayEnabled = true;

    @Column(name = "deadline_tomorrow_enabled")
    private boolean deadlineTomorrowEnabled = true;

    @Column(name = "overdue_reminder_enabled")
    private boolean overdueReminderEnabled = true;

    // Task event notifications
    @Column(name = "task_assigned_enabled")
    private boolean taskAssignedEnabled = true;

    @Column(name = "priority_changed_enabled")
    private boolean priorityChangedEnabled = true;

    @Column(name = "task_completed_enabled")
    private boolean taskCompletedEnabled = false;

    // Advanced settings
    @Column(name = "send_summary_email")
    private boolean sendSummaryEmail = false;

    @Column(name = "summary_email_time")
    private LocalTime summaryEmailTime = LocalTime.of(8, 0); // Default 8:00 AM

    // Constructors
    public NotificationPreferences() {
    }

    public NotificationPreferences(Long userId) {
        this.userId = userId;
        // Use default values defined above
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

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

    public boolean isSendSummaryEmail() {
        return sendSummaryEmail;
    }

    public void setSendSummaryEmail(boolean sendSummaryEmail) {
        this.sendSummaryEmail = sendSummaryEmail;
    }

    public LocalTime getSummaryEmailTime() {
        return summaryEmailTime;
    }

    public void setSummaryEmailTime(LocalTime summaryEmailTime) {
        this.summaryEmailTime = summaryEmailTime;
    }

    @Override
    public String toString() {
        return "NotificationPreferences{" +
                "id=" + id +
                ", userId=" + userId +
                ", emailEnabled=" + emailEnabled +
                ", dailyReminderEnabled=" + dailyReminderEnabled +
                ", dailyReminderTime=" + dailyReminderTime +
                '}';
    }
}
