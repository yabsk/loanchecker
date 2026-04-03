package com.example.loanchecker.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.loanchecker.entity.LoanRequest;
import com.example.loanchecker.repo.LoanRepository;

import java.util.List;

@Service
public class LoanService {

    @Autowired
    private LoanRepository loanRepository;

    // Apply Loan
    public LoanRequest applyLoan(LoanRequest loanRequest) {
        loanRequest.setStatus("Pending");
        return loanRepository.save(loanRequest);
    }

    // Get loans by user
    public List<LoanRequest> getLoansByUser(Long userId) {
        return loanRepository.findByUserId(userId);
    }

    // Get all loans
    public List<LoanRequest> getAllLoans() {
        return loanRepository.findAll();
    }

    // Get loan by ID
    public LoanRequest getLoanById(Long loanId) {
        return loanRepository.findById(loanId).orElse(null);
    }
}