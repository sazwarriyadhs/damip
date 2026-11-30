package main

import (
	"encoding/json"
	"log"
	"net/http"
	"os"
	"strings"
	"time"
)

type Response struct {
	Status string `json:"status"`
	Mode   string `json:"mode"`
	Data   any    `json:"data"`
}

func send(w http.ResponseWriter, data any) {
	w.Header().Set("Content-Type", "application/json")
	w.Header().Set("Cache-Control", "no-store")
	json.NewEncoder(w).Encode(Response{
		Status: "ok",
		Mode:   "SIMULATED",
		Data:   data,
	})
}

func main() {
	mux := http.NewServeMux()

	mux.HandleFunc("/health", func(w http.ResponseWriter, r *http.Request) {
		send(w, map[string]any{
			"service": "digital-asset-mi-api",
			"time":    time.Now(),
		})
	})

	mux.HandleFunc("/api/v1/overview", func(w http.ResponseWriter, r *http.Request) {
		send(w, map[string]any{
			"tracked_assets":      2486,
			"marketplaces":        12,
			"average_spread":      6.42,
			"opportunity_signals": 38,
			"market_index":        52.10,
			"change_24h":          3.84,
		})
	})

	mux.HandleFunc("/api/v1/assets", func(w http.ResponseWriter, r *http.Request) {
		send(w, []map[string]any{
			{"id": "asset-001", "name": "AK-47 | Redline", "category": "Rifle", "lowest": 48.20, "highest": 52.40, "fair_value": 50.10, "spread": 8.71, "change_24h": 4.82, "signal": "Opportunity"},
			{"id": "asset-002", "name": "AWP | Asiimov", "category": "Sniper Rifle", "lowest": 91.50, "highest": 98.00, "fair_value": 95.20, "spread": 7.10, "change_24h": 2.31, "signal": "Watch"},
			{"id": "asset-003", "name": "Karambit | Doppler", "category": "Knife", "lowest": 725.00, "highest": 748.00, "fair_value": 738.00, "spread": 3.17, "change_24h": -1.24, "signal": "Stable"},
			{"id": "asset-004", "name": "M4A4 | Howl", "category": "Rifle", "lowest": 1840.00, "highest": 1925.00, "fair_value": 1882.00, "spread": 4.62, "change_24h": 6.42, "signal": "Opportunity"},
		})
	})

	mux.HandleFunc("/api/v1/marketplaces", func(w http.ResponseWriter, r *http.Request) {
		send(w, []map[string]any{
			{"name": "Skinport", "status": "Connected", "coverage": "98.4%", "latency": "1.2s", "mode": "Demo connector"},
			{"name": "CSFloat", "status": "Connected", "coverage": "96.1%", "latency": "0.8s", "mode": "Demo connector"},
			{"name": "BUFF163", "status": "Simulated", "coverage": "91.7%", "latency": "N/A", "mode": "Sample data"},
			{"name": "DMarket", "status": "Simulated", "coverage": "89.2%", "latency": "N/A", "mode": "Sample data"},
		})
	})
	mux.HandleFunc("/api/v1/marketplace-intelligence", func(w http.ResponseWriter, r *http.Request) {
		send(w, []map[string]any{
			{"name": "Skinport", "buyer_fee_pct": 0.0, "seller_fee_pct": 6.0, "deposit_fee_pct": nil, "withdrawal_fee_pct": nil, "fee_basis": "Illustrative placeholder", "data_status": "SIMULATED"},
			{"name": "CSFloat", "buyer_fee_pct": 2.0, "seller_fee_pct": 2.0, "deposit_fee_pct": nil, "withdrawal_fee_pct": nil, "fee_basis": "Illustrative placeholder", "data_status": "SIMULATED"},
			{"name": "BUFF163", "buyer_fee_pct": 2.5, "seller_fee_pct": 2.5, "deposit_fee_pct": nil, "withdrawal_fee_pct": nil, "fee_basis": "Illustrative placeholder", "data_status": "SIMULATED"},
			{"name": "DMarket", "buyer_fee_pct": 2.5, "seller_fee_pct": 2.0, "deposit_fee_pct": nil, "withdrawal_fee_pct": nil, "fee_basis": "Illustrative placeholder", "data_status": "SIMULATED"},
		})
	})
	mux.HandleFunc("/api/v1/liquidity-intelligence", func(w http.ResponseWriter, r *http.Request) {
		send(w, []map[string]any{
			{
				"marketplace":        "Skinport",
				"volume_24h_usd":     125000.0,
				"active_listings":    8420,
				"bid_ask_spread_pct": 2.4,
				"depth_2pct_usd":     18500.0,
				"liquidity_score":    86,
				"data_status":        "SIMULATED",
			},
			{
				"marketplace":        "CSFloat",
				"volume_24h_usd":     98000.0,
				"active_listings":    6350,
				"bid_ask_spread_pct": 1.8,
				"depth_2pct_usd":     22100.0,
				"liquidity_score":    91,
				"data_status":        "SIMULATED",
			},
			{
				"marketplace":        "BUFF163",
				"volume_24h_usd":     210000.0,
				"active_listings":    15400,
				"bid_ask_spread_pct": 3.1,
				"depth_2pct_usd":     31200.0,
				"liquidity_score":    88,
				"data_status":        "SIMULATED",
			},
			{
				"marketplace":        "DMarket",
				"volume_24h_usd":     76000.0,
				"active_listings":    4920,
				"bid_ask_spread_pct": 2.7,
				"depth_2pct_usd":     12400.0,
				"liquidity_score":    73,
				"data_status":        "SIMULATED",
			},
		})
	})

	mux.HandleFunc("/api/v1/signals", func(w http.ResponseWriter, r *http.Request) {
		send(w, []map[string]any{
			{"asset": "AK-47 | Redline", "type": "Cross-market spread", "severity": "High", "spread": "8.71%", "status": "Demo signal"},
			{"asset": "AWP | Asiimov", "type": "Price discrepancy", "severity": "Medium", "spread": "7.10%", "status": "Demo signal"},
			{"asset": "M4A4 | Howl", "type": "Market movement", "severity": "High", "spread": "4.62%", "status": "Demo signal"},
			{"asset": "Karambit | Doppler", "type": "Volatility watch", "severity": "Low", "spread": "3.17%", "status": "Demo signal"},
		})
	})

	mux.HandleFunc("/api/v1/portfolio", func(w http.ResponseWriter, r *http.Request) {
		send(w, map[string]any{
			"portfolio_value": 1128.80,
			"cost_basis":      1062.00,
			"unrealized_pnl":  66.80,
			"return_percent":  6.29,
			"holdings": []map[string]any{
				{"asset": "AK-47 | Redline", "quantity": 4, "average_cost": 44.00, "estimated_value": 200.40},
				{"asset": "AWP | Asiimov", "quantity": 2, "average_cost": 88.00, "estimated_value": 190.40},
				{"asset": "Karambit | Doppler", "quantity": 1, "average_cost": 710.00, "estimated_value": 738.00},
			},
		})
	})
	mux.HandleFunc("/api/v1/data-sources", func(w http.ResponseWriter, r *http.Request) {
		send(w, map[string]any{
			"pipeline_status":   "SIMULATED",
			"last_run":          "Demo session",
			"records_processed": 12480,
			"normalisation":     "Demo normalisation",
			"sources":           4,
		})
	})

	mux.HandleFunc("/api/v1/settings", func(w http.ResponseWriter, r *http.Request) {
		send(w, map[string]any{
			"environment":    "development",
			"data_mode":      "simulated",
			"api_version":    "v1",
			"authentication": "Not enabled in demo",
		})
	})

	address := os.Getenv("API_ADDR")
	if address == "" {
		port := os.Getenv("PORT")
		if port == "" {
			port = "8081"
		}
		address = ":" + port
	}

	handler := http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		origin := r.Header.Get("Origin")
		allowedOrigins := os.Getenv("CORS_ALLOWED_ORIGINS")
		if allowedOrigins == "" {
			allowedOrigins = "http://localhost:3002,http://localhost:3004,https://damip-web.vercel.app"
		}
		for _, allowed := range strings.Split(allowedOrigins, ",") {
			if origin == strings.TrimSpace(allowed) && origin != "" {
				w.Header().Set("Access-Control-Allow-Origin", origin)
				break
			}
		}
		w.Header().Add("Vary", "Origin")
		w.Header().Set("Access-Control-Allow-Methods", "GET, OPTIONS")
		w.Header().Set("Access-Control-Allow-Headers", "Content-Type, Authorization")

		if r.Method == http.MethodOptions {
			w.WriteHeader(http.StatusNoContent)
			return
		}

		if r.Method != http.MethodGet {
			http.Error(w, "Method not allowed", http.StatusMethodNotAllowed)
			return
		}

		mux.ServeHTTP(w, r)
	})

	log.Printf("DAMIP API listening on %s", address)
	log.Fatal(http.ListenAndServe(address, handler))
}
