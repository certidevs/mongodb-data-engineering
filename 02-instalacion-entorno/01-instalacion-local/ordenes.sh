#!/usr/bin/env bash
# Instalación local de MongoDB Community: las órdenes de la lección, en orden.
# Cópialas de una en una en una terminal abierta en esta carpeta.

# === En Linux, mira antes el núcleo ===

uname -r

# === En Ubuntu con APT ===

sudo apt-get install gnupg curl
curl -fsSL https://pgp.mongodb.com/server-9.asc | \
  sudo gpg -o /usr/share/keyrings/mongodb-server-9.gpg --dearmor
echo "deb [ arch=amd64,arm64 signed-by=/usr/share/keyrings/mongodb-server-9.gpg ] https://repo.mongodb.org/apt/ubuntu resolute/mongodb-org/9.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-9.0.list
sudo apt-get update
sudo apt-get install -y mongodb-org

sudo systemctl start mongod
sudo systemctl enable mongod
sudo systemctl status mongod
mongosh --eval 'db.adminCommand({ ping: 1 })'

mongod --version | head -1
sudo -u mongodb mongod --config /etc/mongod.conf --fork
mongosh --quiet --eval 'db.adminCommand({ ping: 1 })'

# === Dónde está cada cosa ===

grep -Ev '^ *(#|$)' /etc/mongod.conf
ls -ld /var/lib/mongodb /var/log/mongodb

# === En macOS con Homebrew ===

brew tap mongodb/brew
brew trust mongodb/brew
brew update
brew install mongodb-community@9.0
brew services start mongodb-community@9.0
brew services info mongodb-community@9.0
mongosh --eval 'db.adminCommand({ ping: 1 })'

# === El primer día: dos fallos ===

sudo -u mongodb mkdir -p /tmp/otra
sudo -u mongodb mongod --config /etc/mongod.conf --dbpath /tmp/otra --fork
sudo grep -o '127.0.0.1:27017[^"]*' /var/log/mongodb/mongod.log | tail -1

sudo mkdir /srv/datos
sudo -u mongodb mongod --config /etc/mongod.conf --dbpath /srv/datos --port 27018 --fork
sudo grep -o 'Permission denied[^}]*' /var/log/mongodb/mongod.log | tail -1
sudo chown mongodb:mongodb /srv/datos
sudo -u mongodb mongod --config /etc/mongod.conf --dbpath /srv/datos --port 27018 --fork

mongosh --port 27018 admin --quiet --eval 'db.shutdownServer()'

# === Tu turno ===

mongosh --quiet --eval 'db.adminCommand({ ping: 1 })'
mongosh --port 27019 --quiet --eval 'db.adminCommand({ ping: 1 })'
