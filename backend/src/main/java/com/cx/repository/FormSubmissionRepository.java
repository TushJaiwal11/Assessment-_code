package com.cx.repository;

import com.cx.entity.FormSubmission;
import com.cx.entity.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface FormSubmissionRepository extends JpaRepository<FormSubmission, Long> {
    Page<FormSubmission> findByUser(User user, Pageable pageable);
    Page<FormSubmission> findByUserAndStatus(User user, FormSubmission.FormStatus status, Pageable pageable);
    Optional<FormSubmission> findByIdAndUser(Long id, User user);
    Page<FormSubmission> findAll(Pageable pageable);
}
