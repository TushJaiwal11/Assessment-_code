package com.cx.dto;

import com.cx.entity.FormSubmission;
import lombok.Data;

import java.time.LocalDateTime;

@Data
public class FormSubmissionDTO {
    private Long id;
    private String firstName;
    private String lastName;
    private String email;
    private String phone;
    private String dateOfBirth;
    private String addressLine1;
    private String addressLine2;
    private String city;
    private String state;
    private String pinCode;
    private String country;
    private String jobTitle;
    private String company;
    private String experience;
    private String skills;
    private String linkedinUrl;
    private boolean termsAccepted;
    private String additionalNotes;
    private int currentStage;
    private FormSubmission.FormStatus status;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    public static FormSubmissionDTO from(FormSubmission f) {
        FormSubmissionDTO dto = new FormSubmissionDTO();
        dto.setId(f.getId());
        dto.setFirstName(f.getFirstName());
        dto.setLastName(f.getLastName());
        dto.setEmail(f.getEmail());
        dto.setPhone(f.getPhone());
        dto.setDateOfBirth(f.getDateOfBirth());
        dto.setAddressLine1(f.getAddressLine1());
        dto.setAddressLine2(f.getAddressLine2());
        dto.setCity(f.getCity());
        dto.setState(f.getState());
        dto.setPinCode(f.getPinCode());
        dto.setCountry(f.getCountry());
        dto.setJobTitle(f.getJobTitle());
        dto.setCompany(f.getCompany());
        dto.setExperience(f.getExperience());
        dto.setSkills(f.getSkills());
        dto.setLinkedinUrl(f.getLinkedinUrl());
        dto.setTermsAccepted(f.isTermsAccepted());
        dto.setAdditionalNotes(f.getAdditionalNotes());
        dto.setCurrentStage(f.getCurrentStage());
        dto.setStatus(f.getStatus());
        dto.setCreatedAt(f.getCreatedAt());
        dto.setUpdatedAt(f.getUpdatedAt());
        return dto;
    }
}
