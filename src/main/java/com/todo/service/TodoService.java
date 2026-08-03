package com.todo.service;

import com.todo.model.Todo;
import com.todo.repository.TodoRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TodoService {

    private final TodoRepository repository;

    public TodoService(TodoRepository repository){
        this.repository=repository;
    }

    public List<Todo> getAllTodos(){
        return repository.findAll();
    }

    public Todo saveTodo(Todo todo){
        return repository.save(todo);
    }

    // Delete a todo
    public void deleteTodo(String id) {
        repository.deleteById(id);
    }

    // Update a todo
    public Todo updateTodo(Todo todo) {
        return repository.save(todo);
    }
}

