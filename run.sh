#!/usr/bin/with-contenv bashio

bashio::log.info "Starting Minimal React UI Add-on..."

# Start Nginx
exec nginx -g "daemon off;"
