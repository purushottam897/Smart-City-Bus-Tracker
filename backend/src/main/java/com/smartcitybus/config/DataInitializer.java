package com.smartcitybus.config;

import com.smartcitybus.domain.*;
import com.smartcitybus.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalTime;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Configuration
@RequiredArgsConstructor
public class DataInitializer {
    private final UserRepository userRepository;
    private final CityRepository cityRepository;
    private final StopRepository stopRepository;
    private final RouteRepository routeRepository;
    private final BusRepository busRepository;
    private final BusLiveLocationRepository liveLocationRepository;
    private final ScheduleRepository scheduleRepository;
    private final PasswordEncoder passwordEncoder;

    @Bean
    public CommandLineRunner initData() {
        return args -> {
            City vijayawada = cityRepository.findByNameIgnoreCase("Vijayawada").orElseGet(() -> cityRepository.save(
                    City.builder()
                            .name("Vijayawada")
                            .state("Andhra Pradesh")
                            .country("India")
                            .centerLat(new BigDecimal("16.5062"))
                            .centerLng(new BigDecimal("80.6480"))
                            .build()
            ));

            if (!userRepository.existsByEmailIgnoreCase("admin@smartcitybus.com")) {
                userRepository.save(User.builder()
                        .name("Admin Operator")
                        .email("admin@smartcitybus.com")
                        .password(passwordEncoder.encode("Admin@123"))
                        .role(UserRole.ADMIN)
                        .active(true)
                        .build());
            }

            if (!userRepository.existsByEmailIgnoreCase("user@smartcitybus.com")) {
                userRepository.save(User.builder()
                        .name("Regular Rider")
                        .email("user@smartcitybus.com")
                        .password(passwordEncoder.encode("User@123"))
                        .role(UserRole.USER)
                        .active(true)
                        .build());
            }

            Map<String, Stop> stops = createOrGetStops(vijayawada);

            List<SeedRoute> sampleRoutes = List.of(
                    new SeedRoute("101", "City Center Loop", "City Center", "Bus Station", "Circular", "Urban", "16.2", 40, List.of("City Center", "Auto Nagar", "Palace Road", "Benz Circle", "Bus Station")),
                    new SeedRoute("102", "Governorpet Express", "Governorpet", "Bus Station", "Outbound", "Express", "12.8", 28, List.of("Governorpet", "RTC Complex", "Benz Circle", "Bus Station")),
                    new SeedRoute("103", "Railway Shuttle", "Railway Station", "Bus Station", "Inbound", "Local", "8.5", 20, List.of("Railway Station", "RTC Complex", "Pandit Nehru Bus Station", "Bus Station")),
                    new SeedRoute("104", "Downtown Connector", "City Center", "Railway Station", "East-West", "Urban", "10.3", 24, List.of("City Center", "Governorpet", "RTC Complex", "Railway Station")),
                    new SeedRoute("105", "Auto Nagar Line", "Auto Nagar", "Poranki", "Linear", "Local", "14.7", 32, List.of("Auto Nagar", "Benz Circle", "RTC Complex", "Poranki")),
                    new SeedRoute("106", "PNBS Connector", "Pandit Nehru Bus Station", "RTC Complex", "Direct", "Local", "6.5", 15, List.of("Pandit Nehru Bus Station", "Governorpet", "Benz Circle", "RTC Complex")),
                    new SeedRoute("107", "Kanuru Rapid", "Kanuru", "Bus Station", "Radial", "Express", "18.0", 38, List.of("Kanuru", "Benz Circle", "RTC Complex", "Bus Station")),
                    new SeedRoute("108", "Gannavaram Flyer", "Gannavaram", "RTC Complex", "Regional", "Express", "24.3", 48, List.of("Gannavaram", "Ibrahimpatnam", "Satyanarayana Puram", "RTC Complex")),
                    new SeedRoute("109", "Patamata Link", "Patamata", "Bus Station", "East-West", "Urban", "11.7", 26, List.of("Patamata", "City Center", "RTC Complex", "Bus Station")),
                    new SeedRoute("110", "Gunadala Local", "Gunadala", "Railway Station", "Circulator", "Local", "7.9", 18, List.of("Gunadala", "Benz Circle", "RTC Complex", "Railway Station")),
                    new SeedRoute("111", "Suryaraopet Sprint", "Suryaraopet", "Railway Station", "East-West", "Express", "13.4", 29, List.of("Suryaraopet", "RTC Complex", "Governorpet", "Railway Station")),
                    new SeedRoute("112", "Ambedkar Nagar Express", "Ambedkar Nagar", "Bus Station", "Local", "Express", "15.8", 34, List.of("Ambedkar Nagar", "Benz Circle", "RTC Complex", "Bus Station")),
                    new SeedRoute("113", "Towlichowki Flyer", "Towlichowki", "Bus Station", "Connector", "Express", "17.5", 36, List.of("Towlichowki", "RTC Complex", "Pandit Nehru Bus Station", "Bus Station")),
                    new SeedRoute("114", "Moghal Rajapuram Route", "Moghal Rajapuram", "Bus Station", "Direct", "Local", "9.2", 20, List.of("Moghal Rajapuram", "Governorpet", "RTC Complex", "Bus Station")),
                    new SeedRoute("115", "Poranki Connector", "Poranki", "Bus Station", "Suburban", "Local", "21.1", 44, List.of("Poranki", "Gannavaram", "City Center", "Bus Station")),
                    new SeedRoute("116", "Ibrahimpatnam Link", "Ibrahimpatnam", "Benz Circle", "Regional", "Local", "19.7", 42, List.of("Ibrahimpatnam", "Tadigadapa", "Kanuru", "Benz Circle")),
                    new SeedRoute("117", "Tadigadapa Shuttle", "Tadigadapa", "Railway Station", "Regional", "Local", "22.5", 50, List.of("Tadigadapa", "City Center", "RTC Complex", "Railway Station")),
                    new SeedRoute("118", "Satyanarayana Puram Route", "Satyanarayana Puram", "Bus Station", "Linked", "Local", "18.8", 40, List.of("Satyanarayana Puram", "Gannavaram", "Bus Station", "City Center")),
                    new SeedRoute("119", "Patamatalanka Run", "Patamatalanka", "RTC Complex", "Loop", "Urban", "14.2", 30, List.of("Patamatalanka", "Auto Nagar", "Benz Circle", "RTC Complex")),
                    new SeedRoute("120", "Benz Circle Loop", "Benz Circle", "Railway Station", "Circular", "Urban", "10.9", 24, List.of("Benz Circle", "RTC Complex", "Governorpet", "Railway Station"))
            );

            for (SeedRoute sampleRoute : sampleRoutes) {
                if (routeRepository.findByCity_NameIgnoreCaseAndRouteNumberIgnoreCase("Vijayawada", sampleRoute.routeNumber()).isEmpty()) {
                    createRoute(vijayawada, sampleRoute, stops);
                }
            }

            if (busRepository.count() == 0) {
                Bus bus1 = busRepository.save(Bus.builder()
                        .busNumber("VJ-101-A")
                        .registrationNumber("AP16AB1234")
                        .route(routeRepository.findAll().get(0))
                        .capacity(50)
                        .status("On Route")
                        .active(true)
                        .build());

                Bus bus2 = busRepository.save(Bus.builder()
                        .busNumber("VJ-101-B")
                        .registrationNumber("AP16AB5678")
                        .route(routeRepository.findAll().get(0))
                        .capacity(50)
                        .status("On Route")
                        .active(true)
                        .build());

                if (liveLocationRepository.count() == 0) {
                    liveLocationRepository.save(BusLiveLocation.builder()
                            .bus(bus1)
                            .latitude(new BigDecimal("16.5200"))
                            .longitude(new BigDecimal("80.6270"))
                            .speedKmph(new BigDecimal("34"))
                            .occupancyPercent(72)
                            .recordedAt(Instant.now())
                            .build());

                    liveLocationRepository.save(BusLiveLocation.builder()
                            .bus(bus2)
                            .latitude(new BigDecimal("16.5150"))
                            .longitude(new BigDecimal("80.6305"))
                            .speedKmph(new BigDecimal("29"))
                            .occupancyPercent(65)
                            .recordedAt(Instant.now().minusSeconds(90))
                            .build());
                }
            }

            if (scheduleRepository.count() == 0) {
                Route firstRoute = routeRepository.findAll().stream().findFirst().orElse(null);
                if (firstRoute != null) {
                    scheduleRepository.save(Schedule.builder()
                            .route(firstRoute)
                            .firstBusTime(LocalTime.of(6, 0))
                            .lastBusTime(LocalTime.of(22, 0))
                            .frequencyMinutes(15)
                            .serviceDayType("Weekday")
                            .build());
                }
            }
        };
    }

