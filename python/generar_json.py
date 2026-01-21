import json

from main import (
    top10,
    contador_emojis,
    sesas_usuario,
    multimedia,
    lugares,
    pollo_kfc,
    df,
    emoji_favorito,
    agradecidos,
    poleadores,
)

from stats_activity import (
    mensajes_por_mes,
    mensajes_por_dia_semana,
    mensajes_por_hora,
    usuarios_madrugada
)

EXCLUIR = ["Meta AI"]

# --- TOP Habladores ---
top_habladores = [
    {"usuario": u, "count": c}
    for u, c in top10.items() if u not in EXCLUIR
]

mensajes_totales = sum(c["count"] for c in top_habladores)

# --- Emojis totales ---
emojis_totales = [
    {"emoji": e, "count": c}
    for e, c in contador_emojis.most_common(10)
]

# --- Emoji favorito por usuario ---
emoji_favorito_json = [
    {"usuario": x["usuario"], "emoji": x["emoji"], "count": x["count"]}
    for x in emoji_favorito
    if x["usuario"] not in EXCLUIR
]

# --- Seseros ---
top_seseros = [
    {"usuario": u, "count": c}
    for u, c in sesas_usuario.most_common(10) if u not in EXCLUIR
]

# --- Multimedia ---
top_multimedia = [
    {"usuario": u, "count": c}
    for u, c in multimedia.most_common(10) if u not in EXCLUIR
]

# --- Lugares ---
ranking_lugares = [
    {"lugar": l, "count": c}
    for l, c in lugares.most_common()
]

# --- Pollo / KFC ---
top_pollo_kfc = [
    {"usuario": u, "count": c}
    for u, c in pollo_kfc.most_common(10) if u not in EXCLUIR
]


# --- Agradecimientos ---
top_agradecidos = [
    {"usuario": u, "count": c}
    for u, c in agradecidos.most_common(10)
    if u not in EXCLUIR
]

# --- Poleadores ---
top_poleadores = [
    {"usuario": u, "count": c}
    for u, c in poleadores.most_common(10)
    if u not in EXCLUIR
]


# --- Nuevas estadísticas ---
mensajes_mes = mensajes_por_mes(df)
mensajes_semana = mensajes_por_dia_semana(df)
mensajes_hora = mensajes_por_hora(df)
madrugada = usuarios_madrugada(df)

# --- JSON final ---
data = {
    "mensajes_totales": mensajes_totales,
    "top_habladores": top_habladores,
    "emojis_totales": emojis_totales,
    "emoji_favorito": emoji_favorito_json,
    "top_seseros": top_seseros,
    "top_multimedia": top_multimedia,
    "ranking_lugares": ranking_lugares,
    "top_pollo_kfc": top_pollo_kfc,
    "mensajes_por_mes": mensajes_mes,
    "mensajes_por_dia_semana": mensajes_semana,
    "mensajes_por_hora": mensajes_hora,
    "usuarios_madrugada": madrugada,
    "top_agradecidos": top_agradecidos,
    "top_poleadores": top_poleadores,

}

with open("data.json", "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print("data.json generado correctamente")
