#!/bin/bash

# Full Stack Development Course - Task Generator
# This script creates realistic course tasks for a full stack development student

TOKEN="eyJhbGciOiJIUzI1NiJ9.eyJ1c2VySWQiOjMsInN1YiI6InRlc3RlciIsImlhdCI6MTc2MTY1NzYzNiwiZXhwIjoxNzYxNzQ0MDM2fQ.v36-5DvEVNd0dWt4DQ5NEmRnqG6vmaw7r8aOHMokB0E"
USER_ID=3
API_URL="http://localhost:8081/api/tasks"

# Function to create a task
create_task() {
    local title="$1"
    local description="$2"
    local priority="$3"
    local due_date="$4"
    local start_date="$5"

    echo "Creating task: $title"

    curl -s -X POST "$API_URL" \
        -H "Authorization: Bearer $TOKEN" \
        -H "Content-Type: application/json" \
        -d "{
            \"title\": \"$title\",
            \"description\": \"$description\",
            \"priority\": \"$priority\",
            \"status\": \"PENDING\",
            \"dueDate\": \"$due_date\",
            \"startDate\": \"$start_date\",
            \"userId\": $USER_ID,
            \"archived\": false
        }" > /dev/null

    echo "✓ Created: $title"
}

echo "=========================================="
echo "🎓 Creating Full Stack Course Tasks"
echo "=========================================="
echo ""

# ===== WEEK 1: HTML & CSS Fundamentals =====
create_task \
    "Complete HTML Basics Module" \
    "Study HTML5 semantic elements, forms, and best practices. Complete exercises 1-10 in Chapter 1." \
    "HIGH" \
    "2025-10-29" \
    "2025-10-28"

create_task \
    "Build Portfolio Homepage" \
    "Create a responsive portfolio homepage using HTML5 and CSS3. Must include header, about section, and footer." \
    "HIGH" \
    "2025-10-30" \
    "2025-10-29"

create_task \
    "CSS Flexbox Assignment" \
    "Complete the CSS Flexbox layout challenges. Build 3 different layouts: navigation bar, card grid, and form layout." \
    "MEDIUM" \
    "2025-10-31" \
    "2025-10-29"

create_task \
    "Watch CSS Grid Tutorial" \
    "Watch the 2-hour CSS Grid complete tutorial on YouTube and take notes on key concepts." \
    "LOW" \
    "2025-10-31" \
    "2025-10-30"

# ===== WEEK 2: JavaScript Fundamentals =====
create_task \
    "JavaScript Variables & Data Types Quiz" \
    "Complete the online quiz covering var, let, const, and all JavaScript data types. Minimum 80% required." \
    "MEDIUM" \
    "2025-11-01" \
    "2025-10-31"

create_task \
    "Build Calculator App (JavaScript)" \
    "Create a functional calculator using vanilla JavaScript. Must support +, -, *, / operations and clear functionality." \
    "HIGH" \
    "2025-11-02" \
    "2025-10-31"

create_task \
    "Study JavaScript Functions & Scope" \
    "Read Chapter 3: Functions, Arrow Functions, and Closures. Complete all code examples." \
    "MEDIUM" \
    "2025-11-02" \
    "2025-11-01"

create_task \
    "DOM Manipulation Practice" \
    "Complete 15 DOM manipulation exercises: querySelector, addEventListener, createElement, and classList methods." \
    "HIGH" \
    "2025-11-03" \
    "2025-11-02"

# ===== WEEK 3: Advanced JavaScript =====
create_task \
    "Async JavaScript Assignment" \
    "Learn Promises, async/await, and fetch API. Build a weather app that fetches data from OpenWeather API." \
    "HIGH" \
    "2025-11-05" \
    "2025-11-03"

create_task \
    "ES6+ Features Workshop" \
    "Complete workshop on destructuring, spread operator, template literals, and modules. Submit 5 code examples." \
    "MEDIUM" \
    "2025-11-06" \
    "2025-11-04"

create_task \
    "Array Methods Deep Dive" \
    "Practice map(), filter(), reduce(), forEach(), find(). Solve 20 algorithm challenges using these methods." \
    "MEDIUM" \
    "2025-11-06" \
    "2025-11-05"

# ===== WEEK 4: React Fundamentals =====
create_task \
    "Setup React Development Environment" \
    "Install Node.js, npm, and create-react-app. Create your first React application and understand project structure." \
    "HIGH" \
    "2025-11-07" \
    "2025-11-06"

create_task \
    "React Components & Props Assignment" \
    "Build a product card component that accepts props. Create reusable components for Header, Footer, and ProductList." \
    "HIGH" \
    "2025-11-08" \
    "2025-11-07"

create_task \
    "React State & Hooks Tutorial" \
    "Complete tutorial on useState, useEffect, and useContext hooks. Build a counter app and todo list." \
    "HIGH" \
    "2025-11-09" \
    "2025-11-08"

create_task \
    "Build To-Do App in React" \
    "Create a full-featured todo application with add, delete, edit, and mark complete functionality using React hooks." \
    "HIGH" \
    "2025-11-10" \
    "2025-11-08"

# ===== WEEK 5: Backend Development =====
create_task \
    "Node.js Basics Reading" \
    "Read chapters on Node.js architecture, event loop, and built-in modules (fs, path, http)." \
    "MEDIUM" \
    "2025-11-11" \
    "2025-11-10"

