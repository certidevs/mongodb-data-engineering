#!/bin/bash
# Una autoridad de certificados de pruebas y un certificado para el servidor.
set -e
cd /certs
openssl req -quiet -x509 -newkey rsa:2048 -noenc -days 30 -keyout ca.key -out ca.pem \
  -subj "/CN=Autoridad de pruebas de Brujula"
openssl req -quiet -newkey rsa:2048 -noenc -keyout servidor.key -out servidor.csr \
  -subj "/CN=mongodb" -addext "keyUsage=digitalSignature" \
  -addext "extendedKeyUsage=serverAuth" \
  -addext "subjectAltName=DNS:mongodb,DNS:localhost,IP:127.0.0.1"
openssl x509 -req -in servidor.csr -CA ca.pem -CAkey ca.key -CAcreateserial -days 30 \
  -copy_extensions copy -out servidor.crt
cat servidor.crt servidor.key > servidor.pem
chown mongodb:mongodb servidor.pem
chmod 400 servidor.pem
chmod 644 ca.pem
