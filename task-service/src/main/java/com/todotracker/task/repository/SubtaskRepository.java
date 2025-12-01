package com.todotracker.task.repository;

import com.todotracker.task.model.Subtask;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
//Manages subtask database operations
@Repository
public interface SubtaskRepository extends MongoRepository<Subtask, String> {

    // Find all subtasks for a specific task
    List<Subtask> findByTaskId(String taskId);

    // Find all subtasks for a task that are completed
    List<Subtask> findByTaskIdAndCompleted(String taskId, boolean completed);

    // Count total subtasks for a task
    long countByTaskId(String taskId);

    // Count completed subtasks for a task
    long countByTaskIdAndCompleted(String taskId, boolean completed);

    // Delete all subtasks for a task (when task is deleted)
    void deleteByTaskId(String taskId);
}
