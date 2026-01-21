from collections import Counter

def mensajes_por_usuario(df):
    contador = Counter(df["usuario"])
    total = df["usuario"].value_counts()
    return contador, total


def mensajes_por_mes(df):
    meses = [
        "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
        "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
    ]

    conteo = df["fecha"].dt.month.value_counts().sort_index()

    return [
        {"mes": meses[i - 1], "count": int(conteo.get(i, 0))}
        for i in range(1, 13)
    ]
def mensajes_por_dia_semana(df):
    dias = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"]

    conteo = df["fecha"].dt.dayofweek.value_counts().sort_index()

    return [
        {"dia_semana": dias[i], "count": int(conteo.get(i, 0))}
        for i in range(7)
    ]
def mensajes_por_hora(df):
    conteo = df["fecha"].dt.hour.value_counts().sort_index()

    return [
        {"hora": h, "count": int(conteo.get(h, 0))}
        for h in range(24)
    ]
from collections import Counter

def usuarios_madrugada(df):
    df_mad = df[df["fecha"].dt.hour < 6]  # 00:00–05:59

    contador = Counter(df_mad["usuario"])

    return [
        {"usuario": u, "count": c}
        for u, c in contador.most_common()
    ]
