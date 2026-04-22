package com.cx.service;

import com.cx.dto.FormSubmissionDTO;
import com.cx.entity.FormSubmission;
import com.cx.entity.User;
import com.cx.repository.FormSubmissionRepository;
import com.cx.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class FormService {

    private final FormSubmissionRepository formRepository;
    private final UserRepository userRepository;

    @Value("${file.upload-dir}")
    private String uploadDir;

    // STAGE 1 - Basic Info
    public FormSubmissionDTO saveStage1(String username, String firstName, String lastName,
                                        String email, String phone, String dateOfBirth,
                                        Long formId) {
        FormSubmission form = getOrCreateForm(username, formId);
        form.setFirstName(firstName);
        form.setLastName(lastName);
        form.setEmail(email);
        form.setPhone(phone);
        form.setDateOfBirth(dateOfBirth);
        form.setCurrentStage(Math.max(form.getCurrentStage(), 1));
        return FormSubmissionDTO.from(formRepository.save(form));
    }

    // STAGE 2 - Address
    public FormSubmissionDTO saveStage2(String username, String addressLine1, String addressLine2,
                                        String city, String state, String pinCode, String country,
                                        Long formId) {
        FormSubmission form = getExistingForm(username, formId);
        form.setAddressLine1(addressLine1);
        form.setAddressLine2(addressLine2);
        form.setCity(city);
        form.setState(state);
        form.setPinCode(pinCode);
        form.setCountry(country);
        form.setCurrentStage(Math.max(form.getCurrentStage(), 2));
        return FormSubmissionDTO.from(formRepository.save(form));
    }

    // STAGE 3 - Professional Details
    public FormSubmissionDTO saveStage3(String username, String jobTitle, String company,
                                        String experience, String skills, String linkedinUrl,
                                        Long formId) {
        FormSubmission form = getExistingForm(username, formId);
        form.setJobTitle(jobTitle);
        form.setCompany(company);
        form.setExperience(experience);
        form.setSkills(skills);
        form.setLinkedinUrl(linkedinUrl);
        form.setCurrentStage(Math.max(form.getCurrentStage(), 3));
        return FormSubmissionDTO.from(formRepository.save(form));
    }

    // STAGE 4 - Document Upload
    public FormSubmissionDTO saveStage4(String username, Long formId,
                                        MultipartFile resume, MultipartFile idProof,
                                        List<MultipartFile> additionalDocs) throws IOException {
        FormSubmission form = getExistingForm(username, formId);

        if (resume != null && !resume.isEmpty()) {
            form.setResumePath(saveFile(resume, "resume"));
        }
        if (idProof != null && !idProof.isEmpty()) {
            form.setIdProofPath(saveFile(idProof, "id_proof"));
        }
        if (additionalDocs != null && !additionalDocs.isEmpty()) {
            List<String> paths = new ArrayList<>();
            for (MultipartFile doc : additionalDocs) {
                if (!doc.isEmpty()) paths.add(saveFile(doc, "additional"));
            }
            form.setAdditionalDocsPaths(String.join(",", paths));
        }

        form.setCurrentStage(Math.max(form.getCurrentStage(), 4));
        return FormSubmissionDTO.from(formRepository.save(form));
    }

    // STAGE 5 - Review & Submit
    public FormSubmissionDTO saveStage5(String username, Long formId,
                                        boolean termsAccepted, String additionalNotes) {
        FormSubmission form = getExistingForm(username, formId);
        form.setTermsAccepted(termsAccepted);
        form.setAdditionalNotes(additionalNotes);
        form.setCurrentStage(5);
        form.setStatus(FormSubmission.FormStatus.COMPLETED);
        return FormSubmissionDTO.from(formRepository.save(form));
    }

    // Get single form
    public FormSubmissionDTO getForm(String username, Long formId) {
        User user = getUser(username);
        FormSubmission form = formRepository.findByIdAndUser(formId, user)
                .orElseThrow(() -> new RuntimeException("Form not found"));
        return FormSubmissionDTO.from(form);
    }

    // LIST with pagination
    public Page<FormSubmissionDTO> listForms(String username, int page, int size,
                                              String status, String sortBy, String sortDir) {
        User user = getUser(username);
        Sort sort = sortDir.equalsIgnoreCase("desc")
                ? Sort.by(sortBy).descending()
                : Sort.by(sortBy).ascending();
        Pageable pageable = PageRequest.of(page, size, sort);

        Page<FormSubmission> forms;
        if (status != null && !status.isEmpty()) {
            FormSubmission.FormStatus fs = FormSubmission.FormStatus.valueOf(status.toUpperCase());
            forms = formRepository.findByUserAndStatus(user, fs, pageable);
        } else {
            forms = formRepository.findByUser(user, pageable);
        }

        return forms.map(FormSubmissionDTO::from);
    }

    private FormSubmission getOrCreateForm(String username, Long formId) {
        User user = getUser(username);
        if (formId != null) {
            return formRepository.findByIdAndUser(formId, user)
                    .orElseGet(() -> createNewForm(user));
        }
        return createNewForm(user);
    }

    private FormSubmission getExistingForm(String username, Long formId) {
        User user = getUser(username);
        return formRepository.findByIdAndUser(formId, user)
                .orElseThrow(() -> new RuntimeException("Form not found. Please complete Stage 1 first."));
    }

    private FormSubmission createNewForm(User user) {
        FormSubmission form = FormSubmission.builder()
                .user(user)
                .currentStage(0)
                .status(FormSubmission.FormStatus.IN_PROGRESS)
                .build();
        return formRepository.save(form);
    }

    private User getUser(String username) {
        return userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    private String saveFile(MultipartFile file, String prefix) throws IOException {
        Path uploadPath = Paths.get(uploadDir);
        if (!Files.exists(uploadPath)) {
            Files.createDirectories(uploadPath);
        }
        String filename = prefix + "_" + UUID.randomUUID() + "_" + file.getOriginalFilename();
        Path filePath = uploadPath.resolve(filename);
        Files.copy(file.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);
        return filePath.toString();
    }
}
