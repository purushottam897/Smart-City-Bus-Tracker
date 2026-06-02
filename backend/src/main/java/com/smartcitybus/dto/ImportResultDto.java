package com.smartcitybus.dto;

import java.util.List;

public record ImportResultDto(
        String fileName,
        int rowsRead,
        int routesImported,
        int stopsCreated,
        int skippedRows,
        List<String> warnings
) {
}
