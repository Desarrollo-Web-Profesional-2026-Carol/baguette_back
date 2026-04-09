#!/bin/bash
# test_guardian.sh — Prueba de Fuego: El Guardián de la API

BASE_URL="https://localhost/api/v1/comentarios"
CURL="curl -sk"   # -s silencioso, -k acepta certificado self-signed

echo "=================================================="
echo "  PRUEBA 1: Inyección XSS"
echo "=================================================="
RESPONSE=$($CURL -X POST "$BASE_URL" \
  -H "Content-Type: application/json" \
  -d '{"puntuacion": 5, "texto": "<script>alert('"'"'hack'"'"')</script>"}')
echo "Respuesta: $RESPONSE"
echo ""

echo "=================================================="
echo "  PRUEBA 2: Rate Limiting (15 peticiones seguidas)"
echo "=================================================="
for i in $(seq 1 15); do
  STATUS=$($CURL -o /dev/null -w "%{http_code}" -X POST "$BASE_URL" \
    -H "Content-Type: application/json" \
    -d '{"puntuacion": 4, "texto": "Comentario de prueba numero '$i'"}')
  echo "  Petición #$i → HTTP $STATUS"
done
echo ""

echo "=================================================="
echo "  PRUEBA 3: Redirección HTTP → HTTPS"
echo "=================================================="
REDIRECT=$(curl -si --max-redirs 0 http://localhost | grep -E "HTTP|Location")
echo "$REDIRECT"
echo ""

echo "Pruebas completadas."