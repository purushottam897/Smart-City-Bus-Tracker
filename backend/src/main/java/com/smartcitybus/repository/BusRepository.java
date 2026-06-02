package com.smartcitybus.repository;

import com.smartcitybus.domain.Bus;
import org.springframework.data.jpa.repository.JpaRepository;

public interface BusRepository extends JpaRepository<Bus, Long> {
    long countByActiveTrue();
}
