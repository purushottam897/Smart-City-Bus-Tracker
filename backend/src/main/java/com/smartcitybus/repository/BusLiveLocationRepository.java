package com.smartcitybus.repository;

import com.smartcitybus.domain.BusLiveLocation;
import org.springframework.data.jpa.repository.JpaRepository;

public interface BusLiveLocationRepository extends JpaRepository<BusLiveLocation, Long> {
}
