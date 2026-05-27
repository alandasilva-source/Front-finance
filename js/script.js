import ApiConnection from "./api.js";

const api = new ApiConnection();

const button = document.querySelector("#entrada");

button.addEventListener('click', async() => {
    const inputData = document.querySelector("#input-data");
    const inputTitulo = document.querySelector("#input-Titulo");
    const inputValor = document.querySelector("#input-Valor");
    const inputTipoGasto = document.querySelector("#input-tipoGasto");

    const data = inputData.value;
    const titulo = inputTitulo.value;
    const valor = inputValor.value;
    const tipoGasto = inputTipoGasto.value.toLowerCase();

    if (data != "" && titulo != "" && tipoGasto != "") {
        const container = {
            data: data,
            title: titulo,
            valor: valor,
            tipoValor: tipoGasto    
        };
        await api.cadastraResultados(container)
    
        const resultados = await api.listarItens();
        exibir(resultados);
    
        inputData.value = "";
        inputTitulo.value = "";
        inputValor.value = "";
        inputTipoGasto.value = "";
    }else{
        alert("Preencha todos os campos!")
    }
})

async function exibir() {
    
    const tabela = document.querySelector("#tabela-score tbody");
    tabela.innerHTML = "";

    const dados = await api.listarItens();

    dados.forEach(container => {
        const tr = document.createElement("tr");

        const tdData = document.createElement("td");
        tdData.textContent = container.data;

        const tdTitulo = document.createElement("td");
        tdTitulo.textContent = container.title;

        const tdValor = document.createElement("td");
        tdValor.textContent = container.valor;

        const tdTipoGasto = document.createElement("td");
        tdTipoGasto.textContent = container.tipoValor;

        const tdExcluir = document.createElement("td");
        tdExcluir.appendChild(criarButton(container.id))

        const bntAtualizar = document.createElement("td");
        bntAtualizar.appendChild(criarButtonAtualizar(container.id))

        tr.appendChild(tdData);
        tr.appendChild(tdTitulo);
        tr.appendChild(tdValor);
        tr.appendChild(tdTipoGasto);
        tr.appendChild(tdExcluir);
        tr.appendChild(bntAtualizar);

        const tbody = document.querySelector("tbody")
        tbody.appendChild(tr)
    });

    const titleGol = document.querySelector("#Gol #valor-gasto");
    titleGol.innerHTML = "0";
    
    const titleAssistencia = document.querySelector("#Assis #valor-ganhos");
    titleAssistencia.innerHTML = "0";
    
    const titleJogo = document.querySelector("#jogos #valor-saldo");
    titleJogo.innerHTML = "";
    
    var valorApresentado = "gastos";
    const dadoGol = await api.totalNumeros(valorApresentado);
    titleGol.innerHTML = dadoGol.count; // Certifique-se de acessar a propriedade correta
    
    valorApresentado = "ganhos";
    const dadoAssis = await api.totalNumeros(valorApresentado);
    titleAssistencia.innerHTML = dadoAssis.count; // Certifique-se de acessar a propriedade correta
    
    valorApresentado = "valorTotal";
    const dadoJogo = await api.totalNumeros(valorApresentado);
    titleJogo.innerHTML = dadoJogo.count

}

function criarButton(id){
    const bnt = document.createElement("button")

    bnt.innerText = "Remover";

    bnt.addEventListener("click", async() => {

        await api.deletarInfo(id)

        exibir()
    })
    return bnt;
}

function criarButtonAtualizar(id){
    const bntAtualizar = document.createElement("button")

    bntAtualizar.innerText = "Atualizar";

    bntAtualizar.classList.add("atual")

    bntAtualizar.addEventListener("click", async() => {

    const modal = document.getElementById("janela-atualizar");

    modal.classList.add("abrir")

    modal.addEventListener("click", (e) => {
        if(e.target.id == 'sair' || e.target.id == 'janela-atualizar'){
            modal.classList.remove("abrir")
        }
    })

        pegarValores(id)

    })
    return bntAtualizar;
}

function pegarValores(id) {
    const concluir = document.querySelector(".concluir")

    concluir.addEventListener("click", async() => {

        const inputDataNovo = document.querySelector("#input-data-atualizado");
        const inputTituloNovo = document.querySelector("#input-Titulo-atualizado");
        const inputValorNovo = document.querySelector("#input-Valor-atualizado");
        const inputTipoGastoNovo = document.querySelector("#input-tipoGasto-atualizado");

        const dataAtualizado = inputDataNovo.value;
        const tituloAtualizado = inputTituloNovo.value;
        const valorAtualizado = inputValorNovo.value;
        const tipoGastoAtualizado = inputTipoGastoNovo.value;

        if (dataAtualizado != "" && tituloAtualizado != "" && tipoGastoAtualizado != "") {
            const novaLinha = {
                data: dataAtualizado,
                title: tituloAtualizado,
                valor: valorAtualizado,
                tipoValor: tipoGastoAtualizado
            };
    
            console.log(id, novaLinha)
            await api.atualizarLinha(id, novaLinha);
    
            inputDataNovo.value = "";
            inputTituloNovo.value = "";
            inputValorNovo.value = "";
            inputTipoGastoNovo.value = "";
    
            exibir()

            alert("Atualizações feitas!")
        }else{
            alert("Preencha todos os campos!")
        }


    }, { once: true })

    exibir()
}

exibir();
