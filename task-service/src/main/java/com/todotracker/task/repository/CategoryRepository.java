package com.todotracker.task.repository;

import com.todotracker.task.model.Category;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
//saves/retrieves tasks from MongoDB with search queries
// Repository for Category - gives us database methods
@Repository
public interface CategoryRepository extends MongoRepository<Category, String> {

    // Find all categories for a user
    List<Category> findByUserId(Long userId);

    // Find a category by name and user (to avoid duplicates)
    Optional<Category> findByNameAndUserId(String name, Long userId);

    // Check if a category name already exists for a user
    boolean existsByNameAndUserId(String name, Long userId);

    // Count categories for a user
    long countByUserId(Long userId);
}


