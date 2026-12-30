#!/usr/bin/env python3
"""Prevision multimodelo + ensemble (Open-Meteo, gratis) para los 26 puntos de la ruta de HALCON.
Para cada punto y dia (ventana 9-19 h, hora de Madrid) guarda:
  - viento maximo (nudos) de ECMWF IFS, ICON y GFS y su desacuerdo,
  - del ensemble ECMWF (51 escenarios): minimo, p10, mediana, p90, maximo y la probabilidad de 4 Bft o mas
    (>= 11 nudos) y de 5 Bft o mas (>= 17 nudos).
Escribe prevision_multimodelo.json. Solo libreria estandar. No borra nada."""
import json, os, statistics, sys, time, urllib.parse, urllib.request, datetime as dt

RAIZ = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
PUNTOS = {'AND': (39.50, 2.30), 'SW1': (39.43, 2.45), 'SB': (39.28, 2.80), 'CAB': (39.18, 2.86), 'TRE': (39.30, 2.98),
          'IB1': (39.25, 1.85), 'IBZ': (38.99, 1.20), 'FM1': (39.20, 2.05), 'FM2': (38.92, 1.66), 'FOR': (38.80, 1.50),
          'N1': (39.60, 2.20), 'N2': (39.72, 2.40), 'N3': (39.82, 2.60), 'SOL': (39.83, 2.69), 'N4': (39.92, 2.88),
          'N5': (40.04, 3.10), 'FORM': (40.03, 3.26), 'POLe': (39.93, 3.24), 'POL': (39.90, 3.12), 'CIm': (40.05, 3.50),
          'CIU': (40.00, 3.73), 'FNm': (40.13, 3.75), 'FORN': (40.12, 4.13), 'MAb': (40.08, 4.40), 'MAc': (39.95, 4.42),
          'MAH': (39.88, 4.36)}
MODELOS = {'ecmwf_ifs025': 'ecmwf', 'icon_seamless': 'icon', 'gfs_seamless': 'gfs'}
DIAS = 7
UA = {'User-Agent': 'halcon-multimodelo/1.0'}


def pedir(url, params, intentos=3):
    q = urllib.parse.urlencode(params, safe=',')
    for i in range(intentos):
        try:
            with urllib.request.urlopen(urllib.request.Request(url + '?' + q, headers=UA), timeout=90) as r:
                return json.load(r)
        except Exception as e:
            print('intento', i + 1, 'fallo:', e)
            time.sleep(5 * (i + 1))
    return None


def ventana(horas):
    """indices de cada dia (YYYY-MM-DD) -> posiciones de las 9 a 19 h"""
    d = {}
    for i, t in enumerate(horas):
        if 9 <= int(t[11:13]) <= 19:
            d.setdefault(t[:10], []).append(i)
    return d


def maximo(valores, idx):
    v = [valores[i] for i in idx if i < len(valores) and valores[i] is not None]
    return max(v) if v else None


def pct(xs, p):
    xs = sorted(xs)
    k = (len(xs) - 1) * p / 100
    f = int(k)
    c = min(f + 1, len(xs) - 1)
    return xs[f] + (xs[c] - xs[f]) * (k - f)


def main():
    nombres = list(PUNTOS)
    lat = ','.join(str(PUNTOS[n][0]) for n in nombres)
    lon = ','.join(str(PUNTOS[n][1]) for n in nombres)
    base = {'latitude': lat, 'longitude': lon, 'wind_speed_unit': 'kn', 'timezone': 'Europe/Madrid', 'forecast_days': DIAS}
    mm = pedir('https://api.open-meteo.com/v1/forecast', dict(base, hourly='wind_speed_10m,wind_gusts_10m', models=','.join(MODELOS)))
    en = pedir('https://ensemble-api.open-meteo.com/v1/ensemble', dict(base, hourly='wind_speed_10m', models='ecmwf_ifs025'))
    if not mm and not en:
        print('Sin datos de ninguna fuente: no toco el archivo anterior')
        sys.exit(1)
    if isinstance(mm, dict): mm = [mm]
    if isinstance(en, dict): en = [en]
    salida = {'actualizado': dt.datetime.now(dt.timezone.utc).strftime('%Y-%m-%dT%H:%MZ'),
              'fuente': 'Open-Meteo: ECMWF IFS, ICON, GFS y ensemble ECMWF de 51 escenarios',
              'nota': 'viento en nudos, maximo entre las 9 y las 19 h; 4 Bft = 11 nudos, 5 Bft = 17 nudos',
              'puntos': {}}
    for k, n in enumerate(nombres):
        dias = {}
        if mm and k < len(mm):
            h = mm[k]['hourly']
            for dia, idx in ventana(h['time']).items():
                mod, rach = {}, {}
                for m, c in MODELOS.items():
                    v = maximo(h.get('wind_speed_10m_' + m, []), idx)
                    g = maximo(h.get('wind_gusts_10m_' + m, []), idx)
                    if v is not None: mod[c] = round(v)
                    if g is not None: rach[c] = round(g)
                dd = dias.setdefault(dia, {'d': dia})
                dd['modelos'] = mod
                dd['rachas'] = rach
                if len(mod) >= 2: dd['desacuerdo_kn'] = max(mod.values()) - min(mod.values())
        if en and k < len(en):
            h = en[k]['hourly']
            miembros = [c for c in h if c.startswith('wind_speed_10m')]
            for dia, idx in ventana(h['time']).items():
                mx = [m for m in (maximo(h[c], idx) for c in miembros) if m is not None]
                if len(mx) < 10: continue
                dd = dias.setdefault(dia, {'d': dia})
                dd['ens'] = {'n': len(mx), 'min': round(min(mx)), 'p10': round(pct(mx, 10)), 'mediana': round(statistics.median(mx)),
                             'p90': round(pct(mx, 90)), 'max': round(max(mx)),
                             'p_4bft': round(100 * sum(1 for x in mx if x >= 11) / len(mx)),
                             'p_5bft': round(100 * sum(1 for x in mx if x >= 17) / len(mx))}
        salida['puntos'][n] = {'lat': PUNTOS[n][0], 'lon': PUNTOS[n][1], 'dias': [dias[d] for d in sorted(dias)]}
    ruta = os.path.join(RAIZ, 'prevision_multimodelo.json')
    with open(ruta, 'w', encoding='utf-8') as fh:
        json.dump(salida, fh, ensure_ascii=False, separators=(',', ':'))
    print('puntos:', len(salida['puntos']), '| bytes:', os.path.getsize(ruta))
    print(json.dumps(salida['puntos']['N5']['dias'][:3], ensure_ascii=False))


if __name__ == '__main__':
    main()
