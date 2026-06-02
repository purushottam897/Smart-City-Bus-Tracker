package com.smartcitybus.repository;

import com.smartcitybus.domain.Route;
import com.smartcitybus.domain.Schedule;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface ScheduleRepository extends JpaRepository<Schedule, Long> {
    Optional<Schedule> findByRoute(Route route);
}
