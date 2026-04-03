package com.example.loanchecker.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.example.loanchecker.entity.LoanStatus;
import com.example.loanchecker.service.LoanStatusService;

import java.util.List;

@RestController
@RequestMapping("/api/status")
@CrossOrigin("*")
public class LoanStatusController {

    @Autowired
    private LoanStatusService service;

    @PostMapping("/update")
    public LoanStatus updateStatus(@RequestBody LoanStatus status) {
        return service.updateStatus(status);
    }

    @GetMapping("/{loanId}")
    public List<LoanStatus> getStatus(@PathVariable Long loanId) {
        return service.getLoanStatus(loanId);
    }
}