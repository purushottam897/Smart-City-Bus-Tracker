package com.smartcitybus.service;

import com.smartcitybus.domain.Route;
import com.smartcitybus.dto.RouteRecommendationDto;
import com.smartcitybus.dto.RouteSummaryDto;
import com.smartcitybus.mapper.TransitMapper;
import com.smartcitybus.repository.RouteRepository;
import com.smartcitybus.util.TextNormalizer;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class RecommendationService {
    private final RouteRepository routeRepository;
    private final TransitMapper mapper;

    public RouteRecommendationDto recommend(String city, String from, String to) {
        String fromNormalized = TextNormalizer.normalizeStopName(from);
        String toNormalized = TextNormalizer.normalizeStopName(to);
        List<Route> routes = routeRepository.findByAnyStops(city, List.of(fromNormalized, toNormalized));

        List<RouteSummaryDto> direct = routes.stream()
                .filter(route -> containsStop(route, fromNormalized) && containsStop(route, toNormalized))
                .filter(route -> stopOrder(route, fromNormalized) < stopOrder(route, toNormalized))
                .map(mapper::toRouteSummary)
                .toList();

        List<RouteSummaryDto> suggested = direct.isEmpty()
                ? routes.stream().limit(10).map(mapper::toRouteSummary).toList()
                : List.of();

        String message = direct.isEmpty()
                ? "No direct route found. Suggested routes touch either source or destination; add transfer logic for full navigation."
                : "Direct routes found.";

        return new RouteRecommendationDto(from, to, direct, suggested, message);
    }

    private boolean containsStop(Route route, String normalizedStop) {
        return route.getRouteStops().stream().anyMatch(rs -> rs.getStop().getNormalizedName().equals(normalizedStop));
    }

    private int stopOrder(Route route, String normalizedStop) {
        return route.getRouteStops().stream()
                .filter(rs -> rs.getStop().getNormalizedName().equals(normalizedStop))
                .mapToInt(rs -> rs.getStopOrder())
                .findFirst()
                .orElse(Integer.MAX_VALUE);
    }
}
