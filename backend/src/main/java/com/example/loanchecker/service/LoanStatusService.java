package com.example.loanchecker.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.loanchecker.entity.LoanStatus;
import com.example.loanchecker.repo.LoanStatusRepository;

import java.util.List;

@Service
public class LoanStatusService {

    @Autowired
    private LoanStatusRepository repo;

    // Update / Add loan status
    public LoanStatus updateStatus(LoanStatus status) {
        return repo.save(status);
    }

    // Get all status history of a loan
    public List<LoanStatus> getLoanStatus(Long loanId) {
        return repo.findByLoanId(loanId);
    }
}