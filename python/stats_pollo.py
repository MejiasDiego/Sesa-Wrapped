from collections import Counter
import unicodedata

def normalizar(texto):
    return ''.join(
        c for c in unicodedata.normalize('NFD', texto)
        if unicodedata.category(c) != 'Mn'
    ).lower()

def contar_pollo_kfc(df):
    contador = Counter()
    for _, fila in df.iterrows():
        usuario = fila["usuario"]
        mensaje = normalizar(fila["mensaje"])
        if "pollo" in mensaje or "kfc" in mensaje:
            contador[usuario] += 1
    return contador
