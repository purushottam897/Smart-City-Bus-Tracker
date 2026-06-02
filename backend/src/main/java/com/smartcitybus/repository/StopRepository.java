package com.smartcitybus.repository;

import com.smartcitybus.domain.Stop;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface StopRepository extends JpaRepository<Stop, Long> {
    Optional<Stop> findByCity_NameIgnoreCaseAndNormalizedName(String cityName, String normalizedName);

    @Query("""
        select s from Stop s
        where lower(s.city.name) = lower(:city)
          and (lower(s.stopName) like lower(concat('%', :query, '%'))
               or lower(s.normalizedName) like lower(concat('%', :query, '%')))
        order by s.stopName
        """)
    List<Stop> search(@Param("city") String city, @Param("query") String query, Pageable pageable);

    long countByCity_NameIgnoreCase(String cityName);
}
