package com.smartcitybus.dto;

public record BusDto(
        Long id,
        String busNumber,
        String registrationNumber,
        Long routeId,
        String routeNumber,
        String routeName,
        Integer capacity,
        String status,
        Boolean active
) {
}
