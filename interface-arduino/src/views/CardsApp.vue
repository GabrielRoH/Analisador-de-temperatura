<template>
  <div id="cards">
    <SettingsPort></SettingsPort>
    <PanelLeds></PanelLeds>
  </div>
</template>

<script>
import SettingsPort from "@/components/SettingsPort.vue";
import PanelLeds from "@/components/PanelLeds.vue";
export default {
  name: "CardsApp",
  components: {
    SettingsPort,
    PanelLeds,
  },
};
</script>
<style scoped>
#cards {
  width: 100%;
  height: 55vh;
  padding: 2%;

  display: flex;

  background-color: #fff;
  box-sizing: border-box;
}
</style>