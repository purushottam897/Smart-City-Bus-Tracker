package com.smartcitybus.dto;

import java.util.List;

public record RouteRecommendationDto(
        String from,
        String to,
        List<RouteSummaryDto> directRoutes,
        List<RouteSummaryDto> suggestedRoutes,
        String message
) {
}
