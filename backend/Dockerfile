# etapa 1: build
FROM eclipse-temurin:25-jdk AS build
WORKDIR /app

COPY mvnw pom.xml ./
COPY .mvn ./.mvn
COPY src ./src

# chmod + sed: corrige bit de execucao e eventuais finais de linha CRLF do Windows no mvnw
RUN sed -i 's/\r$//' mvnw && chmod +x mvnw && ./mvnw package -DskipTests -q

# etapa 2: imagem final enxuta, executando como usuario nao-root
FROM eclipse-temurin:25-jre
WORKDIR /app

RUN apt-get update \
    && apt-get install -y --no-install-recommends curl \
    && rm -rf /var/lib/apt/lists/* \
    && groupadd --system --gid 1001 fincontrol \
    && useradd --system --uid 1001 --gid fincontrol --create-home --home-dir /home/fincontrol fincontrol \
    && mkdir -p /app/uploads \
    && chown -R fincontrol:fincontrol /app

COPY --from=build --chown=fincontrol:fincontrol /app/target/quarkus-app/ ./

USER fincontrol

EXPOSE 8080

HEALTHCHECK --interval=15s --timeout=5s --start-period=30s --retries=5 \
    CMD curl -fsS http://127.0.0.1:8080/q/health/ready || exit 1

# No deploy, as chaves JWT (fora do Git) entram via Docker Secrets em JWT_PRIVATE_KEY_LOCATION / JWT_PUBLIC_KEY_LOCATION.
CMD ["java", "-jar", "quarkus-run.jar"]
