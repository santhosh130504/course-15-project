package com.todotracker.user.service;

import com.todotracker.user.dto.AuthResponse;
import com.todotracker.user.dto.LoginRequest;
import com.todotracker.user.dto.RegisterRequest;
import com.todotracker.user.model.User;
import com.todotracker.user.repository.UserRepository;
import com.todotracker.user.security.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
// Business logic for user registration, login, profile updates, and subscription management
@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtUtil jwtUtil;

    public AuthResponse register(RegisterRequest request) {
        if (userRepository.existsByUsername(request.getUsername())) {
            throw new RuntimeException("Username already exists!");
        }

        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already exists!");
        }

        // Validate profile image size (max 5MB base64 ~ 6.6MB string)
        if (request.getProfileImage() != null && request.getProfileImage().length() > 7000000) {
            throw new RuntimeException("Profile image is too large. Please use a smaller image.");
        }

        User user = new User();
        user.setUsername(request.getUsername());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setFirstName(request.getFirstName());
        user.setLastName(request.getLastName());
        user.setProfileImage(request.getProfileImage());
        user.setActive(true);
        User savedUser = userRepository.save(user);
        String token = jwtUtil.generateToken(savedUser.getUsername(), savedUser.getId());

        return new AuthResponse(token, savedUser.getUsername(), savedUser.getEmail(), savedUser.getId(),
                savedUser.getSubscriptionStatus(), savedUser.getSubscriptionEndDate(), savedUser.getProfileImage());
    }

    public AuthResponse login(LoginRequest request) {
        User user = userRepository.findByUsernameOrEmail(request.getUsername(), request.getUsername())
                .orElseThrow(() -> new RuntimeException("User not found!"));

        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new RuntimeException("Invalid password!");
        }

        if (!user.isActive()) {
            throw new RuntimeException("Account is inactive!");
        }

        user.setLastLogin(LocalDateTime.now());

        // Check and update subscription status if expired
        if ("PREMIUM".equals(user.getSubscriptionStatus()) &&
                user.getSubscriptionEndDate() != null &&
                LocalDateTime.now().isAfter(user.getSubscriptionEndDate())) {
            user.setSubscriptionStatus("FREE");
        }

        userRepository.save(user);

        String token = jwtUtil.generateToken(user.getUsername(), user.getId());
        return new AuthResponse(token, user.getUsername(), user.getEmail(), user.getId(),
                user.getSubscriptionStatus(), user.getSubscriptionEndDate(), user.getProfileImage());
    }

    public User getUserById(Long userId) {
        return userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found!"));
    }

    public User updateUser(Long userId, User updatedUser) {
        User user = getUserById(userId);

        if (updatedUser.getFirstName() != null) {
            user.setFirstName(updatedUser.getFirstName());
        }
        if (updatedUser.getLastName() != null) {
            user.setLastName(updatedUser.getLastName());
        }
        if (updatedUser.getEmail() != null) {
            if (userRepository.existsByEmail(updatedUser.getEmail()) &&
                    !user.getEmail().equals(updatedUser.getEmail())) {
                throw new RuntimeException("Email already exists!");
            }
            user.setEmail(updatedUser.getEmail());
        }

        return userRepository.save(user);
    }

    public User updateProfileImage(Long userId, String profileImage) {
        User user = getUserById(userId);
        user.setProfileImage(profileImage);
        return userRepository.save(user);
    }

    public java.util.List<User> getAllUsers() {
        return userRepository.findAll();
    }

    public User updateUserRole(Long userId, String role) {
        User user = getUserById(userId);

        // Validate role
        if (!role.equals("ADMIN") && !role.equals("CONTRIBUTOR")) {
            throw new RuntimeException("Invalid role! Must be ADMIN or CONTRIBUTOR");
        }

        user.setRole(role);
        return userRepository.save(user);
    }

    public User createUserByAdmin(RegisterRequest request) {
        if (userRepository.existsByUsername(request.getUsername())) {
            throw new RuntimeException("Username already exists!");
        }

        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already exists!");
        }

        User user = new User();
        user.setUsername(request.getUsername());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setFirstName(request.getFirstName());
        user.setLastName(request.getLastName());
        user.setProfileImage(request.getProfileImage());
        user.setActive(true);

        // Set role from request, default to CONTRIBUTOR if not specified
        String role = request.getRole() != null ? request.getRole() : "CONTRIBUTOR";
        if (!role.equals("ADMIN") && !role.equals("CONTRIBUTOR")) {
            throw new RuntimeException("Invalid role! Must be ADMIN or CONTRIBUTOR");
        }
        user.setRole(role);

        return userRepository.save(user);
    }

    public User activateSubscription(Long userId) {
        User user = getUserById(userId);

        LocalDateTime now = LocalDateTime.now();
        LocalDateTime endDate = now.plusDays(30); // 30 days subscription

        user.setSubscriptionStatus("PREMIUM");
        user.setSubscriptionStartDate(now);
        user.setSubscriptionEndDate(endDate);

        return userRepository.save(user);
    }

    public void checkAndExpireSubscriptions() {
        java.util.List<User> users = userRepository.findAll();
        LocalDateTime now = LocalDateTime.now();

        for (User user : users) {
            if ("PREMIUM".equals(user.getSubscriptionStatus()) &&
                    user.getSubscriptionEndDate() != null &&
                    now.isAfter(user.getSubscriptionEndDate())) {
                // Subscription has expired
                user.setSubscriptionStatus("FREE");
                userRepository.save(user);
            }
        }
    }
}
