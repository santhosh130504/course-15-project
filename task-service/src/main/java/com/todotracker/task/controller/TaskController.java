package com.todotracker.task.controller;

import com.todotracker.task.dto.TaskDTO;
import com.todotracker.task.model.Task;
import com.todotracker.task.model.Subtask;
import com.todotracker.task.service.TaskService;
import com.todotracker.task.service.TaskService.TaskStats;
import com.todotracker.task.service.SubtaskService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;

import java.util.List;
import java.util.stream.Collectors;
//REST API for all task operations: create, update, delete, search, archive
@RestController
@RequestMapping("/api/tasks")
public class TaskController {

    @Autowired
    private TaskService taskService;

    @Autowired
    private SubtaskService subtaskService;

    @PostMapping
    public ResponseEntity<TaskDTO> createTask(@Valid @RequestBody Task task) {
        try {
            Task createdTask = taskService.createTask(task);
            return new ResponseEntity<>(new TaskDTO(createdTask), HttpStatus.CREATED);
        } catch (RuntimeException e) {
            // If task limit reached, return error with message
            throw e;
        }
    }
    @GetMapping("/user/{userId}")
    public ResponseEntity<List<TaskDTO>> getAllTasks(@PathVariable Long userId) {
        List<Task> tasks = taskService.getAllTasks(userId);
        List<TaskDTO> taskDTOs = tasks.stream()
                .map(TaskDTO::new)
                .collect(Collectors.toList());
        return ResponseEntity.ok(taskDTOs);
    }

    @GetMapping("/{id}")
    public ResponseEntity<TaskDTO> getTaskById(@PathVariable String id) {
        Task task = taskService.getTaskById(id);
        return ResponseEntity.ok(new TaskDTO(task));
    }

