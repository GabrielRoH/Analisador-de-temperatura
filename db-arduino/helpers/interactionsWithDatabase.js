/* Interações com o "Banco de dados"  */

// Receber informações do banco
async function receiveData(url) {

    const response = await fetch(url, { method: 'GET' })
        .then(response => response.json())

    return response
}

// Salvar informações no banco
function sendData(url, body) {


    const options = {
        method: "POST",
        headers: {
            "Content-type": "application/json",
        },
        body,
    }

    console.log(options)

    return fetch(url, options)
        .then(T => T.json())
        .catch(e => console.log(e))

}

// Atualizar sensor no banco
function updateData(url, newData) {

    const options = {
        method: "PUT",
        headers: {
            "Content-type": "application/json",
        },
        body: newData
    }

    fetch(url + '/1', options)
        .then(response => {
            if (!response.ok) {
                throw new Error('Falha ao atualizar os dados do sensor');
            }
            return response.json();
        })
        .then(data => {
            console.log('Novos dados enviados com sucesso:', data);
        })
        .catch(error => {
            console.error('Erro ao atualizar os dados:', error);
        });
}

module.exports = { receiveData, sendData, updateData }
