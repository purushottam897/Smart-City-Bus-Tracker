package com.smartcitybus.controller;

import com.smartcitybus.dto.*;
import com.smartcitybus.service.AdminService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/admin")
@RequiredArgsConstructor
@Tag(name = "Admin", description = "Admin management endpoints")
public class AdminController {
    private final AdminService adminService;

    @GetMapping("/routes")
    @Operation(summary = "List all routes for admin management")
    public ResponseEntity<List<RouteSummaryDto>> routes() {
        return ResponseEntity.ok(adminService.listRoutes("Vijayawada"));
    }

    @PostMapping("/routes")
    @Operation(summary = "Create a new bus route")
    public ResponseEntity<RouteSummaryDto> createRoute(@Valid @RequestBody AdminRouteCommandDto command) {
        return ResponseEntity.ok(adminService.createRoute("Vijayawada", command));
    }

    @PutMapping("/routes/{id}")
    @Operation(summary = "Edit an existing bus route")
    public ResponseEntity<RouteSummaryDto> updateRoute(@PathVariable Long id, @Valid @RequestBody AdminRouteCommandDto command) {
        return ResponseEntity.ok(adminService.updateRoute(id, command));
    }

    @DeleteMapping("/routes/{id}")
    @Operation(summary = "Delete a bus route")
    public ResponseEntity<Void> deleteRoute(@PathVariable Long id) {
        adminService.deleteRoute(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/buses")
    @Operation(summary = "List all buses")
    public ResponseEntity<List<BusDto>> buses() {
        return ResponseEntity.ok(adminService.listBuses());
    }

    @PostMapping("/buses")
    @Operation(summary = "Create a new bus")
    public ResponseEntity<BusDto> createBus(@Valid @RequestBody AdminBusCommandDto command) {
        return ResponseEntity.ok(adminService.createBus(command));
    }

    @PutMapping("/buses/{id}")
    @Operation(summary = "Update an existing bus")
    public ResponseEntity<BusDto> updateBus(@PathVariable Long id, @Valid @RequestBody AdminBusCommandDto command) {
        return ResponseEntity.ok(adminService.updateBus(id, command));
    }

    @DeleteMapping("/buses/{id}")
    @Operation(summary = "Delete a bus")
    public ResponseEntity<Void> deleteBus(@PathVariable Long id) {
        adminService.deleteBus(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/stops")
    @Operation(summary = "List all stops")
    public ResponseEntity<List<StopDto>> stops() {
        return ResponseEntity.ok(adminService.listStops("Vijayawada"));
    }

    @PostMapping("/stops")
    @Operation(summary = "Create a city stop")
    public ResponseEntity<StopDto> createStop(@Valid @RequestBody AdminStopCommandDto command) {
        return ResponseEntity.ok(adminService.createStop("Vijayawada", command));
    }

    @PutMapping("/stops/{id}")
    @Operation(summary = "Update stop information")
    public ResponseEntity<StopDto> updateStop(@PathVariable Long id, @Valid @RequestBody AdminStopCommandDto command) {
        return ResponseEntity.ok(adminService.updateStop(id, command));
    }

    @DeleteMapping("/stops/{id}")
    @Operation(summary = "Delete a stop")
    public ResponseEntity<Void> deleteStop(@PathVariable Long id) {
        adminService.deleteStop(id);
        return ResponseEntity.noContent().build();
    }

    @PutMapping("/schedules/{routeId}")
    @Operation(summary = "Update schedule for a route")
    public ResponseEntity<ScheduleDto> updateSchedule(@PathVariable Long routeId, @Valid @RequestBody ScheduleCommandDto command) {
        return ResponseEntity.ok(adminService.updateSchedule(routeId, command));
    }

    @GetMapping("/feedback")
    @Operation(summary = "List user feedback reports")
    public ResponseEntity<List<FeedbackDto>> feedback() {
        return ResponseEntity.ok(adminService.listFeedback());
    }
}
