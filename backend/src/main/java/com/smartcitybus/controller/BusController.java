package com.smartcitybus.controller;

import com.smartcitybus.dto.BusDto;
import com.smartcitybus.repository.BusRepository;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/v1")
@RequiredArgsConstructor
@Tag(name = "Buses", description = "Bus fleet endpoints")
public class BusController {
    private final BusRepository busRepository;

    @GetMapping("/buses")
    @Operation(summary = "Get current bus fleet")
    @Transactional(readOnly = true)
    public List<BusDto> getBuses() {
        return busRepository.findAll().stream()
                .map(bus -> new BusDto(
                        bus.getId(),
                        bus.getBusNumber(),
                        bus.getRegistrationNumber(),
                        bus.getRoute() == null ? null : bus.getRoute().getId(),
                        bus.getRoute() == null ? null : bus.getRoute().getRouteNumber(),
                        bus.getRoute() == null ? null : bus.getRoute().getRouteName(),
                        bus.getCapacity(),
                        bus.getStatus(),
                        bus.isActive()
                ))
                .collect(Collectors.toList());
    }
}
