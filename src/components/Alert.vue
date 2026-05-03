<template>
  <div v-if="message" :class="['alert', alertClass, 'alert-dismissible fade show']" role="alert">
    {{ message }}
    <button type="button" class="btn-close" @click="$emit('close')"></button>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{
  message: string;
  type: 'success' | 'error';
}>();

const emit = defineEmits<{
  close: [];
}>();

const alertClass = computed(() => {
  return props.type === 'success' ? 'alert-success' : 'alert-danger';
});
</script>