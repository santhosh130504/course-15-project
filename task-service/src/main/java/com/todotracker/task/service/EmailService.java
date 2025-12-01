package com.todotracker.task.service;

import com.todotracker.task.model.Task;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
//Sends email alerts for deadlines, assignments, and task updates
@Service
public class EmailService {

    @Autowired
    private JavaMailSender mailSender;

    @Value("${spring.mail.username:noreply@todotracker.com}")
    private String fromEmail;

    public void sendDeadlineReminder(String toEmail, Task task) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setFrom(fromEmail);
            message.setTo(toEmail);
            message.setSubject("⏰ Task Deadline Reminder: " + task.getTitle());

            String emailBody = buildDeadlineReminderBody(task);
            message.setText(emailBody);

            mailSender.send(message);
            System.out.println("✅ Deadline reminder sent to " + toEmail + " for task: " + task.getTitle());
        } catch (Exception e) {
            System.err.println("❌ Failed to send email to " + toEmail + ": " + e.getMessage());
        }
    }

    public void sendTaskAssignmentNotification(String toEmail, Task task, String assignedByName) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setFrom(fromEmail);
            message.setTo(toEmail);
            message.setSubject("📋 New Task Assigned: " + task.getTitle());

            String emailBody = buildTaskAssignmentBody(task, assignedByName);
            message.setText(emailBody);

            mailSender.send(message);
            System.out.println("✅ Task assignment notification sent to " + toEmail);
        } catch (Exception e) {
            System.err.println("❌ Failed to send email to " + toEmail + ": " + e.getMessage());
        }
    }

    private String buildDeadlineReminderBody(Task task) {
        StringBuilder body = new StringBuilder();
        body.append("Hello,\n\n");
        body.append("This is a reminder that your task is due today!\n\n");
        body.append("📋 Task: ").append(task.getTitle()).append("\n");
        body.append("📅 Due Date: ").append(task.getDueDate()).append("\n");
        body.append("🎯 Priority: ").append(task.getPriority()).append("\n");
        body.append("📊 Status: ").append(task.getStatus()).append("\n\n");

        if (task.getDescription() != null && !task.getDescription().isEmpty()) {
            body.append("📝 Description:\n").append(task.getDescription()).append("\n\n");
        }

        body.append("Please complete this task as soon as possible.\n\n");
        body.append("Best regards,\n");
        body.append("To-Do Tracker Team");

        return body.toString();
    }

    private String buildTaskAssignmentBody(Task task, String assignedByName) {
        StringBuilder body = new StringBuilder();
        body.append("Hello,\n\n");
        body.append("A new task has been assigned to you by ").append(assignedByName).append(".\n\n");
        body.append("📋 Task: ").append(task.getTitle()).append("\n");
        body.append("📅 Due Date: ").append(task.getDueDate() != null ? task.getDueDate() : "Not set").append("\n");
        body.append("🎯 Priority: ").append(task.getPriority()).append("\n\n");

        if (task.getDescription() != null && !task.getDescription().isEmpty()) {
            body.append("📝 Description:\n").append(task.getDescription()).append("\n\n");
        }

        body.append("Please check your dashboard for more details.\n\n");
        body.append("Best regards,\n");
        body.append("To-Do Tracker Team");

        return body.toString();
    }

    public void sendOverdueNotification(String toEmail, Task task) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setFrom(fromEmail);
            message.setTo(toEmail);
            message.setSubject("⚠️ OVERDUE: " + task.getTitle());

            String emailBody = buildOverdueNotificationBody(task);
            message.setText(emailBody);

            mailSender.send(message);
            System.out.println("✅ Overdue notification sent to " + toEmail);
        } catch (Exception e) {
            System.err.println("❌ Failed to send overdue email to " + toEmail + ": " + e.getMessage());
        }
    }

    public void sendPriorityChangedNotification(String toEmail, Task task, String oldPriority, String newPriority) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setFrom(fromEmail);
            message.setTo(toEmail);
            message.setSubject("🔄 Priority Changed: " + task.getTitle());

            String emailBody = buildPriorityChangedBody(task, oldPriority, newPriority);
            message.setText(emailBody);

            mailSender.send(message);
            System.out.println("✅ Priority change notification sent to " + toEmail);
        } catch (Exception e) {
            System.err.println("❌ Failed to send priority change email to " + toEmail + ": " + e.getMessage());
        }
    }

    private String buildOverdueNotificationBody(Task task) {
        StringBuilder body = new StringBuilder();
        body.append("Hello,\n\n");
        body.append("⚠️ This task is OVERDUE and requires your immediate attention!\n\n");
        body.append("📋 Task: ").append(task.getTitle()).append("\n");
        body.append("📅 Was Due: ").append(task.getDueDate()).append("\n");
        body.append("🎯 Priority: ").append(task.getPriority()).append("\n");
        body.append("📊 Status: ").append(task.getStatus()).append("\n\n");

        if (task.getDescription() != null && !task.getDescription().isEmpty()) {
            body.append("📝 Description:\n").append(task.getDescription()).append("\n\n");
        }

        body.append("Please complete or reschedule this task as soon as possible.\n\n");
        body.append("Best regards,\n");
        body.append("To-Do Tracker Team");

        return body.toString();
    }

    private String buildPriorityChangedBody(Task task, String oldPriority, String newPriority) {
        StringBuilder body = new StringBuilder();
        body.append("Hello,\n\n");
        body.append("The priority of your task has been updated.\n\n");
        body.append("📋 Task: ").append(task.getTitle()).append("\n");
        body.append("🔄 Priority Change: ").append(oldPriority).append(" → ").append(newPriority).append("\n");
        body.append("📅 Due Date: ").append(task.getDueDate() != null ? task.getDueDate() : "Not set").append("\n");
        body.append("📊 Status: ").append(task.getStatus()).append("\n\n");

        if (task.getDescription() != null && !task.getDescription().isEmpty()) {
            body.append("📝 Description:\n").append(task.getDescription()).append("\n\n");
        }

        body.append("Please check your dashboard for more details.\n\n");
        body.append("Best regards,\n");
        body.append("To-Do Tracker Team");

        return body.toString();
    }

    public void sendTaskCreatedNotification(String toEmail, Task task) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setFrom(fromEmail);
            message.setTo(toEmail);
            message.setSubject("✅ Task Created: " + task.getTitle());

            String emailBody = buildTaskCreatedBody(task);
            message.setText(emailBody);

            mailSender.send(message);
            System.out.println("✅ Task created notification sent to " + toEmail);
        } catch (Exception e) {
            System.err.println("❌ Failed to send task created email to " + toEmail + ": " + e.getMessage());
        }
    }

    private String buildTaskCreatedBody(Task task) {
        StringBuilder body = new StringBuilder();
        body.append("Hello,\n\n");
        body.append("✅ Your task has been created successfully!\n\n");
        body.append("📋 Task: ").append(task.getTitle()).append("\n");
        body.append("🎯 Priority: ").append(task.getPriority()).append("\n");
        body.append("📊 Status: ").append(task.getStatus()).append("\n");
        body.append("📅 Due Date: ").append(task.getDueDate() != null ? task.getDueDate() : "Not set").append("\n\n");

        if (task.getDescription() != null && !task.getDescription().isEmpty()) {
            body.append("📝 Description:\n").append(task.getDescription()).append("\n\n");
        }

        body.append("You can view and manage this task in your dashboard.\n\n");
        body.append("Best regards,\n");
        body.append("To-Do Tracker Team");

        return body.toString();
    }
}
