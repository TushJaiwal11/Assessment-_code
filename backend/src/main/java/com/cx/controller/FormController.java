package com.cx.controller;

import com.cx.dto.ApiResponse;
import com.cx.dto.FormSubmissionDTO;
import com.cx.service.FormService;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

@RestController
@RequestMapping("/api/forms")
@RequiredArgsConstructor
public class FormController {

    private final FormService formService;

    // STAGE 1 - Basic Info
    @PostMapping(value = "/stage1", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<ApiResponse<FormSubmissionDTO>> stage1(
            @AuthenticationPrincipal UserDetails userDetails,
            @RequestParam(required = false) Long formId,
            @RequestParam @NotBlank String firstName,
            @RequestParam @NotBlank String lastName,
            @RequestParam @NotBlank String email,
            @RequestParam @NotBlank String phone,
            @RequestParam @NotBlank String dateOfBirth) {

        FormSubmissionDTO result = formService.saveStage1(
                userDetails.getUsername(), firstName, lastName, email, phone, dateOfBirth, formId);
        return ResponseEntity.ok(ApiResponse.success("Stage 1 saved", result));
    }

    // STAGE 2 - Address
    @PostMapping(value = "/stage2", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<ApiResponse<FormSubmissionDTO>> stage2(
            @AuthenticationPrincipal UserDetails userDetails,
            @RequestParam Long formId,
            @RequestParam @NotBlank String addressLine1,
            @RequestParam(required = false) String addressLine2,
            @RequestParam @NotBlank String city,
            @RequestParam @NotBlank String state,
            @RequestParam @NotBlank String pinCode,
            @RequestParam @NotBlank String country) {

        FormSubmissionDTO result = formService.saveStage2(
                userDetails.getUsername(), addressLine1, addressLine2, city, state, pinCode, country, formId);
        return ResponseEntity.ok(ApiResponse.success("Stage 2 saved", result));
    }

    // STAGE 3 - Professional
    @PostMapping(value = "/stage3", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<ApiResponse<FormSubmissionDTO>> stage3(
            @AuthenticationPrincipal UserDetails userDetails,
            @RequestParam Long formId,
            @RequestParam @NotBlank String jobTitle,
            @RequestParam @NotBlank String company,
            @RequestParam @NotBlank String experience,
            @RequestParam @NotBlank String skills,
            @RequestParam(required = false) String linkedinUrl) {

        FormSubmissionDTO result = formService.saveStage3(
                userDetails.getUsername(), jobTitle, company, experience, skills, linkedinUrl, formId);
        return ResponseEntity.ok(ApiResponse.success("Stage 3 saved", result));
    }

    // STAGE 4 - Document Upload
    @PostMapping(value = "/stage4", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<ApiResponse<FormSubmissionDTO>> stage4(
            @AuthenticationPrincipal UserDetails userDetails,
            @RequestParam Long formId,
            @RequestParam(required = false) MultipartFile resume,
            @RequestParam(required = false) MultipartFile idProof,
            @RequestParam(required = false) List<MultipartFile> additionalDocs) throws IOException {

        FormSubmissionDTO result = formService.saveStage4(
                userDetails.getUsername(), formId, resume, idProof, additionalDocs);
        return ResponseEntity.ok(ApiResponse.success("Stage 4 saved", result));
    }

    // STAGE 5 - Review & Submit
    @PostMapping(value = "/stage5", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<ApiResponse<FormSubmissionDTO>> stage5(
            @AuthenticationPrincipal UserDetails userDetails,
            @RequestParam Long formId,
            @RequestParam(defaultValue = "false") boolean termsAccepted,
            @RequestParam(required = false) String additionalNotes) {

        if (!termsAccepted) {
            return ResponseEntity.badRequest()
                    .body(ApiResponse.error("You must accept the terms and conditions"));
        }
        FormSubmissionDTO result = formService.saveStage5(
                userDetails.getUsername(), formId, termsAccepted, additionalNotes);
        return ResponseEntity.ok(ApiResponse.success("Form submitted successfully!", result));
    }

    // GET single form
    @GetMapping("/{formId}")
    public ResponseEntity<ApiResponse<FormSubmissionDTO>> getForm(
            @AuthenticationPrincipal UserDetails userDetails,
            @PathVariable Long formId) {
        FormSubmissionDTO result = formService.getForm(userDetails.getUsername(), formId);
        return ResponseEntity.ok(ApiResponse.success("Form fetched", result));
    }

    // LIST with pagination + filtering
    @GetMapping
    public ResponseEntity<ApiResponse<Page<FormSubmissionDTO>>> listForms(
            @AuthenticationPrincipal UserDetails userDetails,
            @RequestParam(defaultValue = "0") @Min(0) int page,
            @RequestParam(defaultValue = "10") @Min(1) int size,
            @RequestParam(required = false) String status,
            @RequestParam(defaultValue = "createdAt") String sortBy,
            @RequestParam(defaultValue = "desc") String sortDir) {

        Page<FormSubmissionDTO> result = formService.listForms(
                userDetails.getUsername(), page, size, status, sortBy, sortDir);
        return ResponseEntity.ok(ApiResponse.success("Forms fetched", result));
    }
}
