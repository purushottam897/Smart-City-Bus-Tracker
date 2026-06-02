package com.smartcitybus.dto;

public record FeedbackRequestDto(
        String name,
        String email,
        Long routeId,
        String message
) {
}
