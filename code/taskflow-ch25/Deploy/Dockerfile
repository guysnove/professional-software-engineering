# TaskFlow as an image.    docker build -f Deploy/Dockerfile -t taskflow .     (book 2, chapter 25)

# Stage 1, the workshop: the SDK with the compiler
FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src
# First only what says which packages we need. As long as none of these files changes, Docker takes the result of last time.
COPY global.json Directory.Build.props .editorconfig ./
COPY TaskFlow.Domain/TaskFlow.Domain.csproj TaskFlow.Domain/packages.lock.json TaskFlow.Domain/
COPY TaskFlow.Application/TaskFlow.Application.csproj TaskFlow.Application/packages.lock.json TaskFlow.Application/
COPY TaskFlow.Infrastructure/TaskFlow.Infrastructure.csproj TaskFlow.Infrastructure/packages.lock.json TaskFlow.Infrastructure/
COPY TaskFlow/TaskFlow.csproj TaskFlow/packages.lock.json TaskFlow/
RUN dotnet restore TaskFlow/TaskFlow.csproj --locked-mode
# Then the code, which changes all the time
COPY TaskFlow.Domain/ TaskFlow.Domain/
COPY TaskFlow.Application/ TaskFlow.Application/
COPY TaskFlow.Infrastructure/ TaskFlow.Infrastructure/
COPY TaskFlow/ TaskFlow/
ARG VERSION=0.0.0-local
RUN dotnet publish TaskFlow/TaskFlow.csproj -c Release -o /app --no-restore -p:Version=$VERSION

# Stage 2, the box for shipping: only what is needed for running. The workshop stays behind.
FROM mcr.microsoft.com/dotnet/aspnet:10.0
WORKDIR /app
COPY --from=build /app .
# The database and the keys for signing in. The folder must belong to the user who runs TaskFlow,
# or he cannot write into it. A new volume takes over the owner from here.
RUN mkdir -p /data/keys && chown -R $APP_UID /data
VOLUME /data
ENV ASPNETCORE_ENVIRONMENT=Production \
    ASPNETCORE_HTTP_PORTS=8080 \
    ConnectionStrings__TaskFlow="Data Source=/data/taskflow.db" \
    DataProtection__KeysPath=/data/keys
EXPOSE 8080
USER $APP_UID
ENTRYPOINT ["dotnet", "TaskFlow.dll"]
