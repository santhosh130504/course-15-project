package com.todotracker.task.repository;

import com.todotracker.task.model.Tag;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
//Manages tag data
@Repository
public interface TagRepository extends MongoRepository<Tag, String> {

    // Find all tags for a user
    List<Tag> findByUserId(Long userId);

    // Find tag by name and user (to prevent duplicates)
    Optional<Tag> findByNameAndUserId(String name, Long userId);

    // Search tags by name
    List<Tag> findByUserIdAndNameContainingIgnoreCase(Long userId, String keyword);
}
