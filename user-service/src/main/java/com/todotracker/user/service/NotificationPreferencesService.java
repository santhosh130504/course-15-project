package com.todotracker.user.service;

import com.todotracker.user.model.NotificationPreferences;
import com.todotracker.user.repository.NotificationPreferencesRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class NotificationPreferencesService {

    @Autowired
    private NotificationPreferencesRepository preferencesRepository;

    public NotificationPreferences getPreferences(Long userId) {
        return preferencesRepository.findByUserId(userId)
                .orElseGet(() -> {
                    // Create default preferences if not exists
                    NotificationPreferences preferences = new NotificationPreferences(userId);
                    return preferencesRepository.save(preferences);
                });
    }

    public NotificationPreferences updatePreferences(Long userId, NotificationPreferences newPreferences) {
        NotificationPreferences existing = getPreferences(userId);

        // Update all fields
        existing.setEmailEnabled(newPreferences.isEmailEnabled());
        existing.setDailyReminderEnabled(newPreferences.isDailyReminderEnabled());
        existing.setDailyReminderTime(newPreferences.getDailyReminderTime());
        existing.setDeadlineTodayEnabled(newPreferences.isDeadlineTodayEnabled());
        existing.setDeadlineTomorrowEnabled(newPreferences.isDeadlineTomorrowEnabled());
        existing.setOverdueReminderEnabled(newPreferences.isOverdueReminderEnabled());
        existing.setTaskAssignedEnabled(newPreferences.isTaskAssignedEnabled());
        existing.setPriorityChangedEnabled(newPreferences.isPriorityChangedEnabled());
        existing.setTaskCompletedEnabled(newPreferences.isTaskCompletedEnabled());
        existing.setSendSummaryEmail(newPreferences.isSendSummaryEmail());
        existing.setSummaryEmailTime(newPreferences.getSummaryEmailTime());

        return preferencesRepository.save(existing);
    }

    public NotificationPreferences resetToDefaults(Long userId) {
        NotificationPreferences existing = getPreferences(userId);
        NotificationPreferences defaults = new NotificationPreferences(userId);

        existing.setEmailEnabled(defaults.isEmailEnabled());
        existing.setDailyReminderEnabled(defaults.isDailyReminderEnabled());
        existing.setDailyReminderTime(defaults.getDailyReminderTime());
        existing.setDeadlineTodayEnabled(defaults.isDeadlineTodayEnabled());
        existing.setDeadlineTomorrowEnabled(defaults.isDeadlineTomorrowEnabled());
        existing.setOverdueReminderEnabled(defaults.isOverdueReminderEnabled());
        existing.setTaskAssignedEnabled(defaults.isTaskAssignedEnabled());
        existing.setPriorityChangedEnabled(defaults.isPriorityChangedEnabled());
        existing.setTaskCompletedEnabled(defaults.isTaskCompletedEnabled());
        existing.setSendSummaryEmail(defaults.isSendSummaryEmail());
        existing.setSummaryEmailTime(defaults.getSummaryEmailTime());

        return preferencesRepository.save(existing);
    }
}
