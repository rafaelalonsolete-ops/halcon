#!/usr/bin/env python3
"""Compara cada lectura de la boya con lo que se habia pronosticado 0..7 dias antes
y escribe resumen.json (lo lee el panel para mostrar la fiabilidad medida)."""
import csv, json, os, datetime as dt

D = os.path.dirname(os.path.abspath(__file__))


def clase_viento(kn):
    return 0 if kn < 11 else (1 if kn < 17 else 2)      # hasta 3 Bft / 4 Bft / 5 Bft o mas


def clase_olas(m):
    return 0 if m < 1.0 else (1 if m <= 2.0 else 2)     # <1 m / 1-2 m / >2 m


def main():
    obs = []
    p = os.path.join(D, 'obs.csv')
    if os.path.exists(p):
        with open(p, newline='', encoding='utf-8') as fh:
            obs = list(csv.DictReader(fh))
    snaps = []
    p = os.path.join(D, 'pronosticos.jsonl')
    if os.path.exists(p):
        with open(p, encoding='utf-8') as fh:
            for l in fh:
                l = l.strip()
                if l:
                    snaps.append(json.loads(l))
    S = {}
    for s in snaps:
        t0 = dt.datetime.strptime(s['t0'], '%Y-%m-%dT%H:%M')
        S[t0.date()] = (t0, s)
    acc = {}
    zeros = 0
    for o in obs:
        t = dt.datetime.strptime(o['fecha_utc'], '%Y-%m-%dT%H:%MZ')
        try:
            vk = float(o['viento_kn']) if o['viento_kn'] != '' else None
            hs = float(o['olas_hm0']) if o['olas_hm0'] != '' else None
        except ValueError:
            continue
        if vk == 0:
            zeros += 1
            vk = None            # un 0 exacto casi siempre es sensor parado, no calma real
        for k in range(0, 8):
            d0 = t.date() - dt.timedelta(days=k)
            if d0 not in S:
                continue
            t0, s = S[d0]
            i = int((t - t0).total_seconds() // 3600)
            if i < 0 or i >= len(s['v']):
                continue
            a = acc.setdefault(k, {'nv': 0, 'ev': 0.0, 'bv': 0.0, 'cv': 0, 'nh': 0, 'eh': 0.0, 'bh': 0.0, 'ch': 0, 'n': 0})
            a['n'] += 1
            if vk is not None and s['v'][i] is not None:
                e = s['v'][i] - vk
                a['nv'] += 1; a['ev'] += abs(e); a['bv'] += e
                a['cv'] += clase_viento(s['v'][i]) == clase_viento(vk)
            if hs is not None and s['h'][i] is not None:
                e = s['h'][i] - hs
                a['nh'] += 1; a['eh'] += abs(e); a['bh'] += e
                a['ch'] += clase_olas(s['h'][i]) == clase_olas(hs)
    lead = {}
    for k, a in sorted(acc.items()):
        lead[str(k)] = {
            'n': a['n'],
            'mae_viento_kn': round(a['ev'] / a['nv'], 1) if a['nv'] else None,
            'sesgo_viento_kn': round(a['bv'] / a['nv'], 1) if a['nv'] else None,
            'acierto_clase_viento': round(a['cv'] / a['nv'], 2) if a['nv'] else None,
            'mae_olas_m': round(a['eh'] / a['nh'], 2) if a['nh'] else None,
            'sesgo_olas_m': round(a['bh'] / a['nh'], 2) if a['nh'] else None,
            'acierto_clase_olas': round(a['ch'] / a['nh'], 2) if a['nh'] else None,
        }
    res = {'actualizado': dt.datetime.utcnow().strftime('%Y-%m-%dT%H:%MZ'), 'boya': 'Dragonera (Puertos del Estado, 2820)',
           'lecturas': len(obs), 'pronosticos_guardados': len(snaps), 'lecturas_viento_cero_ignoradas': zeros,
           'nota': 'sesgo = pronostico - medido. Clases viento: hasta 3 Bft / 4 Bft / 5+ ; olas: <1 / 1-2 / >2 m',
           'lead': lead}
    with open(os.path.join(D, 'resumen.json'), 'w', encoding='utf-8') as fh:
        json.dump(res, fh, ensure_ascii=False, indent=1)
    print(json.dumps(res, ensure_ascii=False)[:600])


if __name__ == '__main__':
    main()