    @PutMapping("/{id}")
    public ResponseEntity<TaskDTO> updateTask(@PathVariable String id, @Valid @RequestBody Task task) {
        Task updatedTask = taskService.updateTask(id, task);
        return ResponseEntity.ok(new TaskDTO(updatedTask));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTask(@PathVariable String id) {
        taskService.deleteTask(id);
        return ResponseEntity.noContent().build();
    }

    @PatchMapping("/{id}/complete")
    public ResponseEntity<TaskDTO> markAsComplete(@PathVariable String id) {
        Task task = taskService.markAsComplete(id);
        return ResponseEntity.ok(new TaskDTO(task));
    }

    @PutMapping("/{id}/toggle-complete")
    public ResponseEntity<TaskDTO> toggleComplete(@PathVariable String id) {
        Task task = taskService.toggleComplete(id);
        return ResponseEntity.ok(new TaskDTO(task));
    }

    @PatchMapping("/{id}/archive")
    public ResponseEntity<TaskDTO> archiveTask(@PathVariable String id) {
        Task task = taskService.archiveTask(id);
        return ResponseEntity.ok(new TaskDTO(task));
    }

    @PatchMapping("/{id}/unarchive")
    public ResponseEntity<TaskDTO> unarchiveTask(@PathVariable String id) {
        Task task = taskService.unarchiveTask(id);
        return ResponseEntity.ok(new TaskDTO(task));
    }

    @GetMapping("/user/{userId}/archived")
    public ResponseEntity<List<TaskDTO>> getArchivedTasks(@PathVariable Long userId) {
        List<Task> tasks = taskService.getArchivedTasks(userId);
        List<TaskDTO> taskDTOs = tasks.stream()
                .map(TaskDTO::new)
                .collect(Collectors.toList());
        return ResponseEntity.ok(taskDTOs);
    }

    @GetMapping("/user/{userId}/status/{status}")
    public ResponseEntity<List<TaskDTO>> getTasksByStatus(
            @PathVariable Long userId,
            @PathVariable String status) {
        List<Task> tasks = taskService.getTasksByStatus(userId, status);
        List<TaskDTO> taskDTOs = tasks.stream()
                .map(TaskDTO::new)
                .collect(Collectors.toList());
        return ResponseEntity.ok(taskDTOs);
    }

    @GetMapping("/user/{userId}/priority/{priority}")
    public ResponseEntity<List<TaskDTO>> getTasksByPriority(
            @PathVariable Long userId,
            @PathVariable String priority) {
        List<Task> tasks = taskService.getTasksByPriority(userId, priority);
        List<TaskDTO> taskDTOs = tasks.stream()
                .map(TaskDTO::new)
                .collect(Collectors.toList());
        return ResponseEntity.ok(taskDTOs);
    }

    @GetMapping("/user/{userId}/category/{categoryId}")
    public ResponseEntity<List<TaskDTO>> getTasksByCategory(
            @PathVariable Long userId,
            @PathVariable String categoryId) {
        List<Task> tasks = taskService.getTasksByCategory(userId, categoryId);
        List<TaskDTO> taskDTOs = tasks.stream()
                .map(TaskDTO::new)
                .collect(Collectors.toList());
        return ResponseEntity.ok(taskDTOs);
    }

    @GetMapping("/user/{userId}/overdue")
    public ResponseEntity<List<TaskDTO>> getOverdueTasks(@PathVariable Long userId) {
        List<Task> tasks = taskService.getOverdueTasks(userId);
        List<TaskDTO> taskDTOs = tasks.stream()
                .map(TaskDTO::new)
                .collect(Collectors.toList());
        return ResponseEntity.ok(taskDTOs);
    }

    @GetMapping("/user/{userId}/upcoming")
    public ResponseEntity<List<TaskDTO>> getUpcomingTasks(@PathVariable Long userId) {
        List<Task> tasks = taskService.getUpcomingTasks(userId);
        List<TaskDTO> taskDTOs = tasks.stream()
                .map(TaskDTO::new)
                .collect(Collectors.toList());
        return ResponseEntity.ok(taskDTOs);
    }

    @GetMapping("/user/{userId}/search")
    public ResponseEntity<List<TaskDTO>> searchTasks(
            @PathVariable Long userId,
            @RequestParam String keyword) {
        List<Task> tasks = taskService.searchTasks(userId, keyword);
        List<TaskDTO> taskDTOs = tasks.stream()
                .map(TaskDTO::new)
                .collect(Collectors.toList());
        return ResponseEntity.ok(taskDTOs);
    }

    @GetMapping("/user/{userId}/stats")
    public ResponseEntity<TaskStats> getTaskStats(@PathVariable Long userId) {
        TaskStats stats = taskService.getTaskStats(userId);
        return ResponseEntity.ok(stats);
    }

    @PatchMapping("/{id}/assign")
    public ResponseEntity<TaskDTO> assignTask(
            @PathVariable String id,
            @RequestParam Long assignedTo,
            @RequestParam Long assignedBy) {
        Task task = taskService.assignTask(id, assignedTo, assignedBy);
        return ResponseEntity.ok(new TaskDTO(task));
    }

    @GetMapping("/user/{userId}/assigned")
    public ResponseEntity<List<TaskDTO>> getAssignedTasks(@PathVariable Long userId) {
        List<Task> tasks = taskService.getTasksAssignedToUser(userId);
        List<TaskDTO> taskDTOs = tasks.stream()
                .map(TaskDTO::new)
                .collect(Collectors.toList());
        return ResponseEntity.ok(taskDTOs);
    }

    @GetMapping("/ping")
    public ResponseEntity<String> ping() {
        return ResponseEntity.ok("Task Service is running!");
    }

    // ========== SUBTASK ENDPOINTS ==========

    @PostMapping("/{taskId}/subtasks")
    public ResponseEntity<Subtask> createSubtask(
            @PathVariable String taskId,
            @RequestBody Subtask subtask) {
        subtask.setTaskId(taskId);
        Subtask createdSubtask = subtaskService.createSubtask(subtask);
        return new ResponseEntity<>(createdSubtask, HttpStatus.CREATED);
    }

    @GetMapping("/{taskId}/subtasks")
    public ResponseEntity<List<Subtask>> getSubtasks(@PathVariable String taskId) {
        List<Subtask> subtasks = subtaskService.getSubtasksByTaskId(taskId);
        return ResponseEntity.ok(subtasks);
    }

    @PutMapping("/{taskId}/subtasks/{subtaskId}")
    public ResponseEntity<Subtask> updateSubtask(
            @PathVariable String taskId,
            @PathVariable String subtaskId,
            @RequestBody Subtask subtask) {
        Subtask updatedSubtask = subtaskService.updateSubtask(subtaskId, subtask);
        return ResponseEntity.ok(updatedSubtask);
    }

    @DeleteMapping("/{taskId}/subtasks/{subtaskId}")
    public ResponseEntity<Void> deleteSubtask(
            @PathVariable String taskId,
            @PathVariable String subtaskId) {
        subtaskService.deleteSubtask(subtaskId);
        return ResponseEntity.noContent().build();
    }

    @PatchMapping("/{taskId}/subtasks/{subtaskId}/toggle")
    public ResponseEntity<Subtask> toggleSubtaskComplete(
            @PathVariable String taskId,
            @PathVariable String subtaskId) {
        Subtask subtask = subtaskService.toggleSubtaskComplete(subtaskId);
        return ResponseEntity.ok(subtask);
    }
}