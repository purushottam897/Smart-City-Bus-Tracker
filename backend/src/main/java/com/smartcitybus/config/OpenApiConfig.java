package com.smartcitybus.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.info.License;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class OpenApiConfig {
    @Bean
    OpenAPI smartCityBusOpenApi() {
        return new OpenAPI()
                .info(new Info()
                        .title("Smart City Bus Navigation API")
                        .description("Backend APIs for route search, route details, stop search, hub analysis, dashboard statistics, route recommendations, and Excel import.")
                        .version("1.0.0")
                        .contact(new Contact().name("Smart City Bus Tracker"))
                        .license(new License().name("Private")));
    }
}
