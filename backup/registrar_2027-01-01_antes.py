#!/usr/bin/env python3
"""Registra (1) la lectura de la boya de Dragonera (Puertos del Estado) y
(2) una vez al dia, el pronostico de Open-Meteo para ese punto (8 dias).
Solo usa la libreria estandar. Se ejecuta en GitHub Actions (gratis)."""
import csv, json, os, sys, urllib.request, urllib.parse, datetime as dt

D = os.path.dirname(os.path.abspath(__file__))
LAT, LON = 39.563, 2.097          # boya de Dragonera (id 2820)
OBS = os.path.join(D, 'obs.csv')
PRON = os.path.join(D, 'pronosticos.jsonl')
UA = {'User-Agent': 'Mozilla/5.0 (halcon-calibracion)'}
CAMPOS = ['fecha_utc', 'viento_kn', 'viento_dir', 'racha_kn', 'olas_hm0', 'olas_hmax', 'periodo_tp', 'olas_dir']


def pedir(url, data=None, tiempo=40):
    h = dict(UA)
    if data is not None:
        h['Content-Type'] = 'application/json'
        data = json.dumps(data).encode()
    req = urllib.request.Request(url, data=data, headers=h)
    with urllib.request.urlopen(req, timeout=tiempo) as r:
        return json.load(r)


def leer_boya():
    j = pedir('https://portus.puertos.es/portussvr/api/lastData/station/2820?locale=es', ['WIND', 'WAVE'])
    f = (j.get('fecha') or '')[:16]
    if not f:
        return None
    v = {}
    for d in j.get('datos', []):
        if d.get('valor') in (None, '') or not d.get('nombreColumna'):
            continue
        try:
            v[d['nombreColumna']] = float(d['valor']) / float(d.get('factor') or 1)
        except ValueError:
            pass
    kn = 1.943844
    racha = next((v[k] for k in v if k.startswith('vv_mx') or k in ('vv_rac', 'rach')), None)
    return {
        'fecha_utc': f.replace(' ', 'T') + 'Z',
        'viento_kn': round(v['vv_md'] * kn, 1) if 'vv_md' in v else '',
        'viento_dir': round(v['dv_md']) if 'dv_md' in v else '',
        'racha_kn': round(racha * kn, 1) if racha is not None else '',
        'olas_hm0': round(v['hm0'], 2) if 'hm0' in v else '',
        'olas_hmax': round(v['hmax'], 2) if 'hmax' in v else '',
        'periodo_tp': round(v['tp'], 1) if 'tp' in v else '',
        'olas_dir': round(v['dmd']) if 'dmd' in v else '',
    }, sorted(v)


def guardar_obs(fila):
    existe = os.path.exists(OBS)
    if existe:
        with open(OBS, newline='', encoding='utf-8') as fh:
            for r in csv.DictReader(fh):
                if r['fecha_utc'] == fila['fecha_utc']:
                    return False
    with open(OBS, 'a', newline='', encoding='utf-8') as fh:
        w = csv.DictWriter(fh, fieldnames=CAMPOS)
        if not existe:
            w.writeheader()
        w.writerow(fila)
    return True


def pronostico():
    q = urllib.parse.urlencode({'latitude': LAT, 'longitude': LON, 'hourly': 'wind_speed_10m,wind_gusts_10m,wind_direction_10m',
                                'wind_speed_unit': 'kn', 'forecast_days': 8, 'timezone': 'GMT'})
    a = pedir('https://api.open-meteo.com/v1/forecast?' + q)
    q2 = urllib.parse.urlencode({'latitude': LAT, 'longitude': LON, 'hourly': 'wave_height', 'forecast_days': 8,
                                 'timezone': 'GMT', 'cell_selection': 'sea'})
    try:
        m = pedir('https://marine-api.open-meteo.com/v1/marine?' + q2)
        h = m['hourly']['wave_height']
    except Exception as e:
        print('olas no disponibles:', e)
        h = [None] * len(a['hourly']['time'])
    t = a['hourly']['time']
    r1 = lambda L: [None if x is None else round(x, 1) for x in L]
    return {'emitido': dt.datetime.utcnow().strftime('%Y-%m-%dT%H:%MZ'), 't0': t[0], 'v': r1(a['hourly']['wind_speed_10m']),
            'g': r1(a['hourly']['wind_gusts_10m']), 'd': a['hourly']['wind_direction_10m'], 'h': r1(h)}


def guardar_pron():
    hoy = dt.datetime.utcnow().strftime('%Y-%m-%d')
    if os.path.exists(PRON):
        with open(PRON, encoding='utf-8') as fh:
            for l in fh:
                if l.startswith('{"emitido": "' + hoy):
                    return False
    p = pronostico()
    with open(PRON, 'a', encoding='utf-8') as fh:
        fh.write(json.dumps(p) + '\n')
    return True


if __name__ == '__main__':
    fallos = 0
    try:
        r = leer_boya()
        if r:
            fila, cols = r
            print('boya', fila, 'nuevo' if guardar_obs(fila) else 'ya estaba', '| columnas:', cols)
        else:
            print('boya sin datos')
    except Exception as e:
        fallos += 1
        print('ERROR boya:', e)
    try:
        print('pronostico', 'guardado' if guardar_pron() else 'ya hecho hoy')
    except Exception as e:
        fallos += 1
        print('ERROR pronostico:', e)
    sys.exit(0)
