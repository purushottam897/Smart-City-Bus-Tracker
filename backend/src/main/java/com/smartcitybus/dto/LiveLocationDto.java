package com.smartcitybus.dto;

import java.math.BigDecimal;
import java.time.Instant;

public record LiveLocationDto(
        Long busId,
        String busNumber,
        Long routeId,
        String routeName,
        BigDecimal latitude,
        BigDecimal longitude,
        BigDecimal speedKmph,
        Integer occupancyPercent,
        Instant recordedAt
) {
}
