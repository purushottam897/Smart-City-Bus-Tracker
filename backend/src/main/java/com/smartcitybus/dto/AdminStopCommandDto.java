package com.smartcitybus.dto;

import java.math.BigDecimal;

public record AdminStopCommandDto(
        String stopName,
        String normalizedName,
        BigDecimal latitude,
        BigDecimal longitude,
        String area,
        Boolean active
) {
}
