package com.example.loanchecker.repo;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.loanchecker.entity.AdminAction;

import java.util.List;

public interface AdminActionRepository extends JpaRepository<AdminAction, Long> {

    // Get all actions for a specific loan
    List<AdminAction> findByLoanId(Long loanId);
}