package com.smartcitybus.controller;

import com.smartcitybus.dto.FeedbackDto;
import com.smartcitybus.dto.FeedbackRequestDto;
import com.smartcitybus.service.AdminService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/feedback")
@RequiredArgsConstructor
@Tag(name = "Feedback", description = "User reports and admin review")
public class FeedbackController {
    private final AdminService adminService;

    @PostMapping
    @Operation(summary = "Submit a bus issue or feedback report")
    @PreAuthorize("hasRole('USER')")
    public ResponseEntity<FeedbackDto> submit(@Valid @RequestBody FeedbackRequestDto request) {
        return ResponseEntity.ok(adminService.saveFeedback(request));
    }

    @GetMapping
    @Operation(summary = "List user feedback reports for admin review")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<java.util.List<FeedbackDto>> list() {
        return ResponseEntity.ok(adminService.listFeedback());
    }
}
