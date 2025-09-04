<template>
  <div class="container">
    <DisplayPot></DisplayPot>
    <CardsApp></CardsApp>
  </div>
</template>

<script>
import DisplayPot from "@/components/DisplayPot.vue";
import CardsApp from "@/views/CardsApp.vue";
export default {
  name: "ContentApp",
  components: {
    DisplayPot,
    CardsApp,
  },
};
</script>
<style scoped>
.container {
  display: flex;

  flex-direction: column;

  justify-content: center;
  align-items: center;
}
</style>