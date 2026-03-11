<script setup>
import { useTipCalculator } from './composables/useTipCalculator.js';
import TipInputs from './components/TipInputs.vue';
import TipResults from './components/TipResults.vue';

const {
  bill,
  tip,
  people,
  total,
  tipValue,
  perPerson,
  message,
  calculate
} = useTipCalculator();
</script>

<template>
  <div class="app">
    <h1 class="title">Calculadora de Gorjeta e Divisão</h1>

    <div class="layout">

      <TipResults
        :total="total"
        :tipValue="tipValue"
        :perPerson="perPerson"
        :message="message"
      />

      <TipInputs
        v-model:bill="bill"
        v-model:tip="tip"
        v-model:people="people"
        @calculate="calculate"
      />
    </div>
  </div>
</template>

