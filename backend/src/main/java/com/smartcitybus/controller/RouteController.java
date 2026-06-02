package com.smartcitybus.controller;

import com.smartcitybus.dto.RouteDetailDto;
import com.smartcitybus.dto.RouteRecommendationDto;
import com.smartcitybus.dto.RouteSummaryDto;
import com.smartcitybus.service.RecommendationService;
import com.smartcitybus.service.RouteService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import lombok.RequiredArgsConstructor;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@Validated
@RestController
@RequiredArgsConstructor
@RequestMapping({"/api/v1/routes", "/api/routes"})
@Tag(name = "Routes", description = "Route search, details, and recommendations")
public class RouteController {
    private final RouteService routeService;
    private final RecommendationService recommendationService;

    @GetMapping
    @Operation(summary = "List routes by city")
    public List<RouteSummaryDto> list(
            @RequestParam(defaultValue = "Vijayawada") String city,
            @RequestParam(defaultValue = "100") @Min(1) @Max(200) int limit
    ) {
        return routeService.search(city, "", limit);
    }

    @GetMapping("/search")
    @Operation(summary = "Search routes by route number, source, destination, route name or route stop")
    public List<RouteSummaryDto> search(
            @RequestParam(defaultValue = "Vijayawada") String city,
            @RequestParam(name = "query", defaultValue = "") String query,
            @RequestParam(name = "q", required = false) String q,
            @RequestParam(defaultValue = "20") @Min(1) @Max(100) int limit
    ) {
        return routeService.search(city, q != null ? q : query, limit);
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get route details with ordered stops")
    public RouteDetailDto details(@PathVariable Long id) {
        return routeService.getRouteDetails(id);
    }

    @GetMapping("/recommend")
    @Operation(summary = "Recommend direct or suggested routes between two stops")
    public RouteRecommendationDto recommend(
            @RequestParam(defaultValue = "Vijayawada") String city,
            @RequestParam String from,
            @RequestParam String to
    ) {
        return recommendationService.recommend(city, from, to);
    }
}
