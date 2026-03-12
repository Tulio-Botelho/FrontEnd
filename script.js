let elementos = document.querySelectorAll(".elemento")

let card = document.getElementById("card")

let nome = document.getElementById("nome")
let numero = document.getElementById("numero")
let categoria = document.getElementById("categoria")
let massa = document.getElementById("massa")

elementos.forEach(el => {

el.addEventListener("click", () => {

elementos.forEach(e=>{
e.classList.remove("ativo")
e.classList.remove("destacado")
})


el.classList.add("ativo")

let classe = el.classList[2]

document.querySelectorAll("." + classe).forEach(e=>{
e.classList.add("destacado")
})

nome.innerText = el.dataset.nome
numero.innerText = "Número atômico: " + el.dataset.numero
categoria.innerText = "Categoria: " + el.dataset.categoria
massa.innerText = "Massa: " + el.dataset.massa

card.className = ""
card.classList.add(classe)
card.classList.add("ativo")

})

})

function fecharCard(){
card.classList.remove("ativo")

elementos.forEach(e=>{
e.classList.remove("ativo")
e.classList.remove("destacado")
})
}

document.addEventListener("click", function(event){

let clicouNoCard = card.contains(event.target)
let clicouNoElemento = event.target.closest(".elemento")

if(!clicouNoCard && !clicouNoElemento){
fecharCard()
}

})