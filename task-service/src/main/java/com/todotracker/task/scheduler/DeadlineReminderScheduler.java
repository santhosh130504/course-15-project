package com.todotracker.task.scheduler;

import com.todotracker.task.dto.NotificationPreferencesDTO;
import com.todotracker.task.model.Task;
import com.todotracker.task.repository.TaskRepository;
import com.todotracker.task.service.EmailService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;
import org.springframework.http.ResponseEntity;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;
import java.util.Map;
//Automatically checks for due tasks and sends reminders based on user preferences
@Component
public class DeadlineReminderScheduler {

    @Autowired
    private TaskRepository taskRepository;

    @Autowired
    private EmailService emailService;

    @Autowired
    private RestTemplate restTemplate;

    // Run every 30 minutes to check user-configured reminder times
    @Scheduled(cron = "0 */30 * * * *")
    public void sendDailyDeadlineReminders() {
        System.out.println("🔔 Checking for scheduled deadline reminders...");

        LocalDate today = LocalDate.now();
        LocalTime currentTime = LocalTime.now();
        List<Task> allTasks = taskRepository.findAll();

        int remindersSent = 0;

        for (Task task : allTasks) {
            // Check if task is due today and not completed
            if (task.getDueDate() != null &&
                task.getDueDate().equals(today) &&
                !"COMPLETED".equals(task.getStatus()) &&
                !task.isArchived()) {

                // Check user preferences before sending
                NotificationPreferencesDTO prefs = getUserPreferences(task.getUserId());

                if (prefs != null && prefs.isEmailEnabled() &&
                    prefs.isDailyReminderEnabled() && prefs.isDeadlineTodayEnabled()) {

                    // Check if current time matches user's preferred reminder time (within 30 min window)
                    LocalTime reminderTime = prefs.getDailyReminderTime();
                    if (isWithinTimeWindow(currentTime, reminderTime, 30)) {
                        String userEmail = getUserEmail(task.getUserId());
                        if (userEmail != null) {
                            emailService.sendDeadlineReminder(userEmail, task);
                            remindersSent++;
                        }
                    }
                }

                // If task is assigned to someone, check their preferences too
                if (task.getAssignedTo() != null && !task.getAssignedTo().equals(task.getUserId())) {
                    NotificationPreferencesDTO assignedPrefs = getUserPreferences(task.getAssignedTo());

                    if (assignedPrefs != null && assignedPrefs.isEmailEnabled() &&
                        assignedPrefs.isDailyReminderEnabled() && assignedPrefs.isDeadlineTodayEnabled()) {

                        LocalTime assignedReminderTime = assignedPrefs.getDailyReminderTime();
                        if (isWithinTimeWindow(currentTime, assignedReminderTime, 30)) {
                            String assignedUserEmail = getUserEmail(task.getAssignedTo());
                            if (assignedUserEmail != null) {
                                emailService.sendDeadlineReminder(assignedUserEmail, task);
                                remindersSent++;
                            }
                        }
                    }
                }
            }
        }

        if (remindersSent > 0) {
            System.out.println("✅ Sent " + remindersSent + " deadline reminders");
        }
    }

    // Run every hour to check for upcoming deadlines
    @Scheduled(cron = "0 0 * * * *")
    public void checkUpcomingDeadlines() {
        System.out.println("🔍 Checking for upcoming deadlines (tomorrow)...");

        LocalDate tomorrow = LocalDate.now().plusDays(1);
        List<Task> allTasks = taskRepository.findAll();

        int notificationsSent = 0;

        for (Task task : allTasks) {
            // Check if task is due tomorrow and not completed
            if (task.getDueDate() != null &&
                task.getDueDate().equals(tomorrow) &&
                !"COMPLETED".equals(task.getStatus()) &&
                !task.isArchived()) {

                // Check user preferences
                NotificationPreferencesDTO prefs = getUserPreferences(task.getUserId());

                if (prefs != null && prefs.isEmailEnabled() && prefs.isDeadlineTomorrowEnabled()) {
                    String userEmail = getUserEmail(task.getUserId());
                    if (userEmail != null) {
                        emailService.sendDeadlineReminder(userEmail, task);
                        notificationsSent++;
                    }
                }
            }
        }

        if (notificationsSent > 0) {
            System.out.println("📊 Sent " + notificationsSent + " tomorrow deadline notifications");
        }
    }

    // Run daily at 10 AM to check for overdue tasks
    @Scheduled(cron = "0 0 10 * * *")
    public void checkOverdueTasks() {
        System.out.println("⚠️ Checking for overdue tasks...");

        LocalDate today = LocalDate.now();
        List<Task> allTasks = taskRepository.findAll();

        int notificationsSent = 0;

        for (Task task : allTasks) {
            // Check if task is overdue and not completed
            if (task.getDueDate() != null &&
                task.getDueDate().isBefore(today) &&
                !"COMPLETED".equals(task.getStatus()) &&
                !task.isArchived()) {

                // Check user preferences
                NotificationPreferencesDTO prefs = getUserPreferences(task.getUserId());

                if (prefs != null && prefs.isEmailEnabled() && prefs.isOverdueReminderEnabled()) {
                    String userEmail = getUserEmail(task.getUserId());
                    if (userEmail != null) {
                        emailService.sendOverdueNotification(userEmail, task);
                        notificationsSent++;
                    }
                }
            }
        }

        if (notificationsSent > 0) {
            System.out.println("⚠️ Sent " + notificationsSent + " overdue task notifications");
        }
    }

    private NotificationPreferencesDTO getUserPreferences(Long userId) {
        try {
            String preferencesUrl = "http://localhost:8082/api/auth/notifications/preferences/" + userId;
            ResponseEntity<NotificationPreferencesDTO> response = restTemplate.getForEntity(
                preferencesUrl,
                NotificationPreferencesDTO.class
            );

            return response.getBody();
        } catch (Exception e) {
            System.err.println("⚠️ Could not get preferences for user " + userId + ", using defaults: " + e.getMessage());
            // Return default preferences
            NotificationPreferencesDTO defaults = new NotificationPreferencesDTO();
            defaults.setUserId(userId);
            defaults.setEmailEnabled(true);
            defaults.setDailyReminderEnabled(true);
            defaults.setDailyReminderTime(LocalTime.of(9, 0));
            defaults.setDeadlineTodayEnabled(true);
            defaults.setDeadlineTomorrowEnabled(true);
            defaults.setOverdueReminderEnabled(true);
            return defaults;
        }
    }

    private String getUserEmail(Long userId) {
        try {
            String userServiceUrl = "http://localhost:8082/api/auth/profile/" + userId;
            ResponseEntity<Map> response = restTemplate.getForEntity(
                userServiceUrl,
                Map.class
            );

            if (response.getBody() != null) {
                return (String) response.getBody().get("email");
            }
        } catch (Exception e) {
            System.err.println("❌ Failed to get email for user " + userId + ": " + e.getMessage());
        }
        return null;
    }

    private boolean isWithinTimeWindow(LocalTime currentTime, LocalTime targetTime, int windowMinutes) {
        if (targetTime == null) {
            return false;
        }

        LocalTime windowStart = targetTime.minusMinutes(windowMinutes / 2);
        LocalTime windowEnd = targetTime.plusMinutes(windowMinutes / 2);

        return !currentTime.isBefore(windowStart) && !currentTime.isAfter(windowEnd);
    }
}
