CREATE DATABASE IF NOT EXISTS smart_city_bus;
USE smart_city_bus;

CREATE TABLE IF NOT EXISTS cities (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(120) NOT NULL UNIQUE,
  state VARCHAR(120),
  country VARCHAR(120),
  center_lat DECIMAL(10,7),
  center_lng DECIMAL(10,7),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS stops (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  city_id BIGINT NOT NULL,
  stop_name VARCHAR(180) NOT NULL,
  normalized_name VARCHAR(180) NOT NULL,
  latitude DECIMAL(10,7),
  longitude DECIMAL(10,7),
  area VARCHAR(180),
  active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_stops_city FOREIGN KEY (city_id) REFERENCES cities(id),
  UNIQUE KEY uk_stop_city_normalized (city_id, normalized_name)
);

CREATE TABLE IF NOT EXISTS routes (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  city_id BIGINT NOT NULL,
  route_number VARCHAR(40) NOT NULL,
  route_name VARCHAR(255) NOT NULL,
  source_stop_id BIGINT,
  destination_stop_id BIGINT,
  direction VARCHAR(20),
  route_type VARCHAR(40),
  total_distance_km DECIMAL(8,2),
  estimated_duration_min INT,
  active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_routes_city FOREIGN KEY (city_id) REFERENCES cities(id),
  CONSTRAINT fk_routes_source FOREIGN KEY (source_stop_id) REFERENCES stops(id),
  CONSTRAINT fk_routes_destination FOREIGN KEY (destination_stop_id) REFERENCES stops(id),
  INDEX idx_route_number (route_number)
);

CREATE TABLE IF NOT EXISTS route_stops (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  route_id BIGINT NOT NULL,
  stop_id BIGINT NOT NULL,
  stop_order INT NOT NULL,
  distance_from_start_km DECIMAL(8,2),
  eta_offset_min INT,
  CONSTRAINT fk_route_stops_route FOREIGN KEY (route_id) REFERENCES routes(id),
  CONSTRAINT fk_route_stops_stop FOREIGN KEY (stop_id) REFERENCES stops(id),
  UNIQUE KEY uk_route_stop_order (route_id, stop_order),
  INDEX idx_route_stops_stop (stop_id)
);

CREATE TABLE IF NOT EXISTS drivers (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(160),
  phone VARCHAR(40),
  license_number VARCHAR(80),
  status VARCHAR(40)
);

CREATE TABLE IF NOT EXISTS buses (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  bus_number VARCHAR(80) NOT NULL UNIQUE,
  registration_number VARCHAR(80),
  route_id BIGINT,
  driver_id BIGINT,
  capacity INT,
  status VARCHAR(40),
  active BOOLEAN DEFAULT TRUE,
  CONSTRAINT fk_buses_route FOREIGN KEY (route_id) REFERENCES routes(id),
  CONSTRAINT fk_buses_driver FOREIGN KEY (driver_id) REFERENCES drivers(id)
);

CREATE TABLE IF NOT EXISTS bus_live_locations (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  bus_id BIGINT NOT NULL,
  latitude DECIMAL(10,7) NOT NULL,
  longitude DECIMAL(10,7) NOT NULL,
  speed_kmph DECIMAL(6,2),
  heading DECIMAL(6,2),
  occupancy_percent INT,
  recorded_at TIMESTAMP NOT NULL,
  CONSTRAINT fk_live_bus FOREIGN KEY (bus_id) REFERENCES buses(id),
  INDEX idx_bus_location_time (bus_id, recorded_at)
);

CREATE TABLE IF NOT EXISTS schedules (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  route_id BIGINT NOT NULL,
  first_bus_time TIME,
  last_bus_time TIME,
  frequency_minutes INT,
  service_day_type VARCHAR(40),
  CONSTRAINT fk_schedules_route FOREIGN KEY (route_id) REFERENCES routes(id)
);

CREATE TABLE IF NOT EXISTS fares (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  route_id BIGINT NOT NULL,
  fare_amount DECIMAL(8,2),
  fare_type VARCHAR(40),
  CONSTRAINT fk_fares_route FOREIGN KEY (route_id) REFERENCES routes(id)
);

CREATE TABLE IF NOT EXISTS users (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(120) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role VARCHAR(20) NOT NULL,
  active BOOLEAN DEFAULT TRUE
);

CREATE TABLE IF NOT EXISTS feedback (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(120),
  email VARCHAR(120),
  message TEXT,
  status VARCHAR(40),
  route_id BIGINT,
  CONSTRAINT fk_feedback_route FOREIGN KEY (route_id) REFERENCES routes(id)
);
