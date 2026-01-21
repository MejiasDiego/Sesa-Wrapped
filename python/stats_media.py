from collections import Counter

# Palabras clave para detectar cualquier multimedia en catalán (en minúsculas)
PALABRAS_MULTIMEDIA = [
    "<fitxers multimèdia omesos>",
    "<nota de vídeo omesa>"
]

def contar_multimedia(df):
    """
    Devuelve un diccionario con conteos por usuario de todos los mensajes multimedia.
    """
    multimedia = Counter()

    for _, fila in df.iterrows():
        mensaje = fila["mensaje"].lower()  # se convierte a minúsculas
        usuario = fila["usuario"]

        if any(p in mensaje for p in PALABRAS_MULTIMEDIA):
            multimedia[usuario] += 1

    return multimedia
