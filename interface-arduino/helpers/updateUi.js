// Função para buscar os dados
async function fetchData() {
    const response = await fetch('dados.json');
    const data = await response.json();
    return data;
}

// Função para atualizar a interface
function updateUI(data) {
    const elemento = document.getElementById('meuElemento');
    elemento.textContent = data.mensagem;
}

// Atualiza os dados a cada 5 segundos
setInterval(async () => {
    const dados = await fetchData();
    updateUI(dados);
}, 5000);