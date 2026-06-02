package com.smartcitybus.domain;

import com.smartcitybus.common.BaseEntity;
import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;

@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "stops", uniqueConstraints = @UniqueConstraint(name = "uk_stop_city_normalized", columnNames = {"city_id", "normalized_name"}))
public class Stop extends BaseEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "city_id")
    private City city;

    @Column(nullable = false, length = 180)
    private String stopName;

    @Column(name = "normalized_name", nullable = false, length = 180)
    private String normalizedName;

    private BigDecimal latitude;
    private BigDecimal longitude;
    private String area;

    @Column(nullable = false)
    private boolean active;
}
