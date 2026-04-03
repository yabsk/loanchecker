package com.example.loanchecker.repo;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.loanchecker.entity.User;
import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByEmail(String email);
}