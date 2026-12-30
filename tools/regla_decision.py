#!/usr/bin/env python3
"""Regla de decision de HALCON: unica fuente de verdad para SALIR / PRECAUCION / NO_SALIR.
Criterio (el de Rafael):
  - 0-2 Bft: SALIR (si las rachas llegan a 4 Bft o mas: PRECAUCION, criterio prudente anadido)
  - 3 Bft: PRECAUCION (rachas hasta 4); con rachas de 5 Bft o mas: NO_SALIR
  - 4 Bft o mas: NO_SALIR
  - olas mayores de 2,0 m: como minimo PRECAUCION; de 2,5 m o mas: NO_SALIR
Se aplica siempre la mas restrictiva."""
ORDEN = {'SALIR': 0, 'PRECAUCION': 1, 'NO_SALIR': 2}
NOMBRE = {v: k for k, v in ORDEN.items()}


def num(v):
    try:
        return float(str(v).replace(',', '.'))
    except (TypeError, ValueError):
        return None


def decidir(bft, racha_bft, olas):
    """Devuelve (decision, motivo). Si falta el viento no decide (None)."""
    bft, racha_bft, olas = num(bft), num(racha_bft), num(olas)
    if bft is None:
        return None, 'sin dato de viento'
    m = []
    if bft >= 4:
        n = 2; m.append('viento %g Bft (4 o mas)' % bft)
    elif bft >= 3:
        if racha_bft is not None and racha_bft >= 5:
            n = 2; m.append('3 Bft con rachas de %g Bft' % racha_bft)
        else:
            n = 1; m.append('3 Bft')
    else:
        if racha_bft is not None and racha_bft >= 4:
            n = 1; m.append('viento %g Bft con rachas de %g Bft' % (bft, racha_bft))
        else:
            n = 0; m.append('viento %g Bft' % bft)
    if olas is not None:
        if olas >= 2.5 and n < 2:
            n = 2; m.append('olas de %.2f m (2,5 o mas)' % olas)
        elif olas > 2.0 and n < 1:
            n = 1; m.append('olas de %.2f m (mas de 2,0)' % olas)
    return NOMBRE[n], '; '.join(m)
