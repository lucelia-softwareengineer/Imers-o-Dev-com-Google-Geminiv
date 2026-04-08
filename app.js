// Executa a busca e monta os resultados.
function pesquisar(){
    // Onde os resultados serão renderizados.
    let section = document.getElementById
    ("resultados-pesquisa");

    // Lê e normaliza o texto digitado.
    let campoPesquisa = document.getElementById("campo-pesquisa").value
    campoPesquisa = campoPesquisa.trim().toLowerCase()

    // Mostra aviso quando a busca está vazia.
    if (campoPesquisa == ""){
        section.innerHTML = "<p>Nenhum resultado encontrado. Você precisa digitar o nome do atleta ou esporte.</p>"
        return
    }

    // Acumula os cards encontrados.
    let resultados = "";
    let nome = "";
    let descricao = "";
    let tags = "";

    // Verifica nome, descrição e tags de cada atleta.
    for (let dado of dados){

        nome = dado.nome.toLowerCase();
        descricao = dado.descricao.toLowerCase();
        tags = Array.isArray(dado.tags) ? dado.tags.join(" ").toLowerCase() : (dado.tags || "").toLowerCase();

        if (!nome.includes(campoPesquisa) && !descricao.includes(campoPesquisa) && !tags.includes(campoPesquisa)){
            continue
        }   

       console.log (!nome.includes(campoPesquisa))

        // Monta o card do resultado.
        resultados += `
    <div class="item-resultado">
        <h2>
            <a href="#" target="_blank">${dado.nome}</a>
        </h2>
        <p class="descricao-meta">Esporte: ${dado.esporte}</p>
        <p class="descricao-meta">${dado.descricao}</p>
        <a href= ${dado.link} target="_blank">Mais informações</a>
    </div>
`    
}

// Mostra mensagem quando nada combina com a busca.
if (!resultados) {
    resultados = "<p>Nenhum resultado encontrado. Você precisa digitar o nome do atleta ou esporte.</p>"

}

// Exibe o resultado final na página.
section.innerHTML = resultados
}

