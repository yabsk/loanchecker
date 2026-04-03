package com.example.loanchecker.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.example.loanchecker.entity.LoanRequest;
import com.example.loanchecker.service.AdminDashboardService;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin("*")
public class AdminDashboardController {

    @Autowired
    private AdminDashboardService service;

    // Get all loans
    @GetMapping("/loans")
    public List<LoanRequest> getAllLoans() {
        return service.getAllLoans();
    }

    // Approve loan
    @PutMapping("/approve/{loanId}")
    public LoanRequest approveLoan(@PathVariable Long loanId,
                                   @RequestParam String adminName) {
        return service.approveLoan(loanId, adminName);
    }

    // Reject loan
    @PutMapping("/reject/{loanId}")
    public LoanRequest rejectLoan(@PathVariable Long loanId,
                                  @RequestParam String adminName) {
        return service.rejectLoan(loanId, adminName);
    }
}