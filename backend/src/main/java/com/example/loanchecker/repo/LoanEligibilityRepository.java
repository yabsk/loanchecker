package com.example.loanchecker.repo;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.loanchecker.entity.LoanEligibility;

public interface LoanEligibilityRepository extends JpaRepository<LoanEligibility, Long> {

}