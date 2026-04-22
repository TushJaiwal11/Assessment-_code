package com.cx.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Entity
@Table(name = "form_submissions")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class FormSubmission {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id")
    private User user;

    // Stage 1 - Basic Info
    private String firstName;
    private String lastName;
    private String email;
    private String phone;
    private String dateOfBirth;

    // Stage 2 - Address
    private String addressLine1;
    private String addressLine2;
    private String city;
    private String state;
    private String pinCode;
    private String country;

    // Stage 3 - Professional
    private String jobTitle;
    private String company;
    private String experience;
    private String skills;
    private String linkedinUrl;

    // Stage 4 - Documents (file paths stored as JSON string)
    @Column(length = 2000)
    private String resumePath;

    @Column(length = 2000)
    private String idProofPath;

    @Column(length = 2000)
    private String additionalDocsPaths;

    // Stage 5 - Review & Submit
    private boolean termsAccepted;
    private String additionalNotes;

    // Meta
    @Column(nullable = false)
    private int currentStage;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private FormStatus status;

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }

    public enum FormStatus {
        IN_PROGRESS, COMPLETED
    }
}
