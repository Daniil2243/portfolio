#!/bin/sh
set -eu
: "${WP_ADMIN_PASSWORD:?Export a unique WP_ADMIN_PASSWORD before running}"
docker compose up -d db wordpress mailpit
wp(){ docker compose --profile tools run --rm -T cli wp "$@"; }
i=0
until wp core version >/dev/null 2>&1; do i=$((i+1)); [ "$i" -lt 30 ] || exit 1; sleep 3; done
if ! wp core is-installed; then
  wp core install --url=http://localhost:8083 --title="Harbor Digital Studio" --admin_user=portfolioadmin --admin_password="$WP_ADMIN_PASSWORD" --admin_email=admin@example.test --skip-email
fi
wp theme activate portfolio-demo
wp plugin install elementor --activate
wp eval-file /opt/seed.php
wp rewrite flush
wp core version
wp plugin list
