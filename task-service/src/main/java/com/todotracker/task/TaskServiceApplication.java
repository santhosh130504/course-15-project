package com.todotracker.task;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.scheduling.annotation.EnableScheduling;
import org.springframework.web.client.RestTemplate;
//Starts the Spring Boot application on port 8081 with scheduling enabled
// This is the main class that starts our Spring Boot application
@SpringBootApplication
@EnableScheduling
public class TaskServiceApplication {

	public static void main(String[] args) {
		SpringApplication.run(TaskServiceApplication.class, args);
		System.out.println("Task Service is running on http://localhost:8081");
	}

	@Bean
	public RestTemplate restTemplate() {
		return new RestTemplate();
	}

}
