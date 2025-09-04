<template>
  <div id="app">
    <HeaderApp></HeaderApp>
    <ContentApp></ContentApp>
  </div>
</template>

<script>
import getAllSensorSettings from "./helpers/getAllSensorSettings";
import ContentApp from "./views/ContentApp.vue";
import HeaderApp from "./views/HeaderApp.vue";
export default {
  components: {
    HeaderApp,
    ContentApp,
  },
  async created() {
    this.$store.state.sensorConfig = getAllSensorSettings;
    this.$store.state.currentPortCOM = getAllSensorSettings.port;
    this.$store.state.changeVisibilityLeds = getAllSensorSettings.ledList;
    this.$store.state.progressBarWidth = getAllSensorSettings.sensor.value[0];
  },
};
</script>


<style>
@font-face {
  font-family: "ingame";
  src: url("./assets/font/INGAME.ttf");
}

body {
  font-family: "Helvetica", "sans-serif";
  margin: 0;
  padding: 0;
  background-color: #161618;
}

h2 {
  padding: 0;
  margin: 0;
  font-weight: bold;
  color: #fff;
  margin-bottom: 2%;
}

#panel-leds,
#settings {
  width: 49%;
  height: 47vh;
  background-color: #585859;
  border-radius: 10px;
}
</style>
