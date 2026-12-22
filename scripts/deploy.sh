#!/usr/bin/env bash
# Deploys a branch of ymgholdings/ymg-holdings-site to this server.
#
# GitHub Actions runs it through the deploy key, whose authorized_keys entry
# forces this script and nothing else. By hand: scripts/deploy.sh
# DEPLOY_REF picks the branch (default main).
#
# The whole body sits in main() so bash has read all of it before the
# checkout below can replace this file.
set -euo pipefail

main() {
  local app_dir ref backups stamp
  app_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
  ref="${DEPLOY_REF:-main}"
  backups=/home/claude-ops/backups
  stamp="$(date +%F-%H%M%S)"
  export TMPDIR=/home/claude-ops/.tmp
  cd "$app_dir"

  # One deploy at a time.
  exec 9>"$TMPDIR/ymgholdings-deploy.lock"
  flock -n 9 || { echo "Another deploy is running." >&2; exit 1; }

  git fetch -q origin "+refs/heads/$ref:refs/remotes/origin/$ref"

  # GitHub is the source of truth. Edits made by hand on the server are kept
  # as a patch in the backups folder, then replaced by the branch.
  mkdir -p "$backups"
  if ! git diff --quiet HEAD; then
    (umask 077 && git diff HEAD > "$backups/ymgholdings-local-edits-$stamp.patch")
    echo "Saved server-side edits to $backups/ymgholdings-local-edits-$stamp.patch"
  fi
  git checkout -q -f -B "$ref" "origin/$ref"
  echo "Deploying $ref at $(git rev-parse --short HEAD)"

  # Database backup before the new build starts; keep 30 days.
  (umask 077 && docker exec ymgholdings-db sh -c \
    'mysqldump --no-tablespaces -u"$MYSQL_USER" -p"$MYSQL_PASSWORD" "$MYSQL_DATABASE" 2>/dev/null' \
    > "$backups/ymgholdings-$stamp.sql")
  find "$backups" -name 'ymgholdings-*.sql' -mtime +30 -delete

  docker compose up -d --build

  for _ in $(seq 1 45); do
    if [ "$(docker inspect -f '{{.State.Health.Status}}' ymgholdings-app)" = healthy ] \
      && curl -fsS -o /dev/null https://ymgholdings.com/; then
      echo "Deploy complete: $(git rev-parse --short HEAD)"
      return 0
    fi
    sleep 2
  done
  echo "Site did not answer after the deploy." >&2
  return 1
}

main "$@"
