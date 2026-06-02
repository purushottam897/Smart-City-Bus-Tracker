package com.smartcitybus.controller;

import com.smartcitybus.domain.BusLiveLocation;
import com.smartcitybus.dto.LiveLocationDto;
import com.smartcitybus.repository.BusLiveLocationRepository;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.util.Comparator;
import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/v1/tracking")
@RequiredArgsConstructor
@Tag(name = "Tracking", description = "Live bus tracking endpoints")
public class TrackingController {
    private final BusLiveLocationRepository liveLocationRepository;

    @GetMapping("/live")
    @Operation(summary = "Get latest live bus locations")
    @Transactional(readOnly = true)
    public List<LiveLocationDto> getLiveLocations() {
        return liveLocationRepository.findAll().stream()
                .sorted(Comparator.comparing(BusLiveLocation::getRecordedAt).reversed())
                .limit(60)
                .map(location -> new LiveLocationDto(
                        location.getBus().getId(),
                        location.getBus().getBusNumber(),
                        location.getBus().getRoute() == null ? null : location.getBus().getRoute().getId(),
                        location.getBus().getRoute() == null ? null : location.getBus().getRoute().getRouteName(),
                        location.getLatitude(),
                        location.getLongitude(),
                        location.getSpeedKmph(),
                        location.getOccupancyPercent(),
                        location.getRecordedAt()
                ))
                .collect(Collectors.toList());
    }
}
