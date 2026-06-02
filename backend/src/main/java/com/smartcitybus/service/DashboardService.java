package com.smartcitybus.service;

import com.smartcitybus.dto.DashboardStatsDto;
import com.smartcitybus.repository.BusRepository;
import com.smartcitybus.repository.RouteRepository;
import com.smartcitybus.repository.RouteStopRepository;
import com.smartcitybus.repository.StopRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class DashboardService {
    private final RouteRepository routeRepository;
    private final StopRepository stopRepository;
    private final BusRepository busRepository;
    private final RouteStopRepository routeStopRepository;

    public DashboardStatsDto stats(String city) {
        long routes = routeRepository.countByCity_NameIgnoreCase(city);
        long stops = stopRepository.countByCity_NameIgnoreCase(city);
        long buses = busRepository.countByActiveTrue();
        long hubs = routeStopRepository.findHubCounts().stream().filter(row -> ((Long) row[1]) >= 7).count();
        String readiness = stops > 0 && routes > 0 ? "ROUTE_DATA_READY_NEEDS_GPS_AND_TIMETABLES" : "NO_ROUTE_DATA";
        return new DashboardStatsDto(city, routes, stops, buses, hubs, readiness);
    }
}
