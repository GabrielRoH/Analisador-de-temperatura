/* Módulos necessarios */
const { SerialPort, ReadlineParser } = require('serialport')

const port = new SerialPort({
    path: 'COM3',
    baudRate: 9600
})

const parser = port.pipe(new ReadlineParser({ delimiter: '\r\n' }))

/* Configuração da porta serial a se utilizar */
async function toogleLedRed(state) {

    const status = state.ledList.ledRed

    status ? console.log('Ligar Led Vermelho') : console.log('Desligar Led Vermelho')
    status ? port.write('A') : port.write('B')
}

async function toogleLedYellow(state) {

    const status = state.ledList.ledYellow

    status ? console.log('Ligar Led Amarelo') : console.log('Desligar Led Amarelo')
    status ? port.write('C') : port.write('D')
}

module.exports = { toogleLedRed, toogleLedYellow, parser }

