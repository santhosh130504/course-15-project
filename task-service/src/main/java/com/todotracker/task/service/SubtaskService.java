package com.todotracker.task.service;

import com.todotracker.task.model.Subtask;
import com.todotracker.task.repository.SubtaskRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
//Handles subtask creation and completion toggling
@Service
public class SubtaskService {

    @Autowired
    private SubtaskRepository subtaskRepository;

    public Subtask createSubtask(Subtask subtask) {
        return subtaskRepository.save(subtask);
    }

    public List<Subtask> getSubtasksByTaskId(String taskId) {
        return subtaskRepository.findByTaskId(taskId);
    }

    public Subtask getSubtaskById(String id) {
        return subtaskRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Subtask not found with id: " + id));
    }

    public Subtask updateSubtask(String id, Subtask subtaskDetails) {
        Subtask subtask = getSubtaskById(id);
        subtask.setTitle(subtaskDetails.getTitle());
        subtask.setCompleted(subtaskDetails.isCompleted());
        return subtaskRepository.save(subtask);
    }

    public void deleteSubtask(String id) {
        subtaskRepository.deleteById(id);
    }

    public Subtask toggleSubtaskComplete(String id) {
        Subtask subtask = getSubtaskById(id);
        subtask.setCompleted(!subtask.isCompleted());
        return subtaskRepository.save(subtask);
    }

    public long countSubtasks(String taskId) {
        return subtaskRepository.countByTaskId(taskId);
    }

    public long countCompletedSubtasks(String taskId) {
        return subtaskRepository.countByTaskIdAndCompleted(taskId, true);
    }
}
