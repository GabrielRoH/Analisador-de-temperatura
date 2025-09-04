const { SerialPort, ReadlineParser } = require('serialport')

const port = new SerialPort({
    path: 'COM7',
    baudRate: 9600
})

function onLedRed() {
    port.write('A')
    console.log('Ligar Led Vermelho')
}

function offLedRed() {
    port.write('B')
    console.log('Desligar Led Vermelho')

}

function onLedYellow() {
    port.write('C')
    console.log('Ligar Led Amarelo')
}

function offLedYellow() {
    port.write('D')
    console.log('Desligar Led Amarelo')
}

const readingData = []

const addToArray = number => {
    if (readingData.length > 0) {
        if (readingData[0] != number) {
            readingData[0] = number
        }
    } else {
        readingData.push(parseFloat(number))
    }
    console.log('Dentro: ')
    console.log(readingData)

    return readingData
}

const analogInput = {
    value: 0,
    name: 'Potenciômetro'
}


const parser = port.pipe(new ReadlineParser({ delimiter: '\r\n' }))

parser.on('data', function (data) {
    const newValue = data
    const convertToPercentage = (data / 1023) * 100
    analogInput.value = addToArray(convertToPercentage)
    console.log('DataD:', newValue)
})


module.exports = { onLedRed, offLedRed, onLedYellow, offLedYellow, analogInput }

