/* Variáveis de confiduração */
const expressPort = 5000
const url = `http://localhost:${expressPort}/api/sensorInput`

/* Módulos necessarios */
const { receiveData, sendData, updateData } = require('./interactionsWithDatabase')

async function getState() {
    const dataCurrent = await receiveData(url)
    const state = dataCurrent[0]

    return state
}

module.exports = getState