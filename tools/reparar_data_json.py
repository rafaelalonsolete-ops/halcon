#!/usr/bin/env python3
"""Vigilante de data.json: si el archivo que publica Make no es JSON valido por un
'N/D' mal escrito, lo repara, guarda copia del roto en backup/ y deja el valido.
Uso: python tools/reparar_data_json.py [ruta]   (por defecto data.json)
Codigos de salida: 0 = valido o reparado; 1 = roto y no se pudo reparar (no toca nada)."""
import json, os, re, sys, datetime as dt

ruta = sys.argv[1] if len(sys.argv) > 1 else 'data.json'
txt = open(ruta, encoding='utf-8').read()
try:
    json.loads(txt)
    print('data.json valido: nada que hacer')
    sys.exit(0)
except ValueError as e:
    print('data.json NO es valido:', e)

arreglos = [
    (r'""N/D""', '"N/D"'),                          # comillas dobles de mas
    (r'(:\s*)N/D(?=\s*[,}\]])', r'\1"N/D"'),       # N/D sin comillas
]
nuevo = txt
for patron, cambio in arreglos:
    nuevo = re.sub(patron, cambio, nuevo)
try:
    d = json.loads(nuevo)
except ValueError as e:
    print('No he podido repararlo de forma segura:', e)
    sys.exit(1)

if len(d) < 200:
    print('Reparado pero con menos campos de los esperados (%d): no lo toco' % len(d))
    sys.exit(1)

sello = dt.datetime.now(dt.timezone.utc).strftime('%Y-%m-%d_%H%M')
os.makedirs('backup', exist_ok=True)
with open('backup/data_%s_roto_auto.json' % sello, 'w', encoding='utf-8') as fh:
    fh.write(txt)
with open(ruta, 'w', encoding='utf-8') as fh:
    fh.write(nuevo)
print('Reparado: %d campos. Copia del roto en backup/data_%s_roto_auto.json' % (len(d), sello))
