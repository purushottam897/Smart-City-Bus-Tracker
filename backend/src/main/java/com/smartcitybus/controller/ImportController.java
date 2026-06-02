package com.smartcitybus.controller;

import com.smartcitybus.dto.ImportResultDto;
import com.smartcitybus.service.ExcelImportService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/v1/import")
@Tag(name = "Import", description = "Excel import APIs")
public class ImportController {
    private final ExcelImportService excelImportService;

    @PostMapping(value = "/vijayawada-routes", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @Operation(summary = "Import Vijayawada_City_Bus_Routes.xlsx")
    public ImportResultDto importRoutes(@RequestPart("file") MultipartFile file) {
        return excelImportService.importVijayawadaRoutes(file);
    }
}
