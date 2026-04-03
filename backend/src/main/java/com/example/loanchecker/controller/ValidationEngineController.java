package com.example.loanchecker.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.example.loanchecker.entity.LoanRequest;
import com.example.loanchecker.service.ValidationEngineService;

@RestController
@RequestMapping("/api/validation")
@CrossOrigin("*")
public class ValidationEngineController {

    @Autowired
    private ValidationEngineService service;

    @PostMapping("/check")
    public String validateLoan(@RequestBody LoanRequest loan) {
        return service.validateLoan(loan);
    }
}