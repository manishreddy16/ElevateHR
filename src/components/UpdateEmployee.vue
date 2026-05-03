<template>
  <section class="section-card py-4 px-4 rounded-4 shadow-soft">
    <div class="d-flex flex-column flex-md-row justify-content-between align-items-start gap-3 mb-4">
      <div>
        <p class="section-overline mb-1" style="color: aliceblue;">Update employee</p>
        <h2 class="section-title mb-0" style="color: aliceblue;">Select and edit employee details</h2>
      </div>
      <span class="badge badge-soft py-2 px-3" style="color: aliceblue;">Update</span>
    </div>

    <div class="mb-4">
      <label class="form-label text-white mb-2" for="update-select" style="color: aliceblue;">Choose employee</label>
      <select id="update-select" class="form-select form-select-lg bg-dark text-white border-0" v-model="selectedId">
        <option value="" disabled>Select employee to edit</option>
        <option v-for="employee in employees" :key="employee.id" :value="employee.id">
          {{ employee.name }} — {{ employee.designation }}
        </option>
      </select>
    </div>

    <div v-if="selectedEmployee">
      <EmployeeForm :title="formTitle" :employee="selectedEmployee" @submit="onSubmit" @close="resetSelection" />
    </div>

    <div v-else class="alert alert-info py-3">
      Select an employee from the list above to load the update form.
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import EmployeeForm from './EmployeeForm.vue';
import type { Employee } from '../services/employeeService';

const props = defineProps<{
  employees: Employee[];
}>();

const emit = defineEmits<{
  update: [id: string, employee: Omit<Employee, 'id'>];
}>();

const selectedId = ref('');

watch(
  () => props.employees,
  (employees) => {
    if (!selectedId.value && employees.length) {
      selectedId.value = employees[0].id;
    }
  },
  { immediate: true }
);

const selectedEmployee = computed(() => {
  return props.employees.find((employee) => employee.id === selectedId.value);
});

const onSubmit = (employee: Omit<Employee, 'id'>) => {
  if (!selectedEmployee.value) return;
  emit('update', selectedEmployee.value.id, employee);
};

const resetSelection = () => {
  selectedId.value = '';
};

const formTitle = 'Update Employee';
</script>

<style scoped>
.badge-soft {
  background: rgba(255, 255, 255, 0.07);
  color: #e2e8f0;
}
.form-select {
  min-height: 58px;
  background-color: #111827;
  color: #f8fafc;
}
.form-select option {
  background-color: #111827;
  color: #f8fafc;
}
</style>