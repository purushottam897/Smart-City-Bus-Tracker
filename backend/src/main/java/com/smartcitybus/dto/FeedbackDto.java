package com.smartcitybus.dto;

public record FeedbackDto(
        Long id,
        String name,
        String email,
        String message,
        String status,
        Long routeId,
        String routeName
) {
}
