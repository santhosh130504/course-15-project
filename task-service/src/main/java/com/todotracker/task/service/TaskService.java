package com.todotracker.task.service;

import com.todotracker.task.model.Task;

import java.time.LocalDate;
import java.util.List;
//Defines what task operations are available
// This is an interface - it defines what methods we need
// The actual implementation will be in TaskServiceImpl
public interface TaskService {

    // Create a new task
    Task createTask(Task task);

    // Get all tasks for a user (not archived)
    List<Task> getAllTasks(Long userId);

    // Get a single task by ID
    Task getTaskById(String id);

    // Update an existing task
    Task updateTask(String id, Task task);

    // Delete a task
    void deleteTask(String id);

    // Mark task as complete
    Task markAsComplete(String id);

    // Toggle task completion status
    Task toggleComplete(String id);

    // Archive a task (hide it)
    Task archiveTask(String id);

    // Unarchive a task (show it again)
    Task unarchiveTask(String id);

    // Get all archived tasks for a user
    List<Task> getArchivedTasks(Long userId);

    // Get tasks by status
    List<Task> getTasksByStatus(Long userId, String status);

    // Get tasks by priority
    List<Task> getTasksByPriority(Long userId, String priority);

    // Get tasks by category
    List<Task> getTasksByCategory(Long userId, String categoryId);

    // Get overdue tasks (due date is in past)
    List<Task> getOverdueTasks(Long userId);

    // Get upcoming tasks (due date is in future)
    List<Task> getUpcomingTasks(Long userId);

    // Search tasks by title
    List<Task> searchTasks(Long userId, String keyword);

    // Get task statistics for a user
    TaskStats getTaskStats(Long userId);

    // Assign a task to a user
    Task assignTask(String taskId, Long assignedTo, Long assignedBy);

    // Get tasks assigned to a specific user
    List<Task> getTasksAssignedToUser(Long userId);

    // Inner class for task statistics
    class TaskStats {
        private long total;
        private long completed;
        private long pending;
        private long overdue;

        public TaskStats(long total, long completed, long pending, long overdue) {
            this.total = total;
            this.completed = completed;
            this.pending = pending;
            this.overdue = overdue;
        }

        // Getters
        public long getTotal() { return total; }
        public long getCompleted() { return completed; }
        public long getPending() { return pending; }
        public long getOverdue() { return overdue; }
    }
}
