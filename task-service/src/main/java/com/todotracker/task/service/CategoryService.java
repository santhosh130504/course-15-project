package com.todotracker.task.service;

import com.todotracker.task.model.Category;

import java.util.List;
//Defines category operations
// Interface for Category operations
public interface CategoryService {

    // Create a new category
    Category createCategory(Category category);

    // Get all categories for a user
    List<Category> getAllCategories(Long userId);

    // Get a single category by ID
    Category getCategoryById(String id);

    // Update a category
    Category updateCategory(String id, Category category);

    // Delete a category
    void deleteCategory(String id);
}
