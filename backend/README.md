# Smart City Bus Backend

Spring Boot 3 backend for Smart City Bus Navigation System.

## Stack

- Java 21
- Spring Boot 3
- MySQL
- Spring Data JPA
- Lombok
- Swagger/OpenAPI
- Apache POI Excel import

## Run

```bash
cd backend
mvn spring-boot:run
```

Swagger:

```text
http://localhost:8080/swagger-ui.html
```

Default MySQL database:

```text
smart_city_bus
```

Update `src/main/resources/application.yml` with your MySQL username and password.
