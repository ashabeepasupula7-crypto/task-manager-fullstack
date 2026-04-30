package com.ashabee.taskmanager.service;

import com.ashabee.taskmanager.entity.Task;
import com.ashabee.taskmanager.repository.TaskRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
@Service
public class TaskService {

    private final TaskRepository taskRepository;

    public TaskService(TaskRepository taskRepository) {
        this.taskRepository = taskRepository;
    }
    public Page<Task> getTasks(Pageable pageable){
        return taskRepository.findAll(pageable);
    }
    public Task createTask(Task task) {

        task.setDate(LocalDate.now());

        return taskRepository.save(task);
    }
    public List<Task> getAllTasks() {
        return taskRepository.findAll();
    }
    public Task getTaskById(Long id) {
        return taskRepository.findById(id).orElse(null);
    }
    public Task updateTask(Long id, Task updatedTask) {

        Task task = taskRepository.findById(id).orElse(null);

        if (task != null) {
            task.setTitle(updatedTask.getTitle());
            task.setStatus(updatedTask.getStatus());
            return taskRepository.save(task);
        }

        return null;
    }
    public void deleteTask(Long id) {
        taskRepository.deleteById(id);
    }
    public List<Task> searchTasks(String title){
        return taskRepository.findByTitleContainingIgnoreCase(title);
    }
}