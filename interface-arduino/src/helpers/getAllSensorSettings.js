const getAllSensorSettings = await fetch(
    "http://localhost:5000/api/sensorInput",
    { method: "GET" }
).then((response) => response.json());

export default getAllSensorSettings[0]