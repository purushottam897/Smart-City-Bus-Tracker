package com.smartcitybus.controller;

import com.smartcitybus.dto.DashboardStatsDto;
import com.smartcitybus.dto.HubDto;
import com.smartcitybus.service.DashboardService;
import com.smartcitybus.service.HubAnalysisService;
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
@RequestMapping("/api/v1/analytics")
@Tag(name = "Analytics", description = "Dashboard statistics and hub analysis")
public class AnalyticsController {
    private final DashboardService dashboardService;
    private final HubAnalysisService hubAnalysisService;

    @GetMapping("/dashboard")
    @Operation(summary = "Get dashboard statistics")
    public DashboardStatsDto dashboard(@RequestParam(defaultValue = "Vijayawada") String city) {
        return dashboardService.stats(city);
    }

    @GetMapping("/hubs")
    @Operation(summary = "Get top transfer hubs based on route coverage")
    public List<HubDto> hubs(@RequestParam(defaultValue = "20") @Min(1) @Max(50) int limit) {
        return hubAnalysisService.topHubs(limit);
    }
}
