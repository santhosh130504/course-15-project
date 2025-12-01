package com.todotracker.task.repository;

import com.todotracker.task.model.Task;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
//Saves/retrieves tasks from MongoDB with search queries
// This interface gives us database methods for free!
// MongoRepository<Task, String> means: work with Task document, ID is String type
@Repository
public interface TaskRepository extends MongoRepository<Task, String> {

    // Spring Data MongoDB automatically creates these methods from the method name!
    // No need to write queries - Spring does it for us

    // Find all tasks for a specific user
    List<Task> findByUserId(Long userId);

    // Find tasks by user and archived status
    // Example: findByUserIdAndArchived(1L, false) gets all non-archived tasks for user 1
    List<Task> findByUserIdAndArchived(Long userId, boolean archived);

    // Find tasks by user and status
    // Example: findByUserIdAndStatus(1L, "COMPLETED") gets all completed tasks
    List<Task> findByUserIdAndStatus(Long userId, String status);

    // Find tasks by user, status and not archived
    List<Task> findByUserIdAndStatusAndArchived(Long userId, String status, boolean archived);

    // Find tasks by user and priority
    List<Task> findByUserIdAndPriority(Long userId, String priority);

    // Find tasks by user, priority and not archived
    List<Task> findByUserIdAndPriorityAndArchived(Long userId, String priority, boolean archived);

    // Find tasks by user and category
    List<Task> findByUserIdAndCategoryId(Long userId, String categoryId);

    // Find tasks by user, category and not archived
    List<Task> findByUserIdAndCategoryIdAndArchived(Long userId, String categoryId, boolean archived);

    // Find tasks by user where due date is today or past (overdue tasks)
    List<Task> findByUserIdAndDueDateBefore(Long userId, LocalDate date);

    // Find tasks by user, due date before and not archived
    List<Task> findByUserIdAndDueDateBeforeAndArchived(Long userId, LocalDate date, boolean archived);

    // Find tasks by user where due date is in future
    List<Task> findByUserIdAndDueDateAfter(Long userId, LocalDate date);

    // Find tasks by user, due date after and not archived
    List<Task> findByUserIdAndDueDateAfterAndArchived(Long userId, LocalDate date, boolean archived);

    // Find tasks by user, ordered by due date (earliest first)
    List<Task> findByUserIdOrderByDueDateAsc(Long userId);

    // Find tasks by user, ordered by priority (we'll need to handle this in service)
    List<Task> findByUserIdOrderByCreatedAtDesc(Long userId);

    // Search tasks by title (case-insensitive)
    // Example: findByUserIdAndTitleContainingIgnoreCase(1L, "buy") finds "Buy groceries"
    List<Task> findByUserIdAndTitleContainingIgnoreCase(Long userId, String keyword);

    // Search tasks by title and not archived
    List<Task> findByUserIdAndTitleContainingIgnoreCaseAndArchived(Long userId, String keyword, boolean archived);

    // Search tasks by description
    List<Task> findByUserIdAndDescriptionContainingIgnoreCase(Long userId, String keyword);

    // Search tasks by description and not archived
    List<Task> findByUserIdAndDescriptionContainingIgnoreCaseAndArchived(Long userId, String keyword, boolean archived);

    // Count total tasks for a user
    long countByUserId(Long userId);

    // Count non-archived tasks for a user
    long countByUserIdAndArchived(Long userId, boolean archived);

    // Count completed tasks for a user
    long countByUserIdAndStatus(Long userId, String status);

    // Count completed non-archived tasks
    long countByUserIdAndStatusAndArchived(Long userId, String status, boolean archived);

    // Find tasks assigned to a specific user
    List<Task> findByAssignedTo(Long assignedTo);

    // Find tasks assigned to a specific user and not archived
    List<Task> findByAssignedToAndArchived(Long assignedTo, boolean archived);
}
