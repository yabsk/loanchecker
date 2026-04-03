package com.example.loanchecker.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.loanchecker.entity.ValidationRule;
import com.example.loanchecker.entity.LoanRequest;
import com.example.loanchecker.repo.ValidationRuleRepository;

import java.util.List;

@Service
public class ValidationEngineService {

    @Autowired
    private ValidationRuleRepository repo;

    public String validateLoan(LoanRequest loan) {

        List<ValidationRule> rules = repo.findAll();

        for (ValidationRule rule : rules) {

            if (rule.getFieldName().equalsIgnoreCase("creditScore")) {
                if (loan.getCreditScore() < rule.getValue()) {
                    return "Rejected: Credit Score too low";
                }
            }

            if (rule.getFieldName().equalsIgnoreCase("income")) {
                if (loan.getIncome() < rule.getValue()) {
                    return "Rejected: Income too low";
                }
            }

            if (rule.getFieldName().equalsIgnoreCase("loanAmount")) {
                if (loan.getLoanAmount() > rule.getValue()) {
                    return "Rejected: Loan amount too high";
                }
            }
        }

        return "Validation Passed";
    }
}