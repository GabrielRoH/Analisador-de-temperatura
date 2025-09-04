/* Módulos necessarios */
const express = require('express')
const cors = require("cors")
const jsonServer = require('json-server')
const { toogleLedRed, toogleLedYellow, parser } = require('./helpers/serialport')
const { receiveData, sendData, updateData } = require('./helpers/interactionsWithDatabase')
const getState = require('./helpers/state')

/* Variáveis de confiduração */
const expressPort = 5000
const url = `http://localhost:${expressPort}/api/sensorInput`

/* Inicialização do app */
const app = express()

/* Middlewares */

// Configuração do CORS para permitir requisições de http://localhost:3000
app.use(cors({
    origin: 'http://localhost:8080',
    methods: ['GET', 'POST', 'PUT'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));


// Faz a leitura da entrada analogica que vem do arduino
async function readAnalogInput(parser) {

    const state = await getState()

    /* Tratamento de dados analogicos */
    const readingData = []

    const addToArray = number => {
        if (readingData.length > 0) {
            if (readingData[0] != number) {
                readingData[0] = number
            }
        } else {
            readingData.push(parseFloat(number))
        }
        return readingData
    }

    const analogInput = {
        value: 0,
        name: 'Potenciômetro'
    }

    parser.on('data', function (data) {
        const newValue = data
        const convertToPercentage = Math.ceil((newValue / 1023) * 100)
        analogInput.value = addToArray(convertToPercentage)
        getSensorData(analogInput, state ? state.port : 'COM7')
    })
}

function getSensorData(analogInput, comPort) {

    const configInputs = {
        port: comPort,
        sensor: analogInput,
        ledList: {
            ledRed: false,
            ledYellow: false
        }
    }

    checkDataChanges(configInputs)

}

async function checkDataChanges(configInputs) {

    const dataCurrent = await receiveData(url)
    const state = await getState()
    const data = JSON.stringify(configInputs)

    if (dataCurrent.length === 0) {
        sendData(url, data)
        console.log('Banco de dados em branco, enviando primeiro registro...')
    }

    if (dataCurrent.length >= 1) {
        if (state.sensor.value[0] != configInputs.sensor.value[0]) {
            const newData = configInputs
            const parseJson = JSON.stringify(newData)
            updateData(url, parseJson)
        }

        if (state.ledList.ledRed) {
            toogleLedRed(state)
        }

        if (state.ledList.ledYellow) {
            toogleLedYellow(state)
        }
    }

}

/* Iniciar a cadeia de funções */
readAnalogInput(parser)

// Adicionando servidor json para servir de banco de dados
app.use('/api', jsonServer.router('db.json'));

// Porta onde vamos rodar o serviço do express
app.listen(expressPort, () => {
    console.log(`App rodando na porta:${expressPort}`)
})





