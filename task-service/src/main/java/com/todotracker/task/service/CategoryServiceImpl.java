package com.todotracker.task.service;

import com.todotracker.task.model.Category;
import com.todotracker.task.repository.CategoryRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
//Implements category management with duplicate prevention
@Service
public class CategoryServiceImpl implements CategoryService {

    @Autowired
    private CategoryRepository categoryRepository;

    @Override
    public Category createCategory(Category category) {
        // Check if category with same name already exists for this user
        if (categoryRepository.existsByNameAndUserId(category.getName(), category.getUserId())) {
            throw new RuntimeException("Category with name '" + category.getName() + "' already exists!");
        }

        // Set default color if not provided
        if (category.getColor() == null || category.getColor().isEmpty()) {
            category.setColor("#6C757D");
        }

        return categoryRepository.save(category);
    }

    @Override
    public List<Category> getAllCategories(Long userId) {
        return categoryRepository.findByUserId(userId);
    }

    @Override
    public Category getCategoryById(String id) {
        return categoryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Category not found with id: " + id));
    }

    @Override
    public Category updateCategory(String id, Category updatedCategory) {
        Category existingCategory = getCategoryById(id);

        // Update fields
        if (updatedCategory.getName() != null) {
            existingCategory.setName(updatedCategory.getName());
        }
        if (updatedCategory.getColor() != null) {
            existingCategory.setColor(updatedCategory.getColor());
        }
        if (updatedCategory.getIcon() != null) {
            existingCategory.setIcon(updatedCategory.getIcon());
        }

        return categoryRepository.save(existingCategory);
    }

    @Override
    public void deleteCategory(String id) {
        if (!categoryRepository.existsById(id)) {
            throw new RuntimeException("Category not found with id: " + id);
        }
        categoryRepository.deleteById(id);
    }
}
