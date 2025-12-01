package com.todotracker.task.repository;

import com.todotracker.task.model.TaskTag;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
//Manages task-tag relationships
@Repository
public interface TaskTagRepository extends MongoRepository<TaskTag, String> {

    // Find all tags for a specific task
    List<TaskTag> findByTaskId(String taskId);

    // Find all tasks that have a specific tag
    List<TaskTag> findByTagId(String tagId);

    // Delete specific task-tag relationship
    void deleteByTaskIdAndTagId(String taskId, String tagId);

    // Delete all tags for a task (when task is deleted)
    void deleteByTaskId(String taskId);

    // Delete all tasks for a tag (when tag is deleted)
    void deleteByTagId(String tagId);

    // Check if a task has a specific tag
    boolean existsByTaskIdAndTagId(String taskId, String tagId);
}
