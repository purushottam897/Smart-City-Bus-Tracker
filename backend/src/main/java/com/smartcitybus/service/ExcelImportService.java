package com.smartcitybus.service;

import com.smartcitybus.domain.City;
import com.smartcitybus.domain.Route;
import com.smartcitybus.domain.RouteStop;
import com.smartcitybus.domain.Stop;
import com.smartcitybus.dto.ImportResultDto;
import com.smartcitybus.exception.BadRequestException;
import com.smartcitybus.repository.CityRepository;
import com.smartcitybus.repository.RouteRepository;
import com.smartcitybus.repository.StopRepository;
import com.smartcitybus.util.TextNormalizer;
import lombok.RequiredArgsConstructor;
import org.apache.poi.ss.usermodel.*;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ExcelImportService {
    private final CityRepository cityRepository;
    private final StopRepository stopRepository;
    private final RouteRepository routeRepository;

    @Value("${app.default-city:Vijayawada}")
    private String defaultCity;

    @Transactional
    public ImportResultDto importVijayawadaRoutes(MultipartFile file) {
        if (file.isEmpty()) {
            throw new BadRequestException("Excel file is empty");
        }

        List<String> warnings = new ArrayList<>();
        int rowsRead = 0;
        int imported = 0;
        int skipped = 0;
        int stopsCreated = 0;

        City city = cityRepository.findByNameIgnoreCase(defaultCity)
                .orElseGet(() -> cityRepository.save(City.builder()
                        .name(defaultCity)
                        .state("Andhra Pradesh")
                        .country("India")
                        .build()));

        try (Workbook workbook = new XSSFWorkbook(file.getInputStream())) {
            Sheet sheet = workbook.getSheet("Bus Routes Data");
            if (sheet == null) {
                throw new BadRequestException("Expected sheet not found: Bus Routes Data");
            }

            for (int i = 1; i <= sheet.getLastRowNum(); i++) {
                Row row = sheet.getRow(i);
                if (row == null) continue;
                rowsRead++;

                String busNo = cell(row, 0);
                String from = cell(row, 1);
                String to = cell(row, 2);
                String detailedRoute = cell(row, 3);

                if (busNo.isBlank() || from.isBlank() || detailedRoute.isBlank()) {
                    skipped++;
                    warnings.add("Skipped row " + (i + 1) + ": missing bus number, source, or route details");
                    continue;
                }

                if (to.isBlank()) {
                    List<String> inferredStops = TextNormalizer.splitRouteStops(detailedRoute);
                    to = inferredStops.isEmpty() ? "" : inferredStops.get(inferredStops.size() - 1);
                    warnings.add("Row " + (i + 1) + ": destination inferred as " + to);
                }

                Stop source = findOrCreateStop(city, from);
                Stop destination = findOrCreateStop(city, to);
                List<String> stopNames = TextNormalizer.splitRouteStops(detailedRoute);
                if (stopNames.isEmpty()) {
                    stopNames = List.of(from, to);
                }

                int beforeStopCount = Math.toIntExact(stopRepository.countByCity_NameIgnoreCase(defaultCity));
                Route route = Route.builder()
                        .city(city)
                        .routeNumber(busNo)
                        .routeName(busNo + ": " + source.getStopName() + " to " + destination.getStopName())
                        .sourceStop(source)
                        .destinationStop(destination)
                        .direction("FORWARD")
                        .routeType("CITY_BUS")
                        .estimatedDurationMin(Math.max(15, stopNames.size() * 4))
                        .active(true)
                        .build();

                int order = 1;
                for (String stopName : stopNames) {
                    Stop stop = findOrCreateStop(city, stopName);
                    route.getRouteStops().add(RouteStop.builder()
                            .route(route)
                            .stop(stop)
                            .stopOrder(order)
                            .etaOffsetMin((order - 1) * 4)
                            .build());
                    order++;
                }

                routeRepository.save(route);
                imported++;
                int afterStopCount = Math.toIntExact(stopRepository.countByCity_NameIgnoreCase(defaultCity));
                stopsCreated += Math.max(0, afterStopCount - beforeStopCount);
            }
        } catch (IOException ex) {
            throw new BadRequestException("Unable to read Excel file: " + ex.getMessage());
        }

        return new ImportResultDto(file.getOriginalFilename(), rowsRead, imported, stopsCreated, skipped, warnings);
    }

    private Stop findOrCreateStop(City city, String stopName) {
        String displayName = TextNormalizer.titleCase(stopName);
        String normalized = TextNormalizer.normalizeStopName(stopName);
        return stopRepository.findByCity_NameIgnoreCaseAndNormalizedName(city.getName(), normalized)
                .orElseGet(() -> stopRepository.save(Stop.builder()
                        .city(city)
                        .stopName(displayName)
                        .normalizedName(normalized)
                        .active(true)
                        .build()));
    }

    private String cell(Row row, int index) {
        Cell cell = row.getCell(index, Row.MissingCellPolicy.RETURN_BLANK_AS_NULL);
        if (cell == null) {
            return "";
        }
        DataFormatter formatter = new DataFormatter();
        return formatter.formatCellValue(cell).trim();
    }
}
