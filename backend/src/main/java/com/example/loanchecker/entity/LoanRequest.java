package com.example.loanchecker.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "loan_requests")
public class LoanRequest {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long loanId;

    private Long userId;
    private double income;
    private double loanAmount;
    private String employmentStatus;
    private int creditScore;
    private String status; // Pending / Approved / Rejected

    public LoanRequest() {}

    public LoanRequest(Long userId, double income, double loanAmount,
                       String employmentStatus, int creditScore, String status) {
        this.userId = userId;
        this.income = income;
        this.loanAmount = loanAmount;
        this.employmentStatus = employmentStatus;
        this.creditScore = creditScore;
        this.status = status;
    }

    // Getters and Setters
    public Long getLoanId() { return loanId; }

    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }

    public double getIncome() { return income; }
    public void setIncome(double income) { this.income = income; }

    public double getLoanAmount() { return loanAmount; }
    public void setLoanAmount(double loanAmount) { this.loanAmount = loanAmount; }

    public String getEmploymentStatus() { return employmentStatus; }
    public void setEmploymentStatus(String employmentStatus) { this.employmentStatus = employmentStatus; }

    public int getCreditScore() { return creditScore; }
    public void setCreditScore(int creditScore) { this.creditScore = creditScore; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
}
