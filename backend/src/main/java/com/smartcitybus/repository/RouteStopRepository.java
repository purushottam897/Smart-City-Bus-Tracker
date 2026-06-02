package com.smartcitybus.repository;

import com.smartcitybus.domain.RouteStop;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface RouteStopRepository extends JpaRepository<RouteStop, Long> {
    @Query("""
        select rs.stop.stopName, count(distinct rs.route.id)
        from RouteStop rs
        group by rs.stop.id, rs.stop.stopName
        order by count(distinct rs.route.id) desc
        """)
    List<Object[]> findHubCounts();
}
