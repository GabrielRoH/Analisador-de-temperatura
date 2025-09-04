export default function updateAllSensorSettings(SensorConfig) {

    const options = {
        method: "PUT",
        headers: {
            "Content-type": "application/json",
        },
        body: SensorConfig
    }

    fetch('http://localhost:5000/api/sensorInput' + '/1', options)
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
