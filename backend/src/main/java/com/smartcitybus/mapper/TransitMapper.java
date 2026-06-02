package com.smartcitybus.mapper;

import com.smartcitybus.domain.Route;
import com.smartcitybus.domain.RouteStop;
import com.smartcitybus.domain.Stop;
import com.smartcitybus.dto.RouteDetailDto;
import com.smartcitybus.dto.RouteStopDto;
import com.smartcitybus.dto.RouteSummaryDto;
import com.smartcitybus.dto.StopDto;
import org.springframework.stereotype.Component;

@Component
public class TransitMapper {
    public StopDto toStopDto(Stop stop) {
        return new StopDto(
                stop.getId(),
                stop.getStopName(),
                stop.getNormalizedName(),
                stop.getArea(),
                stop.getLatitude(),
                stop.getLongitude()
        );
    }

    public RouteSummaryDto toRouteSummary(Route route) {
        return new RouteSummaryDto(
                route.getId(),
                route.getRouteNumber(),
                route.getRouteName(),
                route.getSourceStop() == null ? null : route.getSourceStop().getStopName(),
                route.getDestinationStop() == null ? null : route.getDestinationStop().getStopName(),
                route.getRouteStops() == null ? 0 : route.getRouteStops().size(),
                route.getEstimatedDurationMin()
        );
    }

    public RouteDetailDto toRouteDetail(Route route) {
        return new RouteDetailDto(
                route.getId(),
                route.getRouteNumber(),
                route.getRouteName(),
                route.getSourceStop() == null ? null : route.getSourceStop().getStopName(),
                route.getDestinationStop() == null ? null : route.getDestinationStop().getStopName(),
                route.getDirection(),
                route.getRouteType(),
                route.getTotalDistanceKm(),
                route.getEstimatedDurationMin(),
                route.getRouteStops().stream().map(this::toRouteStopDto).toList()
        );
    }

    private RouteStopDto toRouteStopDto(RouteStop routeStop) {
        Stop stop = routeStop.getStop();
        return new RouteStopDto(
                stop.getId(),
                stop.getStopName(),
                stop.getArea(),
                routeStop.getStopOrder(),
                routeStop.getEtaOffsetMin()
        );
    }
}
