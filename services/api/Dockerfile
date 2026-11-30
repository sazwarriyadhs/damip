FROM golang:1.25.0-alpine AS builder

WORKDIR /src

COPY go.mod ./
RUN go mod download

COPY . .

RUN CGO_ENABLED=0 GOOS=linux go build -trimpath -ldflags="-s -w" -o /out/damip-api ./cmd/server

FROM gcr.io/distroless/static-debian12:nonroot

WORKDIR /

COPY --from=builder /out/damip-api /damip-api

EXPOSE 8081

USER nonroot:nonroot

ENTRYPOINT ["/damip-api"]