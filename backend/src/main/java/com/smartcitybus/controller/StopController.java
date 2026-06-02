package com.smartcitybus.controller;

import com.smartcitybus.dto.StopDto;
import com.smartcitybus.service.StopService;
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
@RequestMapping("/api/v1/stops")
@Tag(name = "Stops", description = "Stop search APIs")
public class StopController {
    private final StopService stopService;

    @GetMapping("/search")
    @Operation(summary = "Search stops by name")
    public List<StopDto> search(
            @RequestParam(defaultValue = "Vijayawada") String city,
            @RequestParam(defaultValue = "") String query,
            @RequestParam(defaultValue = "20") @Min(1) @Max(100) int limit
    ) {
        return stopService.search(city, query, limit);
    }
}
