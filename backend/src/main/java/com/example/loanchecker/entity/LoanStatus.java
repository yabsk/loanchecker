package com.example.loanchecker.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
public class LoanStatus {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long loanId;
    private String status;
    private LocalDateTime updatedTime = LocalDateTime.now();

    public Long getId() { return id; }

    public Long getLoanId() { return loanId; }
    public void setLoanId(Long loanId) { this.loanId = loanId; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public LocalDateTime getUpdatedTime() { return updatedTime; }
}