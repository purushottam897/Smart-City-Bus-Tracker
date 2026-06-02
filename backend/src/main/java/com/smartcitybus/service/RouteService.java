package com.smartcitybus.service;

import com.smartcitybus.dto.RouteDetailDto;
import com.smartcitybus.dto.RouteSummaryDto;
import com.smartcitybus.exception.ResourceNotFoundException;
import com.smartcitybus.mapper.TransitMapper;
import com.smartcitybus.repository.RouteRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class RouteService {
    private final RouteRepository routeRepository;
    private final TransitMapper mapper;

    public List<RouteSummaryDto> search(String city, String query, int limit) {
        String normalizedQuery = query == null ? "" : query.trim();
        if (normalizedQuery.isEmpty()) {
            return routeRepository.findByCity_NameIgnoreCase(city, PageRequest.of(0, Math.min(limit, 100)))
                    .stream()
                    .map(mapper::toRouteSummary)
                    .toList();
        }
        return routeRepository.search(city, normalizedQuery, PageRequest.of(0, Math.min(limit, 100)))
                .stream()
                .map(mapper::toRouteSummary)
                .toList();
    }

    public RouteDetailDto getRouteDetails(Long id) {
        return routeRepository.findDetailedById(id)
                .map(mapper::toRouteDetail)
                .orElseThrow(() -> new ResourceNotFoundException("Route not found: " + id));
    }
}
