package com.todotracker.task.exception;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ControllerAdvice;
import org.springframework.web.bind.annotation.ExceptionHandler;

import java.util.HashMap;
import java.util.Map;
//Catches all errors and returns user-friendly messages
@ControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(RuntimeException.class)
    public ResponseEntity<Map<String, String>> handleRuntimeException(RuntimeException ex) {
        Map<String, String> error = new HashMap<>();
        error.put("message", ex.getMessage());

        // If it's a task limit error, return 400 Bad Request
        if (ex.getMessage() != null &&
            (ex.getMessage().contains("Exceeded task limit") ||
             ex.getMessage().contains("Task limit reached"))) {
            return new ResponseEntity<>(error, HttpStatus.BAD_REQUEST);
        }

        // For other runtime exceptions, return 500 Internal Server Error
        return new ResponseEntity<>(error, HttpStatus.INTERNAL_SERVER_ERROR);
    }
}