    private Map<String, Stop> createOrGetStops(City city) {
        Map<String, String[]> stopDefinitions = new LinkedHashMap<>();
        stopDefinitions.put("City Center", new String[]{"Central", "16.5062", "80.6480"});
        stopDefinitions.put("Auto Nagar", new String[]{"Residential", "16.5338", "80.6415"});
        stopDefinitions.put("Bus Station", new String[]{"Transport Hub", "16.5165", "80.6183"});
        stopDefinitions.put("Palace Road", new String[]{"Business District", "16.5068", "80.6396"});
        stopDefinitions.put("Benz Circle", new String[]{"Intersection", "16.5169", "80.6368"});
        stopDefinitions.put("RTC Complex", new String[]{"Transport Hub", "16.5161", "80.6320"});
        stopDefinitions.put("Railway Station", new String[]{"Transport Hub", "16.5167", "80.6212"});
        stopDefinitions.put("Pandit Nehru Bus Station", new String[]{"Bus Terminal", "16.5079", "80.6267"});
        stopDefinitions.put("Governorpet", new String[]{"Commercial", "16.5158", "80.6289"});
        stopDefinitions.put("Poranki", new String[]{"Suburban", "16.4170", "80.6755"});
        stopDefinitions.put("Gannavaram", new String[]{"Suburban", "16.4365", "80.5500"});
        stopDefinitions.put("Kanuru", new String[]{"Residential", "16.5300", "80.6322"});
        stopDefinitions.put("Patamata", new String[]{"Commercial", "16.5095", "80.6086"});
        stopDefinitions.put("Gunadala", new String[]{"Residential", "16.5228", "80.6066"});
        stopDefinitions.put("Ibrahimpatnam", new String[]{"Transport Link", "16.3917", "80.6893"});
        stopDefinitions.put("Satyanarayana Puram", new String[]{"Residential", "16.4247", "80.6314"});
        stopDefinitions.put("Suryaraopet", new String[]{"Commercial", "16.5299", "80.6443"});
        stopDefinitions.put("Ambedkar Nagar", new String[]{"Residential", "16.5240", "80.6590"});
        stopDefinitions.put("Tadigadapa", new String[]{"Suburban", "16.6214", "80.4986"});
        stopDefinitions.put("Moghal Rajapuram", new String[]{"Commercial", "16.5207", "80.6249"});
        stopDefinitions.put("Towlichowki", new String[]{"Commercial", "16.5200", "80.6200"});
        stopDefinitions.put("Patamatalanka", new String[]{"Suburban", "16.5120", "80.6200"});

        Map<String, Stop> stops = new LinkedHashMap<>();
        for (var entry : stopDefinitions.entrySet()) {
            String stopName = entry.getKey();
            String[] props = entry.getValue();
            Stop stop = stopRepository.findByCity_NameIgnoreCaseAndNormalizedName(city.getName(), stopName.toLowerCase())
                    .orElseGet(() -> createStop(city, stopName, props[0], props[1], props[2]));
            stops.put(stopName, stop);
        }
        return stops;
    }

