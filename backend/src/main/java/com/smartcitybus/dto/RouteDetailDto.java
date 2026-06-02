package com.smartcitybus.dto;

import java.math.BigDecimal;
import java.util.List;

public record RouteDetailDto(
        Long id,
        String routeNumber,
        String routeName,
        String source,
        String destination,
        String direction,
        String routeType,
        BigDecimal totalDistanceKm,
        Integer estimatedDurationMin,
        List<RouteStopDto> stops
) {
}
