function mudarForma() {
    let divForma = document.getElementById("forma");
    let botao = document.getElementById("btn-forma");

    if (divForma.style.borderRadius === "50%") {
        divForma.style.borderRadius = "0%";
        botao.innerText = "Retornar forma original";
    } else {
        divForma.style.borderRadius = "50%";
        botao.innerText = "Mudar forma";
    }
}
