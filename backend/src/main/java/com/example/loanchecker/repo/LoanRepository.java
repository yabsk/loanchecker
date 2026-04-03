package com.example.loanchecker.repo;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.loanchecker.entity.LoanRequest;
import java.util.List;

public interface LoanRepository extends JpaRepository<LoanRequest, Long> {
    List<LoanRequest> findByUserId(Long userId);
}