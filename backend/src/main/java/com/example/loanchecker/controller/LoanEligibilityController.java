package com.example.loanchecker.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.example.loanchecker.entity.LoanRequest;
import com.example.loanchecker.service.LoanEligibilityService;

@RestController
@RequestMapping("/api/eligibility")
@CrossOrigin("*")
public class LoanEligibilityController {

    @Autowired
    private LoanEligibilityService service;

    @PostMapping("/check")
    public LoanRequest checkEligibility(@RequestBody LoanRequest loan) {
        return service.checkEligibility(loan);
    }
}