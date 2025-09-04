<template>
  <div id="panel-leds">
    <a
      @click="setVisibilityLeds({ ledRed: false })"
      v-if="!getVisibilityLeds.ledRed"
      class="ledRed one"
    >
      <img src="../assets/img/led.png" />
    </a>
    <a
      v-if="getVisibilityLeds.ledRed"
      @click="setVisibilityLeds({ ledRed: true })"
      class="ledRed two"
    >
      <img src="../assets/img/ledRed.png" />
    </a>
    <a
      @click="setVisibilityLeds({ ledYellow: false })"
      v-if="!getVisibilityLeds.ledYellow"
      class="ledYellow three"
    >
      <img src="../assets/img/led.png" />
    </a>
    <a
      v-if="getVisibilityLeds.ledYellow"
      class="ledYellow four"
      @click="setVisibilityLeds({ ledYellow: true })"
    >
      <img src="../assets/img/ledYellow.png" />
    </a>
  </div>
</template>

<script>
import { mapActions, mapGetters } from "vuex";
export default {
  name: "PanelLeds",
  computed: {
    ...mapGetters(["getVisibilityLeds"]),
  },
  methods: {
    ...mapActions(["setVisibilityLeds"]),
  },
  created() {},
};
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped>
#panel-leds {
  margin-left: 2%;
  padding: 0;

  display: flex;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;

  position: relative;
}

a {
  border-radius: 20px;
  border: none;
  cursor: pointer;
  font-size: 30px;
  font-weight: bold;
  padding: 30px 15px;
  text-decoration: none;
  float: left;
}

.ledRed,
.ledYellow {
  background-color: #f2f2f2;
}

.one,
.two,
.three,
.four {
  position: absolute;
}

.one,
.two {
  top: 28.5%;
  left: 24%;
}

.three,
.four {
  top: 28.5%;
  left: 54%;
}

.ledRed:hover,
.ledYellow:hover {
  border: 2px solid #000;
}

img {
  width: 100px;
  height: 70px;
}
</style>
