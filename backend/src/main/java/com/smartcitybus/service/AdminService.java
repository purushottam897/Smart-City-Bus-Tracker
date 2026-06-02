package com.smartcitybus.service;

import com.smartcitybus.domain.*;
import com.smartcitybus.dto.*;
import com.smartcitybus.exception.ResourceNotFoundException;
import com.smartcitybus.mapper.TransitMapper;
import com.smartcitybus.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
public class AdminService {
    private final RouteRepository routeRepository;
    private final BusRepository busRepository;
    private final StopRepository stopRepository;
    private final ScheduleRepository scheduleRepository;
    private final FeedbackRepository feedbackRepository;
    private final CityRepository cityRepository;
    private final TransitMapper mapper;

    public List<RouteSummaryDto> listRoutes(String cityName) {
        return routeRepository.search(cityName, "", org.springframework.data.domain.PageRequest.of(0, 200))
                .stream()
                .map(mapper::toRouteSummary)
                .collect(Collectors.toList());
    }

    public RouteSummaryDto createRoute(String cityName, AdminRouteCommandDto command) {
        Route route = new Route();
        route.setCity(findCity(cityName));
        route.setRouteNumber(command.routeNumber());
        route.setRouteName(command.routeName());
        route.setDirection(command.direction());
        route.setRouteType(command.routeType());
        route.setTotalDistanceKm(command.totalDistanceKm());
        route.setEstimatedDurationMin(command.estimatedDurationMin());
        route.setActive(command.active() != null ? command.active() : true);
        if (command.sourceStopId() != null) {
            route.setSourceStop(findStop(command.sourceStopId()));
        }
        if (command.destinationStopId() != null) {
            route.setDestinationStop(findStop(command.destinationStopId()));
        }
        return mapper.toRouteSummary(routeRepository.save(route));
    }

    public RouteSummaryDto updateRoute(Long routeId, AdminRouteCommandDto command) {
        Route route = findRoute(routeId);
        route.setRouteNumber(command.routeNumber());
        route.setRouteName(command.routeName());
        route.setDirection(command.direction());
        route.setRouteType(command.routeType());
        route.setTotalDistanceKm(command.totalDistanceKm());
        route.setEstimatedDurationMin(command.estimatedDurationMin());
        route.setActive(command.active() != null ? command.active() : route.isActive());
        if (command.sourceStopId() != null) {
            route.setSourceStop(findStop(command.sourceStopId()));
        }
        if (command.destinationStopId() != null) {
            route.setDestinationStop(findStop(command.destinationStopId()));
        }
        return mapper.toRouteSummary(routeRepository.save(route));
    }

    public void deleteRoute(Long routeId) {
        routeRepository.delete(findRoute(routeId));
    }

    public List<BusDto> listBuses() {
        return busRepository.findAll().stream().map(this::toBusDto).collect(Collectors.toList());
    }

    public BusDto createBus(AdminBusCommandDto command) {
        Bus bus = new Bus();
        bus.setBusNumber(command.busNumber());
        bus.setRegistrationNumber(command.registrationNumber());
        bus.setCapacity(command.capacity());
        bus.setStatus(command.status());
        bus.setActive(command.active() != null ? command.active() : true);
        if (command.routeId() != null) {
            bus.setRoute(findRoute(command.routeId()));
        }
        return toBusDto(busRepository.save(bus));
    }

    public BusDto updateBus(Long busId, AdminBusCommandDto command) {
        Bus bus = busRepository.findById(busId).orElseThrow(() -> new ResourceNotFoundException("Bus not found: " + busId));
        bus.setBusNumber(command.busNumber());
        bus.setRegistrationNumber(command.registrationNumber());
        bus.setCapacity(command.capacity());
        bus.setStatus(command.status());
        bus.setActive(command.active() != null ? command.active() : bus.isActive());
        if (command.routeId() != null) {
            bus.setRoute(findRoute(command.routeId()));
        }
        return toBusDto(busRepository.save(bus));
    }

    public void deleteBus(Long busId) {
        if (!busRepository.existsById(busId)) {
            throw new ResourceNotFoundException("No bus found with id " + busId);
        }
        busRepository.deleteById(busId);
    }

    public List<StopDto> listStops(String cityName) {
        return stopRepository.search(cityName, "", org.springframework.data.domain.PageRequest.of(0, 200))
                .stream().map(mapper::toStopDto).collect(Collectors.toList());
    }

