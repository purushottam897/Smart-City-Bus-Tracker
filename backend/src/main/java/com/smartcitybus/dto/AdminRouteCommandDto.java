package com.smartcitybus.dto;

import java.math.BigDecimal;

public record AdminRouteCommandDto(
        String routeNumber,
        String routeName,
        Long sourceStopId,
        Long destinationStopId,
        String direction,
        String routeType,
        BigDecimal totalDistanceKm,
        Integer estimatedDurationMin,
        Boolean active
) {
}
