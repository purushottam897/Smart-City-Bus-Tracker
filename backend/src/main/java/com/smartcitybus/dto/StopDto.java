package com.smartcitybus.dto;

import java.math.BigDecimal;

public record StopDto(
        Long id,
        String stopName,
        String normalizedName,
        String area,
        BigDecimal latitude,
        BigDecimal longitude
) {
}