    private Stop createStop(City city, String stopName, String area, String lat, String lng) {
        return stopRepository.save(Stop.builder()
                .city(city)
                .stopName(stopName)
                .normalizedName(stopName.toLowerCase())
                .latitude(new BigDecimal(lat))
                .longitude(new BigDecimal(lng))
                .area(area)
                .active(true)
                .build());
    }

    private void createRoute(City city, SeedRoute sampleRoute, Map<String, Stop> stops) {
        Stop source = stops.get(sampleRoute.sourceStop());
        Stop destination = stops.get(sampleRoute.destinationStop());

        Route route = Route.builder()
                .city(city)
                .routeNumber(sampleRoute.routeNumber())
                .routeName(sampleRoute.routeName())
                .sourceStop(source)
                .destinationStop(destination)
                .direction(sampleRoute.direction())
                .routeType(sampleRoute.routeType())
                .totalDistanceKm(new BigDecimal(sampleRoute.totalDistanceKm()))
                .estimatedDurationMin(sampleRoute.estimatedDurationMin())
                .active(true)
                .build();

        routeRepository.save(route);

        List<RouteStop> routeStops = sampleRoute.stops().stream().map(stopName -> {
            Stop stop = stops.get(stopName);
            return RouteStop.builder()
                    .route(route)
                    .stop(stop)
                    .stopOrder(sampleRoute.stops().indexOf(stopName) + 1)
                    .distanceFromStartKm(BigDecimal.ZERO)
                    .etaOffsetMin((int) ((sampleRoute.stops().indexOf(stopName)) * 10))
                    .build();
        }).toList();

        route.setRouteStops(routeStops);
        routeRepository.save(route);
    }

    private record SeedRoute(
            String routeNumber,
            String routeName,
            String sourceStop,
            String destinationStop,
            String direction,
            String routeType,
            String totalDistanceKm,
            int estimatedDurationMin,
            List<String> stops
    ) {
    }
}
