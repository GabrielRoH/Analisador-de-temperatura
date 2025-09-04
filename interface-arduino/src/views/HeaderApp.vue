<template>
  <header class="header">
    <span class="mainTitle">Projeto Arduino</span>
  </header>
</template>

<script>
export default {
  name: "HeaderApp",
  components: {},
};
</script>

<style scoped>
.header {
  width: 100%;
  height: 13vh;
  display: flex;
  justify-content: center;
  align-items: center;
  font-family: "ingame";
  background-color: #000;
}

.mainTitle {
  font-size: 48px;
}

span {
  margin: 0;
  padding: 0;
  color: #fff;
}
</style>
