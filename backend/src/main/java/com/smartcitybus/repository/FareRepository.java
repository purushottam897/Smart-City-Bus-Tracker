package com.smartcitybus.repository;

import com.smartcitybus.domain.Fare;
import org.springframework.data.jpa.repository.JpaRepository;

public interface FareRepository extends JpaRepository<Fare, Long> {
}
