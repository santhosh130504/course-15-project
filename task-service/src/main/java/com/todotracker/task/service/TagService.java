package com.todotracker.task.service;

import com.todotracker.task.model.Tag;
import com.todotracker.task.model.TaskTag;
import com.todotracker.task.repository.TagRepository;
import com.todotracker.task.repository.TaskTagRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;
//Manages tags and connects them to tasks
@Service
public class TagService {

    @Autowired
    private TagRepository tagRepository;

    @Autowired
    private TaskTagRepository taskTagRepository;

    public Tag createTag(Tag tag) {
        // Check if tag with same name already exists for this user
        return tagRepository.findByNameAndUserId(tag.getName(), tag.getUserId())
                .orElseGet(() -> tagRepository.save(tag));
    }

    public List<Tag> getAllTagsByUser(Long userId) {
        return tagRepository.findByUserId(userId);
    }

    public Tag getTagById(String id) {
        return tagRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Tag not found with id: " + id));
    }

    public Tag updateTag(String id, Tag tagDetails) {
        Tag tag = getTagById(id);
        tag.setName(tagDetails.getName());
        if (tagDetails.getColor() != null) {
            tag.setColor(tagDetails.getColor());
        }
        return tagRepository.save(tag);
    }

    @Transactional
    public void deleteTag(String id) {
        taskTagRepository.deleteByTagId(id);
        tagRepository.deleteById(id);
    }

    public void addTagToTask(String taskId, String tagId) {
        if (!taskTagRepository.existsByTaskIdAndTagId(taskId, tagId)) {
            TaskTag taskTag = new TaskTag(taskId, tagId);
            taskTagRepository.save(taskTag);
        }
    }

    @Transactional
    public void removeTagFromTask(String taskId, String tagId) {
        taskTagRepository.deleteByTaskIdAndTagId(taskId, tagId);
    }

    public List<Tag> getTagsForTask(String taskId) {
        List<TaskTag> taskTags = taskTagRepository.findByTaskId(taskId);
        return taskTags.stream()
                .map(taskTag -> getTagById(taskTag.getTagId()))
                .collect(Collectors.toList());
    }

    public List<Tag> searchTags(Long userId, String keyword) {
        return tagRepository.findByUserIdAndNameContainingIgnoreCase(userId, keyword);
    }
}
