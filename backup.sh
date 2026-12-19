#!/bin/bash
set -e

log() {
  echo "[$(date '+%Y-%m-%d %H:%M:%S')] $1"
}

DOCUMENT_COUNT=$(docker exec todo-mongodb mongosh todo --quiet --eval 'db.todos.countDocuments()')

if ! [[ "$DOCUMENT_COUNT" =~ ^[0-9]+$ ]]; then
  echo "ERROR: Unable to retrieve a valid document count!"
  exit 1
fi

BACKUP_FILE="todo-backup-$(date +%Y-%m-%d_%H-%M-%S).archive.gz"

log "Creating database backup..."
if ! docker exec todo-mongodb mongodump --db=todo --archive --gzip > "$BACKUP_FILE"; then
  echo "ERROR: Database backup failed!"
  rm -f "$BACKUP_FILE"
  exit 1
fi

if [ ! -s "$BACKUP_FILE" ]; then
  echo "ERROR: Backup file is empty!"
  rm -f "$BACKUP_FILE"
  exit 1
fi

log "Database backup created successfully: $BACKUP_FILE"

log "Cleaning up backups older than 7 days..."
find . -maxdepth 1 -name "todo-backup-*.archive.gz" -type f -mtime +7 -delete
log "Cleanup complete."

