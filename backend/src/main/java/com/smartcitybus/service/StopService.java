package com.smartcitybus.service;

import com.smartcitybus.dto.StopDto;
import com.smartcitybus.mapper.TransitMapper;
import com.smartcitybus.repository.StopRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class StopService {
    private final StopRepository stopRepository;
    private final TransitMapper mapper;

    public List<StopDto> search(String city, String query, int limit) {
        return stopRepository.search(city, query == null ? "" : query, PageRequest.of(0, Math.min(limit, 100)))
                .stream()
                .map(mapper::toStopDto)
                .toList();
    }
}
