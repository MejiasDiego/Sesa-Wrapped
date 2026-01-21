from collections import Counter
import unicodedata

# Palabras clave (minúsculas)
PALABRAS_SESA = ["sesa"]  # SESAS normales
PALABRAS_CAFETERIA = ["granier", "fargo"]  # normalizamos acento a "fargo"
PALABRAS_CASA_ARIEL = ["casa de ariel", "casa ariel"]
PALABRAS_CASA_HELENA = ["patio"]

# Función para normalizar acentos
def normalizar(texto):
    return ''.join(
        c for c in unicodedata.normalize('NFD', texto)
        if unicodedata.category(c) != 'Mn'
    ).lower()

def contar_sesas_y_lugares(df):
    total_sesas = 0
    sesas_usuario = Counter()
    lugares = Counter()

    dias_total = {}    # {(fecha, palabra): contado para total}
    dias_usuario = {}  # {(usuario, palabra, fecha): contado para usuario}

    for _, fila in df.iterrows():
        fecha = fila["fecha"].date()
        usuario = fila["usuario"]
        mensaje = normalizar(fila["mensaje"])

        if fecha not in dias_total:
            dias_total[fecha] = set()
        if usuario not in dias_usuario:
            dias_usuario[usuario] = set()

        # SESAS normales (Pueblo)
        for palabra in PALABRAS_SESA:
            if palabra in mensaje:
                if (usuario, palabra, fecha) not in dias_usuario[usuario]:
                    sesas_usuario[usuario] += 1
                    dias_usuario[usuario].add((usuario, palabra, fecha))
                if (palabra, fecha) not in dias_total[fecha]:
                    total_sesas += 1
                    dias_total[fecha].add((palabra, fecha))
                    lugares["Pueblo"] += 1

        # SESAS casas
        for palabras, lugar_nombre in [(PALABRAS_CASA_ARIEL, "Casa Ariel"), (PALABRAS_CASA_HELENA, "Casa Helena")]:
            for p in palabras:
                if p in mensaje:
                    if (p, fecha) not in dias_total[fecha]:
                        total_sesas += 1
                        dias_total[fecha].add((p, fecha))
                        lugares[lugar_nombre] += 1
                        if (usuario, p, fecha) not in dias_usuario[usuario]:
                            sesas_usuario[usuario] += 1
                            dias_usuario[usuario].add((usuario, p, fecha))

        # SESAS cafetería
        for p in PALABRAS_CAFETERIA:
            if p in mensaje:
                if (p, fecha) not in dias_total[fecha]:
                    total_sesas += 1
                    dias_total[fecha].add((p, fecha))
                    # Ranking individual: primera persona del día que dice la palabra
                    if (usuario, p, fecha) not in dias_usuario[usuario]:
                        sesas_usuario[usuario] += 1
                        dias_usuario[usuario].add((usuario, p, fecha))

    # Normalizamos nombres de cafetería para mostrar con tilde
    lugares_corregidos = Counter()
    for lugar, count in lugares.items():
        if lugar == "fargo":
            lugares_corregidos["Fargó"] = count
        else:
            lugares_corregidos[lugar] = count

    return total_sesas, sesas_usuario, lugares_corregidos
