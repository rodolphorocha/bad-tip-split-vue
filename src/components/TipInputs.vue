<script setup>
import { defineProps, defineEmits } from 'vue';

const props = defineProps({
  bill: String,
  tip: String,
  people: String
});

const emit = defineEmits(['update:bill', 'update:tip', 'update:people', 'calculate']);
</script>

<template>
  <div class="panel">
    <h2>Entradas</h2>

    <input
      :value="bill"
      @input="e => emit('update:bill', e.target.value)"
      class="input"
      type="number"
      placeholder="Valor da conta"
    />

    <input
      :value="tip"
      @input="e => emit('update:tip', e.target.value)"
      class="input"
      type="number"
      placeholder="Porcentagem da gorjeta"
    />

    <input
      :value="people"
      @input="e => emit('update:people', e.target.value)"
      class="input"
      type="number"
      placeholder="Número de pessoas"
    />

    <button
      class="small-btn"
      @click="$emit('calculate')"
      :disabled="!bill || !tip || !people"
    >
      Calcular
    </button>
  </div>
</template>

