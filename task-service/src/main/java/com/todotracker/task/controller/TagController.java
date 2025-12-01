package com.todotracker.task.controller;

import com.todotracker.task.model.Tag;
import com.todotracker.task.service.TagService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
//- API for tag management and attaching tags to tasks
@RestController
@RequestMapping("/api/tags")
public class TagController {

    @Autowired
    private TagService tagService;

    @PostMapping
    public ResponseEntity<Tag> createTag(@RequestBody Tag tag) {
        Tag createdTag = tagService.createTag(tag);
        return new ResponseEntity<>(createdTag, HttpStatus.CREATED);
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<Tag>> getAllTags(@PathVariable Long userId) {
        List<Tag> tags = tagService.getAllTagsByUser(userId);
        return ResponseEntity.ok(tags);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Tag> getTagById(@PathVariable String id) {
        Tag tag = tagService.getTagById(id);
        return ResponseEntity.ok(tag);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Tag> updateTag(@PathVariable String id, @RequestBody Tag tag) {
        Tag updatedTag = tagService.updateTag(id, tag);
        return ResponseEntity.ok(updatedTag);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTag(@PathVariable String id) {
        tagService.deleteTag(id);
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/{tagId}/tasks/{taskId}")
    public ResponseEntity<Void> addTagToTask(
            @PathVariable String tagId,
            @PathVariable String taskId) {
        tagService.addTagToTask(taskId, tagId);
        return ResponseEntity.ok().build();
    }

    @DeleteMapping("/{tagId}/tasks/{taskId}")
    public ResponseEntity<Void> removeTagFromTask(
            @PathVariable String tagId,
            @PathVariable String taskId) {
        tagService.removeTagFromTask(taskId, tagId);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/task/{taskId}")
    public ResponseEntity<List<Tag>> getTagsForTask(@PathVariable String taskId) {
        List<Tag> tags = tagService.getTagsForTask(taskId);
        return ResponseEntity.ok(tags);
    }
}
