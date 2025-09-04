import Vue from 'vue'
import Vuex from 'vuex'
import updateAllSensorSettings from '@/helpers/updateAllSensor'

Vue.use(Vuex)

export default new Vuex.Store({
  state: {
    sensorConfig: {},
    progressBarWidth: 0,
    changeVisibilityLeds: {
      ledRed: false,
      ledYellow: false
    },
    portComSetting: [
      { name: 'COM1', value: 'COM1' },
      { name: 'COM2', value: 'COM2' },
      { name: 'COM3', value: 'COM3' },
      { name: 'COM4', value: 'COM4' },
      { name: 'COM5', value: 'COM5' },
      { name: 'COM6', value: 'COM6' },
      { name: 'COM7', value: 'COM7' },
      { name: 'COM8', value: 'COM8' },
      { name: 'COM9', value: 'COM9' },
      { name: 'COM10', value: 'COM10' },
      { name: 'COM11', value: 'COM11' },
      { name: 'COM12', value: 'COM12' },
      { name: 'COM13', value: 'COM13' },
    ],
    currentPortCOM: '',
  },
  getters: {
    getVisibilityLeds(state) {
      return state.changeVisibilityLeds
    },
    getPortComSetting(state) {
      return state.portComSetting
    },
    getProgressBarWidth(state) {
      return state.progressBarWidth
    },
    getSensorConfig(state) {
      return state.sensorConfig
    }
  },
  mutations: {
    setVisibilityLeds(state, newVisibilitySettings) {
      const led = Object.keys(newVisibilitySettings)
      state.changeVisibilityLeds[led[0]] = !newVisibilitySettings[led[0]]

      const initialConfig = state.sensorConfig

      const triggerLedCommand = state.changeVisibilityLeds

      initialConfig.ledList = triggerLedCommand

      const finalConfigleds = JSON.stringify(initialConfig)
      updateAllSensorSettings(finalConfigleds)
    },
    setComPortSetting(state, COMPort) {

      const allSensorConfig = state.sensorConfig

      allSensorConfig.port = COMPort

      const SensorConfig = JSON.stringify(allSensorConfig)

      updateAllSensorSettings(SensorConfig)
      state.currentPortCOM = allSensorConfig.port
    },
    setProgressBarWidth(state, newWidth) {
      state.progressBarWidth = newWidth
    }
  },
  actions: {
    setVisibilityLeds({ commit }, newVisibilitySettings) {
      commit('setVisibilityLeds', newVisibilitySettings)
    },
    async setComPortSetting({ commit }, COMPort) {
      commit('setComPortSetting', COMPort)
    },
    setProgressBarWidth({ commit }, newWidth) {
      commit('setProgressBarWidth', newWidth)
    }
  },
  modules: {}
})
