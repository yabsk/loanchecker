package com.example.loanchecker.repo;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.loanchecker.entity.LoanStatus;
import java.util.List;

public interface LoanStatusRepository extends JpaRepository<LoanStatus, Long> {
    List<LoanStatus> findByLoanId(Long loanId);
}