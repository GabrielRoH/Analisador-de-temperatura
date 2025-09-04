<template>
  <div id="display">
    <h2>Potenciometro</h2>
    <div id="progress-bar-frame">
      <p>{{ getProgressBarWidth }}%</p>
      <div
        id="progress-bar-bg"
        :style="{ width: getProgressBarWidth + '%' }"
      ></div>
    </div>
  </div>
</template>

<script>
import { mapGetters, mapActions } from "vuex";
export default {
  name: "DisplayPot",
  computed: {
    ...mapGetters(["getProgressBarWidth", "getSensorConfig"]),
  },
  methods: {
    ...mapActions(["setProgressBarWidth"]),
    checkChangeProgressBarWidth() {
      setInterval(async () => {
        const allSensorConfig = await fetch(
          "http://localhost:5000/api/sensorInput",
          { method: "GET" }
        ).then((response) => response.json());
        const sensorConfig = allSensorConfig[0];
        if (
          sensorConfig.sensor.value[0] != this.getSensorConfig.sensor.value[0]
        ) {
          this.setProgressBarWidth(sensorConfig.sensor.value[0]);
        }
      }, 2000);
    },
  },
  created() {
    this.checkChangeProgressBarWidth();
  },
};
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped>
#display {
  width: 100%;
  height: 25vh;
  display: flex;

  background-color: #585859;

  flex-direction: column;

  justify-content: center;
  align-items: center;
}

#progress-bar-frame {
  width: 90%;
  height: 5vh;
  border: 2px solid #fff;
  text-align: center;
  position: relative;
  padding: 0;
  margin: 0;
  font-weight: bold;
}

#progress-bar-frame p {
  margin: 0;
  padding: 0;
  position: absolute;
  top: 25%;
  left: 50%;
  color: #fff;
}

#progress-bar-bg {
  height: 100%;
  background-color: green;
}
</style>
