function inserirTitulo() {
    let textoDigitado = document.getElementById("txt-titulo").value;
    document.getElementById("titulo").innerText = textoDigitado;
    document.getElementById("titulo").style.color = "blue";
}
