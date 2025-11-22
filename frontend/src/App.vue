<template>
  <div id="app">
    <h1>Load Testing Client</h1>
    <div>
      <label>Number of requests: </label>
      <input v-model.number="requestsCount" type="number" min="1" />
    </div>
    <div>
      <label>Delay between requests (ms): </label>
      <input v-model.number="delayMs" type="number" min="0" />
    </div>
    <button @click="startLoadTest" :disabled="loading">Start Load Test</button>
    <div v-if="loading" class="results">
      <p>Requests sent: {{ sent }}</p>
      <p>Success: {{ success }}</p>
      <p>Errors: {{ errors }}</p>
      <p>Elapsed: {{ elapsed }}s</p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const requestsCount = ref(100);
const delayMs = ref(100);
const sent = ref(0);
const success = ref(0);
const errors = ref(0);
const loading = ref(false);
const startTime = ref(null);
const elapsed = ref(0);

let timer;

const startLoadTest = async () => {
  loading.value = true;
  sent.value = 0;
  success.value = 0;
  errors.value = 0;
  startTime.value = Date.now();

  const interval = setInterval(async () => {
    if (sent.value >= requestsCount.value) {
      clearInterval(interval);
      loading.value = false;
      return;
    }

    sent.value++;
    try {
      const response = await fetch(`http://localhost:3000/api/items?limit=20&offset=${Math.floor(Math.random() * 1000)}`);
      if (response.ok) {
        success.value++;
      } else {
        errors.value++;
      }
    } catch (e) {
      errors.value++;
    }

    elapsed.value = ((Date.now() - startTime.value) / 1000).toFixed(2);
  }, delayMs.value);
};
</script>