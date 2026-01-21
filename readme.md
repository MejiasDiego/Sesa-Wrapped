# SESA Wrapped 🎉

**SESA Wrapped** is a web application inspired by *Spotify Wrapped* that analyzes a WhatsApp chat export and generates interactive statistics about the group’s activity over time.

It processes unstructured text data exported from WhatsApp and converts it into structured statistics ready for visualization.

The project combines **data processing with Python** and **frontend visualization** to transform raw chat data into meaningful insights. It was developed as a personal/educational project to practice data analysis, clean code structure, and visual storytelling.

> ⚠️ This repository does **not** contain real chat data. All chat files used for testing are fictional and sanitized.

---

## ✨ Features

From a WhatsApp `chat.txt` export, the application generates:

- 👥 **Most active users** (top talkers)
- 😀 **Most used emojis** (global and per user)
- 🗣️ **“Sesa” mentions** (custom keyword tracking)
- 📍 **Meeting places ranking** (street, house, patio, etc.)
- 📸 **Most multimedia content sent** (images, videos, audio, GIFs, stickers)
- 📅 **Messages per month**
- 📆 **Most active days of the week**
- ⏰ **Most active hours of the day**
- 🌙 **Night activity (00:00–06:00)**
- 🍗 **Mentions of “pollo” / “KFC”**
- 🙏 **Most grateful users (“thanks” counter)**
- 🌅 **Users who most often send the first message of the day**
- 🎧 **Personalized “Wrapped” view per user**

All results are exported to a structured `data.json` file and visualized in the frontend using charts and animated sections.

---

## 🧠 Project Architecture

The project is split into two main parts:

### 🔹 Backend (Python)

- Parses WhatsApp chat exports
- Cleans and structures data using **Pandas**
- Generates statistics using modular analysis scripts
- Exports all results into a single `data.json` file

Main files:
- `parser.py` – WhatsApp chat parser
- `main.py` – Orchestrates data processing
- `generar_json.py` – Generates final JSON output
- `stats_*.py` – Modular statistics logic (emojis, activity, keywords, etc.)

### 🔹 Frontend (HTML, CSS, JavaScript)

- Interactive UI inspired by Spotify Wrapped
- Animated sections and transitions
- Charts rendered with **Chart.js**
- Fully client-side, consumes `data.json`

---

## 🛠️ Technologies Used

### Backend
- Python
- Pandas
- Emoji (Python library)
- Collections / Regex / Datetime

### Frontend
- HTML5
- CSS3
- Bootstrap
- JavaScript (Vanilla)
- Chart.js
- Animate.css

---

## 🚀 How to Run the Project

### 1️⃣ Backend (Python)

Create and activate a virtual environment:

```bash
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

```
Install dependencies:
```bash
pip install -r requirements.txt
```
Place a WhatsApp chat export file in the Python folder. The chat file must follow the standard WhatsApp export format (date, time, user, message).
:
```bash
chat.txt
```
Generate the JSON data:
```bash
python generar_json.py
```
This will create:
```bash
data.json 
```
The generated `data.json` file must be placed inside the `frontend` folder so the frontend can load it correctly.

---

## 👨‍💻 Author

**Diego Mejías Peña**

- 🌐 Portfolio: https://diegomejias.com/
- 💼 LinkedIn: https://www.linkedin.com/in/diegomejiaspe%C3%B1a/
- 🐙 GitHub: https://github.com/MejiasDiego
