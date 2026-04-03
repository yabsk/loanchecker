package com.example.loanchecker.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
public class AdminAction {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long loanId;
    private String action;
    private String adminName;
    private LocalDateTime time = LocalDateTime.now();

    public Long getId() { return id; }

    public Long getLoanId() { return loanId; }
    public void setLoanId(Long loanId) { this.loanId = loanId; }

    public String getAction() { return action; }
    public void setAction(String action) { this.action = action; }

    public String getAdminName() { return adminName; }
    public void setAdminName(String adminName) { this.adminName = adminName; }

    public LocalDateTime getTime() { return time; }
}