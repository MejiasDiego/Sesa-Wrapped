import re
from collections import Counter

# Palabras que cuentan como agradecimiento
PALABRAS_AGRADECIMIENTO = [
    r"gracias",
    r"thank",
    r"thanks"
]

# Compilar regex
PATRON_AGRADECIMIENTO = re.compile(r"|".join(PALABRAS_AGRADECIMIENTO), re.IGNORECASE)

def contar_agradecidos(df):
    """
    Devuelve un Counter con cuántas veces cada usuario ha usado palabras de agradecimiento.
    """
    contador = Counter()

    for _, row in df.iterrows():
        usuario = row["usuario"]
        mensaje = row["mensaje"]

        matches = PATRON_AGRADECIMIENTO.findall(mensaje)
        if matches:
            contador[usuario] += len(matches)

    return contador
