<template>
  <div class="table-card rounded-4 p-0 overflow-hidden shadow-soft border border-white border-opacity-10">
    <div class="table-responsive">
      <table class="table align-middle mb-0 table-dark custom-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Designation</th>
            <th>Department</th>
            <th>Salary</th>
            <th class="text-end">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-if="loading">
            <td colspan="6" class="text-center py-5">
              <div class="spinner-border text-info" role="status">
                <span class="visually-hidden">Loading...</span>
              </div>
            </td>
          </tr>

          <tr v-for="employee in employees" :key="employee.id">
            <td>{{ employee.id }}</td>
            <td>{{ employee.name || 'N/A' }}</td>
            <td>{{ employee.designation || 'Unknown' }}</td>
            <td>{{ employee.department || 'Unknown' }}</td>
            <td>{{ formatSalary(employee.salary) }}</td>
            <td class="text-end">
              <button class="btn btn-sm btn-outline-warning me-2" @click="$emit('edit', employee)">
                <span class="me-1">✏️</span>Edit
              </button>
              <button class="btn btn-sm btn-outline-danger" @click="$emit('delete', employee)">
                <span class="me-1">🗑️</span>Delete
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Employee } from '../services/employeeService';

defineProps<{
  employees: Employee[];
  loading: boolean;
}>();

defineEmits<{
  edit: [employee: Employee];
  delete: [employee: Employee];
}>();

const formatSalary = (salary: number | string) => {
  const amount = Number(salary);
  if (!Number.isFinite(amount) || amount <= 0) {
    return 'N/A';
  }
  return `$${amount.toLocaleString()}`;
};
</script>

<style scoped>
.custom-table tbody tr:hover {
  transform: translateX(3px);
  background: rgba(255, 255, 255, 0.04);
}
.custom-table th,
.custom-table td {
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}
.table-card {
  background: rgba(9, 17, 33, 0.9);
}
.btn-outline-warning {
  border-color: rgba(255, 193, 7, 0.25);
  color: #ffc107;
}
.btn-outline-danger {
  border-color: rgba(220, 53, 69, 0.25);
  color: #f8d7da;
}
</style>