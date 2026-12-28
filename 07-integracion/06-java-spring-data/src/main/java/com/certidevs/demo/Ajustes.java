package com.certidevs.demo;

import org.springframework.boot.mongodb.autoconfigure.MongoClientSettingsBuilderCustomizer;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class Ajustes {
    @Bean
    MongoClientSettingsBuilderCustomizer conexiones() {
        return builder -> builder.applyToConnectionPoolSettings(pool -> pool.maxSize(20));
    }
}
