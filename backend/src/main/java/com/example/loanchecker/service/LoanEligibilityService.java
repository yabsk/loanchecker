package com.example.loanchecker.service;

import org.springframework.stereotype.Service;

import com.example.loanchecker.entity.LoanRequest;

@Service
public class LoanEligibilityService {

    public LoanRequest checkEligibility(LoanRequest loan) {

        if (loan.getCreditScore() < 600) {
            loan.setStatus("Rejected");
        }
        else if (loan.getIncome() < 20000) {
            loan.setStatus("Rejected");
        }
        else if (loan.getLoanAmount() > loan.getIncome() * 5) {
            loan.setStatus("High Risk");
        }
        else {
            loan.setStatus("Eligible");
        }

        return loan;
    }
}