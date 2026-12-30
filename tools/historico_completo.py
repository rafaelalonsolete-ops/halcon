#!/usr/bin/env python3
"""Reconstruye historico_completo.json a partir de las copias diarias data/AAAA-MM-DD.json
(viento, rachas, olas, periodo, boya, decision de la IA y decision por formula) y escribe
decision_calculada.json con la comprobacion de hoy. Solo libreria estandar. Nunca borra nada."""
import glob, json, os, re, sys, datetime as dt
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from regla_decision import decidir, num, ORDEN

RAIZ = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')


def leer(ruta):
    txt = open(ruta, encoding='utf-8').read()
    try:
        return json.loads(txt)
    except ValueError:
        txt = re.sub(r'""N/D""', '"N/D"', txt)
        txt = re.sub(r'(:\s*)N/D(?=\s*[,}\]])', r'\1"N/D"', txt)
        try:
            return json.loads(txt)
        except ValueError:
            return None


def fila(d, fecha):
    dec = (d.get('decision') or '').strip().upper().replace(' ', '_').replace('Ó', 'O')
    f, motivo = decidir(d.get('viento_bft'), d.get('wind_gust_beaufort'), d.get('olas_m'))
    r = {'d': fecha, 'decision_ia': dec or None, 'decision_formula': f, 'motivo_formula': motivo,
         'bft': num(d.get('viento_bft')), 'racha_bft': num(d.get('wind_gust_beaufort')),
         'viento_kmh': num(d.get('viento_kmh')), 'racha_kmh': num(d.get('wind_gust_kmh')),
         'viento_dir': d.get('viento_dir'), 'olas_m': num(d.get('olas_m')), 'olas_modelo_m': num(d.get('olas_modelo_m')),
         'boya_hs': num(d.get('boya_dragonera_hs')), 'boya_tp': num(d.get('boya_dragonera_periodo')),
         'periodo_s': num(d.get('wave_period')), 'fiabilidad_ia': num(d.get('fiabilidad_pct'))}
    if f and dec in ORDEN:
        r['coincide'] = (f == dec)
        r['ia_mas_permisiva'] = ORDEN[dec] < ORDEN[f]
    else:
        r['coincide'] = None
        r['ia_mas_permisiva'] = None
    return r


def main():
    filas, ilegibles = [], []
    for ruta in sorted(glob.glob(os.path.join(RAIZ, 'data', '????-??-??.json'))):
        fecha = os.path.basename(ruta)[:10]
        d = leer(ruta)
        if d is None:
            ilegibles.append(fecha)
            continue
        filas.append(fila(d, fecha))
    salida = {'actualizado': dt.datetime.now(dt.timezone.utc).strftime('%Y-%m-%dT%H:%MZ'),
              'nota': 'decision_ia = la que escribio la IA; decision_formula = la regla fija (tools/regla_decision.py)',
              'dias_ilegibles': ilegibles, 'filas': filas}
    with open(os.path.join(RAIZ, 'historico_completo.json'), 'w', encoding='utf-8') as fh:
        json.dump(salida, fh, ensure_ascii=False, indent=1)
    hoy = leer(os.path.join(RAIZ, 'data.json'))
    if hoy is not None:
        f = fila(hoy, (hoy.get('parte_fecha') or '')[:40])
        f['actualizado'] = salida['actualizado']
        with open(os.path.join(RAIZ, 'decision_calculada.json'), 'w', encoding='utf-8') as fh:
            json.dump(f, fh, ensure_ascii=False, indent=1)
        print('hoy:', json.dumps(f, ensure_ascii=False))
    nd = [x for x in filas if x['coincide'] is False]
    print('dias:', len(filas), '| ilegibles:', ilegibles, '| distintos de la formula:', len(nd),
          '| IA mas permisiva:', sum(1 for x in nd if x['ia_mas_permisiva']))


if __name__ == '__main__':
    main()
