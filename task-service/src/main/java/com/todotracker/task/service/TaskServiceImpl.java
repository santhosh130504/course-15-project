package com.todotracker.task.service;

import com.todotracker.task.model.Task;
import com.todotracker.task.repository.TaskRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;
//Implements task creation, updates, searching, and enforces 50-task limit
@Service
public class TaskServiceImpl implements TaskService {

    @Autowired
    private TaskRepository taskRepository;

    @Autowired
    private EmailService emailService;

    @Autowired
    private RestTemplate restTemplate;

    @Value("${task.max-per-user:50}")
    private int maxTasksPerUser;

    @Override
    public Task createTask(Task task) {
        // Check if user has reached task limit
        long userTaskCount = taskRepository.countByUserIdAndArchived(task.getUserId(), false);
        if (userTaskCount >= maxTasksPerUser) {
            throw new RuntimeException("Exceeded task limit. Subscribe to create more tasks.");
        }

        if (task.getStatus() == null || task.getStatus().isEmpty()) {
            task.setStatus("PENDING");
        }
        if (task.getPriority() == null || task.getPriority().isEmpty()) {
            task.setPriority("MEDIUM");
        }

        Task savedTask = taskRepository.save(task);

        // Send notification email to task creator
        try {
            String userEmail = getUserEmail(task.getUserId());
            if (userEmail != null) {
                sendTaskCreationNotification(userEmail, savedTask);
                System.out.println("✅ Task creation notification sent to " + userEmail);
            }
        } catch (Exception e) {
            System.err.println("⚠️ Failed to send task creation notification: " + e.getMessage());
            // Don't fail the task creation if email fails
        }

        return savedTask;
    }

    @Override
    public List<Task> getAllTasks(Long userId) {
        // Get tasks created by the user
        List<Task> createdTasks = taskRepository.findByUserIdAndArchived(userId, false);

        // Get tasks assigned to the user
        List<Task> assignedTasks = taskRepository.findByAssignedToAndArchived(userId, false);

        // Combine both lists and remove duplicates (in case a task is both created by and assigned to the same user)
        List<Task> allTasks = new java.util.ArrayList<>(createdTasks);
        for (Task task : assignedTasks) {
            if (!allTasks.stream().anyMatch(t -> t.getId().equals(task.getId()))) {
                allTasks.add(task);
            }
        }

        return allTasks;
    }

    @Override
    public Task getTaskById(String id) {
        return taskRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Task not found with id: " + id));
    }

    @Override
    public Task updateTask(String id, Task updatedTask) {
        Task existingTask = getTaskById(id);

        if (updatedTask.getTitle() != null) {
            existingTask.setTitle(updatedTask.getTitle());
        }
        if (updatedTask.getDescription() != null) {
            existingTask.setDescription(updatedTask.getDescription());
        }
        if (updatedTask.getPriority() != null) {
            existingTask.setPriority(updatedTask.getPriority());
        }
        if (updatedTask.getStatus() != null) {
            existingTask.setStatus(updatedTask.getStatus());
        }
        if (updatedTask.getDueDate() != null) {
            existingTask.setDueDate(updatedTask.getDueDate());
        }
        if (updatedTask.getCategoryId() != null) {
            existingTask.setCategoryId(updatedTask.getCategoryId());
        }

        return taskRepository.save(existingTask);
    }

    @Override
    public void deleteTask(String id) {
        if (!taskRepository.existsById(id)) {
            throw new RuntimeException("Task not found with id: " + id);
        }
        taskRepository.deleteById(id);
    }

    @Override
    public Task markAsComplete(String id) {
        Task task = getTaskById(id);
        task.setStatus("COMPLETED");
        return taskRepository.save(task);
    }

    @Override
    public Task toggleComplete(String id) {
        Task task = getTaskById(id);
        if ("COMPLETED".equals(task.getStatus())) {
            task.setStatus("PENDING");
        } else {
            task.setStatus("COMPLETED");
        }
        return taskRepository.save(task);
    }

    @Override
    public Task archiveTask(String id) {
        Task task = getTaskById(id);
        task.setArchived(true);
        return taskRepository.save(task);
    }

    @Override
    public Task unarchiveTask(String id) {
        Task task = getTaskById(id);
        task.setArchived(false);
        return taskRepository.save(task);
    }

    @Override
    public List<Task> getArchivedTasks(Long userId) {
        return taskRepository.findByUserIdAndArchived(userId, true);
    }

    @Override
    public List<Task> getTasksByStatus(Long userId, String status) {
        return taskRepository.findByUserIdAndStatusAndArchived(userId, status, false);
    }

    @Override
    public List<Task> getTasksByPriority(Long userId, String priority) {
        return taskRepository.findByUserIdAndPriorityAndArchived(userId, priority, false);
    }

    @Override
    public List<Task> getTasksByCategory(Long userId, String categoryId) {
        return taskRepository.findByUserIdAndCategoryIdAndArchived(userId, categoryId, false);
    }

    @Override
    public List<Task> getOverdueTasks(Long userId) {
        LocalDate today = LocalDate.now();
        return taskRepository.findByUserIdAndDueDateBeforeAndArchived(userId, today, false);
    }

    @Override
    public List<Task> getUpcomingTasks(Long userId) {
        LocalDate today = LocalDate.now();
        return taskRepository.findByUserIdAndDueDateAfterAndArchived(userId, today, false);
    }

    @Override
    public List<Task> searchTasks(Long userId, String keyword) {
        // Search in both title and description, exclude archived tasks
        List<Task> titleMatches = taskRepository.findByUserIdAndTitleContainingIgnoreCaseAndArchived(userId, keyword, false);
        List<Task> descMatches = taskRepository.findByUserIdAndDescriptionContainingIgnoreCaseAndArchived(userId, keyword, false);

        // Combine results and remove duplicates
        titleMatches.addAll(descMatches);
        return titleMatches.stream()
                .distinct()
                .toList();
    }

    @Override
    public TaskStats getTaskStats(Long userId) {
        long total = taskRepository.countByUserIdAndArchived(userId, false);
        long completed = taskRepository.countByUserIdAndStatusAndArchived(userId, "COMPLETED", false);
        long pending = taskRepository.countByUserIdAndStatusAndArchived(userId, "PENDING", false);
        long overdue = getOverdueTasks(userId).stream()
                .filter(task -> !"COMPLETED".equals(task.getStatus()))
                .count();

        return new TaskStats(total, completed, pending, overdue);
    }

    @Override
    public Task assignTask(String taskId, Long assignedTo, Long assignedBy) {
        Task task = getTaskById(taskId);
        task.setAssignedTo(assignedTo);
        task.setAssignedBy(assignedBy);
        return taskRepository.save(task);
    }

    @Override
    public List<Task> getTasksAssignedToUser(Long userId) {
        return taskRepository.findByAssignedToAndArchived(userId, false);
    }

    // Helper method to get user email from user service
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

    // Helper method to send task creation notification
    private void sendTaskCreationNotification(String toEmail, Task task) {
        try {
            emailService.sendTaskCreatedNotification(toEmail, task);
        } catch (Exception e) {
            System.err.println("❌ Failed to send task creation notification: " + e.getMessage());
        }
    }
}
