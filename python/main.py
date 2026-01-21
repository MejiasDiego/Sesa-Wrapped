from parser import parse_chat
import pandas as pd
from stats_activity import mensajes_por_usuario
from stats_emojis import emojis_totales, emojis_por_usuario, emoji_favorito_por_usuario
from stats_media import contar_multimedia
from stats_sesas import contar_sesas_y_lugares
from stats_pollo import contar_pollo_kfc
from stats_agradecidos import contar_agradecidos
from stats_poleador import contar_poleadores


mensajes = parse_chat("chat.txt")
df = pd.DataFrame(mensajes)

# --- Habladores ---
top10, total = mensajes_por_usuario(df)

# --- Emojis ---
contador_emojis = emojis_totales(df)
emojis_usuario = emojis_por_usuario(df)
emoji_favorito = emoji_favorito_por_usuario(emojis_usuario)

# --- Multimedia ---
multimedia = contar_multimedia(df)

# --- Sesas ---
total_sesas, sesas_usuario, lugares = contar_sesas_y_lugares(df)

# --- Pollo / KFC ---
pollo_kfc = contar_pollo_kfc(df)

# --- Agradecimientos ---
agradecidos = contar_agradecidos(df)

# --- Poleadores ---
poleadores = contar_poleadores(df)
