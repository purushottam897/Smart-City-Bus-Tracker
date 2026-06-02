package com.smartcitybus.dto;

public record DashboardStatsDto(
        String city,
        long routes,
        long stops,
        long activeBuses,
        long hubs,
        String dataReadiness
) {
}
