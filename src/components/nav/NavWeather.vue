<template>
  <section v-if="showWeather" :class="backgroundColorClass" class="nav-weather">
    <h2>Today in Cassis</h2>
    <span class="temperature">{{ temperatureMax }}</span>
    <!-- skips an empty part (e.g. a weather code missing from weatherCodes) so there's no stray separator -->
    <span class="description">
      {{ [weatherDescription, windDescription].filter(Boolean).join(' · ') }}
    </span>
    <img v-if="weatherIcon" :src="weatherIcon" alt="" class="icon" />
  </section>

  <!-- Fallback when the request fails -->
  <section v-else-if="hasError" class="nav-weather fog-200">
    <h2>Today in Cassis</h2>
    <span class="description">Weather unavailable right now</span>
  </section>
</template>

<script setup>
/*************************************************
 *                 I M P O R T S                  *
 *************************************************/
// Components

// Vue
import { ref, watch } from 'vue'

// Axios
import axios from 'axios'

// Data
import { weatherCodes, windGroups } from '@/assets/data/components/weatherData'

// Icons
const icons = import.meta.glob('/src/assets/images/icon-weather-*.svg', {
  eager: true,
  import: 'default',
})

// Refs
const showWeather = ref(false)
const hasError = ref(false)
const temperatureMax = ref('')
const weatherCode = ref(null)
const windSpeed = ref(null)
const backgroundColorClass = ref('')
const weatherDescription = ref('')
const windDescription = ref('')
const weatherIcon = ref('')

async function getWeather() {
  try {
    showWeather.value = false

    const result = await axios.get(
      'https://api.open-meteo.com/v1/forecast?latitude=43.2157&longitude=5.5385&daily=weather_code,temperature_2m_max,wind_speed_10m_max&timezone=Europe/Paris',
    )

    temperatureMax.value =
      Math.round(result.data.daily.temperature_2m_max[0]) +
      result.data.daily_units.temperature_2m_max
    weatherCode.value = result.data.daily.weather_code[0]
    windSpeed.value = result.data.daily.wind_speed_10m_max[0]

    showWeather.value = true
  } catch (error) {
    hasError.value = true
    console.error(error)
  }
}

// maps the weather code to its color class, description and icon (skips codes missing from weatherCodes)
watch(weatherCode, (code) => {
  if (code === null) return
  const weather = weatherCodes.find((c) => c.code === code)
  if (!weather) return
  backgroundColorClass.value = weather.color
  weatherDescription.value = weather.description
  weatherIcon.value = icons[weather.icon]
})

// picks the first wind group whose max is at or above the speed (groups are sorted from calm to strong)
watch(windSpeed, (speed) => {
  if (speed === null) return
  windDescription.value = windGroups.find((g) => speed <= g.max).description
})

// on load
getWeather()
</script>

<style lang="scss" scoped>
.nav-weather {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  gap: 0.5rem;
  padding: 0.75rem;
  border-radius: 8px;
  overflow: hidden;

  h2 {
    @include DMMono-500-Regular;
    font-size: 0.8rem;
    text-transform: uppercase;
    letter-spacing: 0.05rem;
    color: $neutral-700;
    margin: 0;
  }

  .temperature {
    @include Fraunces-400-Regular;
    font-size: 2rem;
    font-weight: 600;
    color: $neutral-900;
  }

  .description {
    @include DMSans-400-Regular;
    font-size: 0.9rem;
    color: $neutral-800;
  }

  .icon {
    position: absolute;
    top: -1.25rem;
    right: -1.25rem;
    transform: scale(1.5);
  }

  &.sun-200 {
    background-color: $sun-200;
  }

  &.cloud-200 {
    background-color: $cloud-200;
  }

  &.fog-200 {
    background-color: $fog-200;
  }

  &.rain-200 {
    background-color: $rain-200;
  }

  &.rain-300 {
    background-color: $rain-300;
  }

  &.snow-200 {
    background-color: $snow-200;
  }

  &.storm-200 {
    background-color: $storm-200;
  }
}
</style>
