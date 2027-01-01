#!/usr/bin/env python3
"""Vigilante: comprueba que el parte de HOY esta publicado y es valido.
Si no lo esta, sale con error (codigo 1) y GitHub avisa por correo del fallo del flujo.
Solo usa la libreria estandar. No toca ningun fichero."""
import json, re, sys, datetime
from zoneinfo import ZoneInfo

MESES = {'enero': 1, 'febrero': 2, 'marzo': 3, 'abril': 4, 'mayo': 5, 'junio': 6, 'julio': 7, 'agosto': 8,
         'septiembre': 9, 'setiembre': 9, 'octubre': 10, 'noviembre': 11, 'diciembre': 12}
DECISIONES = {'SALIR', 'PRECAUCION', 'NO_SALIR'}


def sin_tildes(s):
    return s.translate(str.maketrans('\u00c1\u00c9\u00cd\u00d3\u00da\u00e1\u00e9\u00ed\u00f3\u00fa', 'AEIOUaeiou'))


def revisar(ruta='data.json', hoy=None):
    hoy = hoy or datetime.datetime.now(ZoneInfo('Europe/Madrid')).date()
    try:
        with open(ruta, encoding='utf-8') as fh:
            d = json.load(fh)
    except Exception as e:
        return ['data.json no es JSON valido o no existe: %s' % e]
    problemas = []
    texto = sin_tildes(str(d.get('parte_fecha', ''))).lower()
    m = re.search(r'(\d{1,2})\s+(?:de\s+)?([a-z]+)\s+(?:de\s+)?(\d{4})', texto)
    if not m or m.group(2) not in MESES:
        problemas.append('parte_fecha ilegible: %r' % d.get('parte_fecha'))
    else:
        f = datetime.date(int(m.group(3)), MESES[m.group(2)], int(m.group(1)))
        if f != hoy:
            problemas.append('el parte publicado es de %s y hoy es %s (Madrid)' % (f, hoy))
    dec = sin_tildes(str(d.get('decision', ''))).upper().replace(' ', '_')
    if dec not in DECISIONES:
        problemas.append('decision vacia o rara: %r' % d.get('decision'))
    if len(d) < 200:
        problemas.append('data.json trae solo %d campos (lo normal son unos 355)' % len(d))
    return problemas


if __name__ == '__main__':
    p = revisar()
    if p:
        for x in p:
            print('::error::PARTE NO PUBLICADO O INCOMPLETO - ' + x)
        print('Que mirar: Make > escenario HALCON - Parte Maritimo > Historial; saldo de la API de Anthropic; panel data.json.')
        sys.exit(1)
    print('OK: el parte de hoy esta publicado y es valido.')
