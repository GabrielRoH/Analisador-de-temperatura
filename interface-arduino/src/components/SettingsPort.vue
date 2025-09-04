<template>
  <div id="settings">
    <h2>Escolha a porta de comunicação:</h2>
    <select
      name="port"
      id="port"
      v-model="$store.state.currentPortCOM"
      @change="setComPortSetting($store.state.currentPortCOM)"
    >
      <option
        v-for="option in this.$store.getters.getPortComSetting"
        :key="option.name"
        :value="option.value"
      >
        {{ option.name }}
      </option>
      >
    </select>
  </div>
</template>

<script>
import { mapActions } from "vuex";
export default {
  name: "DisplayPot",
  computed: {},
  methods: {
    ...mapActions(["setComPortSetting"]),
  },
};
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped>
#settings {
  box-sizing: border-box;
  padding: 3%;
}

select {
  width: 65%;
}
</style>
