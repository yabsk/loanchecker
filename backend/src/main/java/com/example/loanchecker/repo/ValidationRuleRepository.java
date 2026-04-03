package com.example.loanchecker.repo;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.loanchecker.entity.ValidationRule;

public interface ValidationRuleRepository extends JpaRepository<ValidationRule, Long> {
}