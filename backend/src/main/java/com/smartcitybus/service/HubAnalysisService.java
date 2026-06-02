package com.smartcitybus.service;

import com.smartcitybus.dto.HubDto;
import com.smartcitybus.repository.RouteStopRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class HubAnalysisService {
    private final RouteStopRepository routeStopRepository;

    public List<HubDto> topHubs(int limit) {
        return routeStopRepository.findHubCounts().stream()
                .limit(Math.min(limit, 50))
                .map(row -> {
                    String stopName = String.valueOf(row[0]);
                    Long count = (Long) row[1];
                    return new HubDto(stopName, count, category(count));
                })
                .toList();
    }

    private String category(Long count) {
        if (count >= 15) return "MAJOR_HUB";
        if (count >= 7) return "TRANSFER_HUB";
        return "LOCAL_HUB";
    }
}
