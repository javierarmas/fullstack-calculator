package main

import (
	"flag"
	"log"
	"net/http"
	"time"

	"github.com/javierarmas/fullstack-calculator/backend/internal/api"
)

func main() {
	addr := flag.String("addr", "127.0.0.1:8080", "HTTP listen address")
	staticDir := flag.String("static", "", "Directory containing the built frontend")
	flag.Parse()

	server := &http.Server{
		Addr:              *addr,
		Handler:           routes(*staticDir),
		ReadHeaderTimeout: 5 * time.Second,
	}

	log.Printf("Listening on http://%s", server.Addr)
	log.Fatal(server.ListenAndServe())
}

func routes(staticDir string) http.Handler {
	mux := http.NewServeMux()
	mux.HandleFunc("/api/health", api.Health)
	mux.HandleFunc("/api/calculate", api.Calculate)
	mux.HandleFunc("/api", api.NotFound)
	mux.HandleFunc("/api/", api.NotFound)
	if staticDir != "" {
		mux.Handle("/", http.FileServer(http.Dir(staticDir)))
	}
	return mux
}
