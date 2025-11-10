function LightMode() {
    let background = document.body

    background.classList.toggle("lightmode")
}

function Modal() {
    let modal = document.getElementById("modal")

    modal.style.opacity = 1
    modal.style.zIndex = 1

    form.style.zIndex = 2
}

function ModalClose() {
    let modal = document.getElementById("modal")

    modal.style.opacity = 0
    modal.style.zIndex = -2

    form.style.zIndex = -1
}

let telefone = document.getElementById("telefone")

function masktelefone(){
    let telefone = document.getElementById("telefone").value
    document.getElementById("telefone").value = telefone

    if (telefone[0]!="("){
        if (telefone[0]!= undefined)
        {
            document.getElementById("telefone").value = telefone.slice(0,0) + "(" + telefone[0]
        }
    }

    if (telefone[3]!=")"){
        if (telefone[3]!= undefined)
        {
            document.getElementById("telefone").value = telefone.slice(0,3) + ")" + telefone[3]
        }
    }

    if (telefone[4]!=" "){
        if (telefone[4]!= undefined)
        {
            document.getElementById("telefone").value = telefone.slice(0,4) + " " + telefone[4]
        }
    }

    if (telefone[6]!=" "){
        if (telefone[6]!= undefined)
        {
            document.getElementById("telefone").value = telefone.slice(0,6) + " " + telefone[6]
        }
    }

    if (telefone[11]!="-"){
        if (telefone[11]!= undefined)
        {
            document.getElementById("telefone").value = telefone.slice(0,11) + "-" + telefone[11]
        }
    }
}

let cpf = document.getElementById("cpf")

function maskcpf(){
    let cpf = document.getElementById("cpf").value
    document.getElementById("cpf").value = cpf

    if (cpf[3]!="."){
        if (cpf[3]!= undefined)
        {
            document.getElementById("cpf").value = cpf.slice(0,3) + "." + cpf[3]
        }
    }

    if (cpf[7]!="."){
        if (cpf[7]!= undefined)
        {
            document.getElementById("cpf").value = cpf.slice(0,7) + "." + cpf[7]
        }
    }

    if (cpf[11]!="-"){
        if (cpf[11]!= undefined)
        {
            document.getElementById("cpf").value = cpf.slice(0,11) + "-" + cpf[11]
        }
    }
}

let rg = document.getElementById("rg")

function maskrg(){
    let rg = document.getElementById("rg").value
    document.getElementById("rg").value = rg

    if (rg[2]!="."){
        if (rg[2]!= undefined)
        {
            document.getElementById("rg").value = rg.slice(0,2) + "." + rg[2]
        }
    }

    if (rg[6]!="."){
        if (rg[6]!= undefined)
        {
            document.getElementById("rg").value = rg.slice(0,6) + "." + rg[6]
        }
    }

    if (rg[10]!="-"){
        if (rg[10]!= undefined)
        {
            document.getElementById("rg").value = rg.slice(0,10) + "-" + rg[10]
        }
    }
}

function memory(){
    let gridnome = document.getElementById("gridnome");
}