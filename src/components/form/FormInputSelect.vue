<template>
  <div class="select-wrapper">
    <label :for="inputName">{{ inputLabel }}</label>
    <select
      :name="inputName"
      :id="inputName"
      :value="modelValue ?? 'none'"
      @change="valueChanged"
      @blur="$emit('blur')"
    >
      <option value="none">No options selected</option>
      <option v-for="option in options" :key="option.name" :value="option.name">
        {{ option.value }}
      </option>
    </select>
    <div v-if="error" class="error_wrapper">
      <p>{{ error }}</p>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent, type PropType } from 'vue';

export interface Option {
  name: string;
  value: string;
}

export default defineComponent({
  emits: ['update:modelValue', 'blur'],
  props: {
    inputName: {
      type: String,
      required: true
    },
    inputLabel: {
      type: String,
      required: true
    },
    options: {
      type: Object as PropType<Array<Option>>,
      required: true
    },
    modelValue: String,
    error: String
  },
  methods: {
    valueChanged(event: Event) {
      this.$emit('update:modelValue', (event.target as HTMLSelectElement).value);
    }
  }
});
</script>
<style lang="css" scoped>
.select-wrapper {
  display: grid;
  grid-template-columns: 9rem minmax(0, 1fr);
  align-items: center;
  column-gap: 0.75rem;
  row-gap: 0.2rem;
}

label {
  font-size: 0.9rem;
  font-weight: 500;
}

.error_wrapper {
  grid-column: 2;
  font-size: 0.85rem;
  color: var(--cv-error);
}

@media (max-width: 520px) {
  .select-wrapper {
    grid-template-columns: 1fr;
  }

  .error_wrapper {
    grid-column: 1;
  }
}
</style>
