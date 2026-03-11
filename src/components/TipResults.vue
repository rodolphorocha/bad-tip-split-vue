<script setup>
import { defineProps } from 'vue';

const props = defineProps({
  total: Number,
  tipValue: Number,
  perPerson: Number,
  message: String
});
</script>

<template>
  <div class="panel">
    <h2>Resultado</h2>

    <div v-if="message" class="message">{{ message }}</div>

    <div class="result">Total: {{ total.toFixed(2) }}</div>
    <div class="result">Gorjeta: {{ tipValue.toFixed(2) }}</div>
    <div class="result">Por pessoa: {{ perPerson.toFixed(2) }}</div>

    <div v-if="!total && !tipValue && !perPerson" class="empty">
      Preencha os campos para calcular
    </div>
  </div>
</template>