    public StopDto createStop(String cityName, AdminStopCommandDto command) {
        Stop stop = new Stop();
        stop.setCity(findCity(cityName));
        stop.setStopName(command.stopName());
        stop.setNormalizedName(command.normalizedName());
        stop.setLatitude(command.latitude());
        stop.setLongitude(command.longitude());
        stop.setArea(command.area());
        stop.setActive(command.active() != null ? command.active() : true);
        return mapper.toStopDto(stopRepository.save(stop));
    }

    public StopDto updateStop(Long stopId, AdminStopCommandDto command) {
        Stop stop = stopRepository.findById(stopId).orElseThrow(() -> new ResourceNotFoundException("Stop not found: " + stopId));
        stop.setStopName(command.stopName());
        stop.setNormalizedName(command.normalizedName());
        stop.setLatitude(command.latitude());
        stop.setLongitude(command.longitude());
        stop.setArea(command.area());
        stop.setActive(command.active() != null ? command.active() : stop.isActive());
        return mapper.toStopDto(stopRepository.save(stop));
    }

    public void deleteStop(Long stopId) {
        if (!stopRepository.existsById(stopId)) {
            throw new ResourceNotFoundException("No stop found with id " + stopId);
        }
        stopRepository.deleteById(stopId);
    }

    public ScheduleDto updateSchedule(Long routeId, ScheduleCommandDto command) {
        Route route = findRoute(routeId);
        Schedule schedule = scheduleRepository.findByRoute(route).orElseGet(() -> {
            Schedule newSchedule = new Schedule();
            newSchedule.setRoute(route);
            return newSchedule;
        });
        schedule.setFirstBusTime(command.firstBusTime());
        schedule.setLastBusTime(command.lastBusTime());
        schedule.setFrequencyMinutes(command.frequencyMinutes());
        schedule.setServiceDayType(command.serviceDayType());
        Schedule saved = scheduleRepository.save(schedule);
        return new ScheduleDto(saved.getId(), saved.getRoute().getId(), saved.getFirstBusTime(), saved.getLastBusTime(), saved.getFrequencyMinutes(), saved.getServiceDayType());
    }

    public List<FeedbackDto> listFeedback() {
        return feedbackRepository.findAll().stream().map(this::toFeedbackDto).collect(Collectors.toList());
    }

    public FeedbackDto saveFeedback(FeedbackRequestDto request) {
        Feedback feedback = new Feedback();
        feedback.setName(request.name());
        feedback.setEmail(request.email());
        feedback.setMessage(request.message());
        feedback.setStatus("NEW");
        if (request.routeId() != null) {
            feedback.setRoute(findRoute(request.routeId()));
        }
        return toFeedbackDto(feedbackRepository.save(feedback));
    }

    private BusDto toBusDto(Bus bus) {
        return new BusDto(
                bus.getId(),
                bus.getBusNumber(),
                bus.getRegistrationNumber(),
                bus.getRoute() == null ? null : bus.getRoute().getId(),
                bus.getRoute() == null ? null : bus.getRoute().getRouteNumber(),
                bus.getRoute() == null ? null : bus.getRoute().getRouteName(),
                bus.getCapacity(),
                bus.getStatus(),
                bus.isActive()
        );
    }

    private FeedbackDto toFeedbackDto(Feedback feedback) {
        return new FeedbackDto(
                feedback.getId(),
                feedback.getName(),
                feedback.getEmail(),
                feedback.getMessage(),
                feedback.getStatus(),
                feedback.getRoute() == null ? null : feedback.getRoute().getId(),
                feedback.getRoute() == null ? null : feedback.getRoute().getRouteName()
        );
    }

    private Route findRoute(Long routeId) {
        return routeRepository.findById(routeId).orElseThrow(() -> new ResourceNotFoundException("Route not found: " + routeId));
    }

    private Stop findStop(Long stopId) {
        return stopRepository.findById(stopId).orElseThrow(() -> new ResourceNotFoundException("Stop not found: " + stopId));
    }

    private City findCity(String cityName) {
        return cityRepository.findByNameIgnoreCase(cityName)
                .orElseThrow(() -> new ResourceNotFoundException("City not found: " + cityName));
    }
}
