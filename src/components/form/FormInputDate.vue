<template>
  <div class="input_wrapper">
    <label :for="name">{{ title }}:</label>
    <input
      type="date"
      :name="name"
      :id="id || name"
      :value="internalValue"
      @input="onInputChanged"
      @blur="$emit('blur')"
    />
    <div v-if="error" class="error_wrapper">
      <p>{{ error }}</p>
    </div>
  </div>
</template>
<script setup lang="ts">
import { ref, watch } from 'vue';
import * as dateHelpers from '@/modules/helpers/dateHelpers';

export interface FormInputDateProps {
  error?: string;
  title: string;
  name: string;
  id?: string;
  defaultValue?: Date;
  modelValue?: Date;
}
const props = defineProps<FormInputDateProps>();
const emit = defineEmits<{
  (e: 'update:modelValue', value: Date | undefined): void;
  (e: 'blur'): void;
}>();

// <input type="date"> displays only 'yyyy-mm-dd' strings
const toInputValue = (date: Date | undefined) => dateHelpers.format(date, 'yyyy-mm-dd') ?? '';

// 'yyyy-mm-dd' -> local Date (new Date('yyyy-mm-dd') would be UTC midnight).
// setFullYear keeps years 0-99 as is (new Date(y, m, d) maps them to 1900-1999),
// so the value doesn't change while the user is typing the year digit by digit.
const toDate = (value: string): Date | undefined => {
  if (!value) return undefined;
  const [year, month, day] = value.split('-').map(Number);
  const date = new Date(0);
  date.setFullYear(year, month - 1, day);
  date.setHours(0, 0, 0, 0);
  return date;
};

const internalValue = ref(toInputValue(props.modelValue ?? props.defaultValue));

watch(
  () => props.modelValue,
  (newValue) => {
    internalValue.value = toInputValue(newValue);
  }
);

const onInputChanged = (event: Event) => {
  internalValue.value = (event.target as HTMLInputElement).value;
  emit('update:modelValue', toDate(internalValue.value));
};
</script>
<style lang="css" scoped>
.input_wrapper {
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

input {
  width: 100%;
}

.error_wrapper {
  grid-column: 2;
  font-size: 0.85rem;
  color: var(--cv-error);
}

@media (max-width: 520px) {
  .input_wrapper {
    grid-template-columns: 1fr;
  }

  .error_wrapper {
    grid-column: 1;
  }
}
</style>
