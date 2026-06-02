package com.smartcitybus.repository;

import com.smartcitybus.domain.Route;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface RouteRepository extends JpaRepository<Route, Long> {
    long countByCity_NameIgnoreCase(String cityName);

    @EntityGraph(attributePaths = {"sourceStop", "destinationStop", "routeStops", "routeStops.stop"})
    Optional<Route> findDetailedById(Long id);

    @Query("""
        select distinct r from Route r
        left join r.sourceStop ss
        left join r.destinationStop ds
        left join r.routeStops rs
        left join rs.stop s
        where lower(r.city.name) = lower(:city)
          and (
            lower(r.routeNumber) like lower(concat('%', :query, '%')) or
            lower(r.routeName) like lower(concat('%', :query, '%')) or
            lower(ss.stopName) like lower(concat('%', :query, '%')) or
            lower(ds.stopName) like lower(concat('%', :query, '%')) or
            lower(s.stopName) like lower(concat('%', :query, '%')) or
            lower(s.normalizedName) like lower(concat('%', :query, '%'))
          )
        order by r.routeNumber
        """)
    List<Route> search(@Param("city") String city, @Param("query") String query, Pageable pageable);

    Optional<Route> findByCity_NameIgnoreCaseAndRouteNumberIgnoreCase(String cityName, String routeNumber);

    List<Route> findByCity_NameIgnoreCase(String cityName, Pageable pageable);

    @Query("""
        select distinct r from Route r
        join r.routeStops rs
        where lower(r.city.name) = lower(:city)
          and rs.stop.normalizedName in :normalizedStops
        order by r.routeNumber
        """)
    List<Route> findByAnyStops(@Param("city") String city, @Param("normalizedStops") List<String> normalizedStops);
}
