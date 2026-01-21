from collections import Counter

def contar_poleadores(df):
    """
    Cuenta cuántas veces cada usuario ha enviado el primer mensaje del día.
    """
    # Ordenar por fecha para asegurar cronología
    df_sorted = df.sort_values("fecha")

    # Agrupar por día y obtener el primer mensaje de cada día
    primeros = df_sorted.groupby(df_sorted["fecha"].dt.date).first()

    # Contar cuántas veces cada usuario aparece como primero
    contador = Counter(primeros["usuario"])

    return contador