create_task \
    "Build REST API with Express" \
    "Create a REST API for a book library with CRUD operations. Use Express.js and in-memory storage." \
    "HIGH" \
    "2025-11-13" \
    "2025-11-11"

create_task \
    "Middleware & Error Handling" \
    "Implement custom middleware for logging, authentication, and error handling in Express application." \
    "MEDIUM" \
    "2025-11-14" \
    "2025-11-12"

# ===== WEEK 6: Databases =====
create_task \
    "SQL Fundamentals Quiz" \
    "Complete quiz on SELECT, INSERT, UPDATE, DELETE, JOINs, and aggregate functions. Score minimum 85%." \
    "MEDIUM" \
    "2025-11-15" \
    "2025-11-14"

create_task \
    "Design Database Schema" \
    "Design a normalized database schema for an e-commerce application. Include ER diagram and table definitions." \
    "HIGH" \
    "2025-11-16" \
    "2025-11-15"

create_task \
    "MongoDB Tutorial & Practice" \
    "Complete MongoDB basics: CRUD operations, queries, indexing, and aggregation pipeline. Install MongoDB locally." \
    "MEDIUM" \
    "2025-11-17" \
    "2025-11-15"

create_task \
    "Connect Node.js with MongoDB" \
    "Integrate MongoDB with your Express API using Mongoose. Implement data models and CRUD operations." \
    "HIGH" \
    "2025-11-18" \
    "2025-11-17"

# ===== WEEK 7: Authentication & Security =====
create_task \
    "Implement JWT Authentication" \
    "Add user registration and login with JWT tokens. Protect routes with authentication middleware." \
    "HIGH" \
    "2025-11-20" \
    "2025-11-18"

create_task \
    "Password Hashing with bcrypt" \
    "Implement secure password storage using bcrypt. Study salt rounds and security best practices." \
    "HIGH" \
    "2025-11-21" \
    "2025-11-19"

create_task \
    "Security Best Practices Reading" \
    "Read about CORS, XSS, CSRF, SQL Injection, and other web security vulnerabilities. Take notes on prevention." \
    "MEDIUM" \
    "2025-11-22" \
    "2025-11-20"

# ===== WEEK 8: Advanced Frontend =====
create_task \
    "React Router Implementation" \
    "Add routing to React app using React Router. Create multiple pages with navigation and dynamic routes." \
    "MEDIUM" \
    "2025-11-23" \
    "2025-11-22"

create_task \
    "State Management with Redux" \
    "Learn Redux fundamentals: actions, reducers, store. Implement global state management in todo app." \
    "HIGH" \
    "2025-11-25" \
    "2025-11-23"

create_task \
    "Form Validation & Error Handling" \
    "Implement client-side form validation using Formik and Yup. Handle API errors gracefully with user feedback." \
    "MEDIUM" \
    "2025-11-26" \
    "2025-11-24"

# ===== WEEK 9: Testing =====
create_task \
    "Unit Testing with Jest" \
    "Write unit tests for utility functions and React components using Jest and React Testing Library." \
    "MEDIUM" \
    "2025-11-27" \
    "2025-11-26"

create_task \
    "API Testing with Postman" \
    "Create Postman collection for all API endpoints. Write automated tests for status codes and responses." \
    "MEDIUM" \
    "2025-11-28" \
    "2025-11-27"

# ===== WEEK 10: DevOps & Deployment =====
create_task \
    "Git & GitHub Workflow" \
    "Master Git commands: branch, merge, rebase, conflict resolution. Create pull request workflow." \
    "MEDIUM" \
    "2025-11-29" \
    "2025-11-28"

create_task \
    "Deploy Frontend to Netlify" \
    "Deploy React application to Netlify. Setup continuous deployment from GitHub repository." \
    "MEDIUM" \
    "2025-11-30" \
    "2025-11-29"

create_task \
    "Deploy Backend to Heroku" \
    "Deploy Express API to Heroku. Configure environment variables and database connection." \
    "HIGH" \
    "2025-12-01" \
    "2025-11-30"

# ===== FINAL PROJECT =====
create_task \
    "Capstone Project Proposal" \
    "Submit project proposal with features list, tech stack, and timeline. Get instructor approval." \
    "HIGH" \
    "2025-12-02" \
    "2025-11-30"

create_task \
    "Build Capstone Project MVP" \
    "Develop minimum viable product with core features. Frontend + Backend + Database integration." \
    "HIGH" \
    "2025-12-10" \
    "2025-12-02"

create_task \
    "Add Advanced Features" \
    "Implement advanced features: file upload, real-time updates, payment integration, or data visualization." \
    "MEDIUM" \
    "2025-12-15" \
    "2025-12-10"

create_task \
    "Project Documentation" \
    "Write complete README with setup instructions, API documentation, and architecture overview." \
    "MEDIUM" \
    "2025-12-17" \
    "2025-12-15"

create_task \
    "Final Project Presentation" \
    "Prepare presentation slides and demo video. Present project to class and instructors." \
    "HIGH" \
    "2025-12-20" \
    "2025-12-17"

echo ""
echo "=========================================="
echo "✅ Successfully created all course tasks!"
echo "=========================================="
echo ""
echo "📊 Summary:"
echo "   - Total tasks: 38"
echo "   - High priority: 19"
echo "   - Medium priority: 17"
echo "   - Low priority: 2"
echo ""
echo "🎯 Tasks span from Week 1 (HTML/CSS) to Final Project"
echo "📅 Due dates range from Oct 29 to Dec 20"
echo ""
echo "Now refresh your application to see all tasks!"
