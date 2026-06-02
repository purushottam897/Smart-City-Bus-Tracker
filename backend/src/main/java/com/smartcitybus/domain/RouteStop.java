package com.smartcitybus.domain;

import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;

@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "route_stops", uniqueConstraints = @UniqueConstraint(name = "uk_route_stop_order", columnNames = {"route_id", "stop_order"}))
public class RouteStop {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "route_id")
    private Route route;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "stop_id")
    private Stop stop;

    @Column(name = "stop_order", nullable = false)
    private Integer stopOrder;

    private BigDecimal distanceFromStartKm;
    private Integer etaOffsetMin;
}
