package com.todotracker.task.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;
//Connects tasks with tags (many-to-many relationship)
// Junction document for many-to-many relationship between tasks and tags
@Document(collection = "task_tags")
public class TaskTag {

    @Id
    private String id;

    @Field("task_id")
    private String taskId;

    @Field("tag_id")
    private String tagId;

    public TaskTag() {
    }

    public TaskTag(String taskId, String tagId) {
        this.taskId = taskId;
        this.tagId = tagId;
    }

    // Getters and Setters

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getTaskId() {
        return taskId;
    }

    public void setTaskId(String taskId) {
        this.taskId = taskId;
    }

    public String getTagId() {
        return tagId;
    }

    public void setTagId(String tagId) {
        this.tagId = tagId;
    }

    @Override
    public String toString() {
        return "TaskTag{" +
                "id=" + id +
                ", taskId=" + taskId +
                ", tagId=" + tagId +
                '}';
    }
}
