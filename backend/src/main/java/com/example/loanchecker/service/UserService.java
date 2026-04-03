package com.example.loanchecker.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.example.loanchecker.entity.User;
import com.example.loanchecker.repo.UserRepository;

@Service
public class UserService {

    @Autowired
    private UserRepository repo;

    public User register(User user) {
        return repo.save(user);
    }

    public String login(String email, String password) {
        return repo.findByEmail(email)
                .map(u -> u.getPassword().equals(password) ? "Login Success" : "Wrong Password")
                .orElse("User Not Found");
    }
}