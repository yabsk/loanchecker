package com.example.loanchecker.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.loanchecker.entity.AdminAction;
import com.example.loanchecker.entity.LoanRequest;
import com.example.loanchecker.repo.AdminActionRepository;
import com.example.loanchecker.repo.LoanRepository;

import java.util.List;

@Service
public class AdminDashboardService {

    @Autowired
    private LoanRepository loanRepo;

    @Autowired
    private AdminActionRepository adminRepo;

    // Get all loans
    public List<LoanRequest> getAllLoans() {
        return loanRepo.findAll();
    }

    // Approve loan
    public LoanRequest approveLoan(Long loanId, String adminName) {

        LoanRequest loan = loanRepo.findById(loanId).orElse(null);

        if (loan != null) {
            loan.setStatus("Approved");
            loanRepo.save(loan);

            // Save admin action
            AdminAction action = new AdminAction();
            action.setLoanId(loanId);
            action.setAction("Approved");
            action.setAdminName(adminName);

            adminRepo.save(action);
        }

        return loan;
    }

    // Reject loan
    public LoanRequest rejectLoan(Long loanId, String adminName) {

        LoanRequest loan = loanRepo.findById(loanId).orElse(null);

        if (loan != null) {
            loan.setStatus("Rejected");
            loanRepo.save(loan);

            // Save admin action
            AdminAction action = new AdminAction();
            action.setLoanId(loanId);
            action.setAction("Rejected");
            action.setAdminName(adminName);

            adminRepo.save(action);
        }

        return loan;
    }
}