import emoji
from collections import Counter

# Modificadores de tono de piel Unicode
SKIN_TONES = {
    "\U0001F3FB",
    "\U0001F3FC",
    "\U0001F3FD",
    "\U0001F3FE",
    "\U0001F3FF",
}

def extraer_emojis(texto):
    emojis = []
    for c in texto:
        if c in emoji.EMOJI_DATA and c not in SKIN_TONES:
            emojis.append(c)
    return emojis

def emojis_totales(df):
    contador = Counter()

    for mensaje in df["mensaje"]:
        contador.update(extraer_emojis(mensaje))

    return contador

def emojis_por_usuario(df):
    resultado = {}

    for usuario, mensajes in df.groupby("usuario"):
        contador = Counter()
        for mensaje in mensajes["mensaje"]:
            contador.update(extraer_emojis(mensaje))
        resultado[usuario] = contador

    return resultado

def emoji_favorito_por_usuario(emojis_usuario):
    favoritos = []
    for usuario, contador in emojis_usuario.items():
        if len(contador) == 0:
            continue
        emoji_char, count = contador.most_common(1)[0]
        favoritos.append({
            "usuario": usuario,
            "emoji": emoji_char,
            "count": count
        })
    return favoritos
