package com.smartcitybus.dto;

public record RouteStopDto(
        Long stopId,
        String stopName,
        String area,
        Integer stopOrder,
        Integer etaOffsetMin
) {
}
