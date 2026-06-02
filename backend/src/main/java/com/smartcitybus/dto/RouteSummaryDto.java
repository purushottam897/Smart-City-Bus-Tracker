package com.smartcitybus.dto;

public record RouteSummaryDto(
        Long id,
        String routeNumber,
        String routeName,
        String source,
        String destination,
        Integer stopCount,
        Integer estimatedDurationMin
) {
}
