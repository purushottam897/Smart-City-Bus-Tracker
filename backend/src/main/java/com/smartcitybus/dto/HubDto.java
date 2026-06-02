package com.smartcitybus.dto;

public record HubDto(
        String stopName,
        Long routeCount,
        String hubCategory
) {
}
