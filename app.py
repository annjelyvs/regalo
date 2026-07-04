from flask import Flask, render_template

app = Flask(__name__)

# ==========================
# INICIO
# ==========================

@app.route("/")
def index():
    return render_template("index.html")


# ==========================
# MENÚ PRINCIPAL
# ==========================

@app.route("/menu")
def menu():
    return render_template("menu.html")


# ==========================
# CARTAS
# ==========================

@app.route("/cartas")
def cartas():
    return render_template("cartas.html")


# ==========================
# RECUERDOS
# ==========================

@app.route("/recuerdos")
def recuerdos():
    return render_template("recuerdos.html")


# ==========================
# MENSAJE FINAL
# ==========================

@app.route("/galaxia")
def galaxia():
    return render_template("galaxia.html")


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=10000)