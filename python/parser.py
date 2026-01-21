import re
from datetime import datetime

# Patrón típico de WhatsApp (ES)
LINE_REGEX = re.compile(
    r'^(\d{1,2}/\d{1,2}/\d{2,4}), (\d{1,2}:\d{2}) - (.*?): (.*)$'
)

def parse_chat(file_path):
    mensajes = []
    mensaje_actual = None

    with open(file_path, encoding="utf-8") as f:
        for linea in f:
            linea = linea.strip()

            match = LINE_REGEX.match(linea)
            if match:
                fecha_str, hora_str, usuario, texto = match.groups()

                fecha_completa = f"{fecha_str} {hora_str}"

                try:
                    fecha = datetime.strptime(fecha_completa, "%d/%m/%Y %H:%M")
                except ValueError:
                    fecha = datetime.strptime(fecha_completa, "%d/%m/%y %H:%M")

                mensaje_actual = {
                    "fecha": fecha,
                    "usuario": usuario,
                    "mensaje": texto
                }
                mensajes.append(mensaje_actual)
            else:
                # Mensaje multilínea
                if mensaje_actual:
                    mensaje_actual["mensaje"] += " " + linea

    return mensajes
