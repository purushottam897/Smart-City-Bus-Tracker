package com.smartcitybus.dto;

public record AdminBusCommandDto(
        String busNumber,
        String registrationNumber,
        Long routeId,
        Integer capacity,
        String status,
        Boolean active
) {
}
