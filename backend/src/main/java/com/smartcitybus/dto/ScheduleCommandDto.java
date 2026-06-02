package com.smartcitybus.dto;

import java.time.LocalTime;

public record ScheduleCommandDto(
        LocalTime firstBusTime,
        LocalTime lastBusTime,
        Integer frequencyMinutes,
        String serviceDayType
) {
}
