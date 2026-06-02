package com.smartcitybus.util;

import java.util.Arrays;
import java.util.List;

public final class TextNormalizer {
    private TextNormalizer() {
    }

    public static String normalizeStopName(String value) {
        if (value == null) {
            return "";
        }
        return value.trim()
                .toUpperCase()
                .replace('–', '-')
                .replace('—', '-')
                .replaceAll("\\s+", " ")
                .replaceAll("\\s*-\\s*", "-");
    }

    public static List<String> splitRouteStops(String detailedRoute) {
        if (detailedRoute == null || detailedRoute.isBlank()) {
            return List.of();
        }
        return Arrays.stream(detailedRoute.replace('–', '-').replace('—', '-').split("\\s+-\\s+|\\s*-\\s*"))
                .map(String::trim)
                .filter(value -> !value.isBlank())
                .map(TextNormalizer::titleCase)
                .distinct()
                .toList();
    }

    public static String titleCase(String value) {
        String normalized = value.trim().replaceAll("\\s+", " ").toLowerCase();
        StringBuilder result = new StringBuilder();
        for (String part : normalized.split(" ")) {
            if (!part.isBlank()) {
                result.append(Character.toUpperCase(part.charAt(0))).append(part.substring(1)).append(' ');
            }
        }
        return result.toString().trim();
    }
}
