package com.example.loanchecker.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import com.example.loanchecker.entity.LoanRequest;
import com.example.loanchecker.service.LoanService;

import java.util.List;

@RestController
@RequestMapping("/api/loans")
@CrossOrigin("*")
public class LoanController {

    @Autowired
    private LoanService service;

    @PostMapping("/apply")
    public LoanRequest apply(@RequestBody LoanRequest loan) {
        return service.applyLoan(loan);
    }

    @GetMapping("/all")
    public List<LoanRequest> all() {
        return service.getAllLoans();
    }

    @GetMapping("/user/{id}")
    public List<LoanRequest> userLoans(@PathVariable Long id) {
        return service.getLoansByUser(id);
    }
}