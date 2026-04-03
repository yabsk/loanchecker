package com.example.loanchecker.entity;

import jakarta.persistence.*;

@Entity
public class ValidationRule {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String fieldName;
    private double value;

    public Long getId() { return id; }

    public String getFieldName() { return fieldName; }
    public void setFieldName(String fieldName) { this.fieldName = fieldName; }

    public double getValue() { return value; }
    public void setValue(double value) { this.value = value; }
}