package com.smartcitybus.dto;

import java.time.LocalTime;

public record ScheduleDto(
        Long id,
        Long routeId,
        LocalTime firstBusTime,
        LocalTime lastBusTime,
        Integer frequencyMinutes,
        String serviceDayType
) {
}
