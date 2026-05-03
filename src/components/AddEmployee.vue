<template>
  <section class="section-card py-4 px-4 rounded-4 shadow-soft">
    <div class="d-flex flex-column flex-md-row justify-content-between align-items-start gap-3 mb-4">
      <div>
        <p class="section-overline mb-1" style="color: aliceblue;">Create employee</p>
        <h2 class="section-title mb-0" style="color: aliceblue;">Add a new team member</h2>
      </div>
      <span class="badge badge-soft py-2 px-3">Create</span>
    </div>

    <EmployeeForm title="Add Employee" @submit="onSubmit" />
  </section>
</template>

<script setup lang="ts">
import EmployeeForm from './EmployeeForm.vue';
import type { Employee } from '../services/employeeService';

const emit = defineEmits<{
  add: [employee: Omit<Employee, 'id'>];
}>();

const onSubmit = (employee: Omit<Employee, 'id'>) => {
  emit('add', employee);
};
</script>

<style scoped>
.badge-soft {
  background: rgba(255, 255, 255, 0.07);
  color: #e2e8f0;
}
</style>