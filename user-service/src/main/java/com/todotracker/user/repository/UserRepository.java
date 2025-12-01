package com.todotracker.user.repository;

import com.todotracker.user.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;
// JPA repository for database operations on User entities with custom query methods
@Repository
public interface UserRepository extends JpaRepository<User, Long> {

    // Find user by username (for login)
    Optional<User> findByUsername(String username);

    // Find user by email
    Optional<User> findByEmail(String email);

    // Check if username already exists (for registration)
    boolean existsByUsername(String username);

    // Check if email already exists
    boolean existsByEmail(String email);

    // Find by username or email (useful for login)
    Optional<User> findByUsernameOrEmail(String username, String email);
}
