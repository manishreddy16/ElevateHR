<template>
  <section class="section-card py-4 px-4 rounded-4 shadow-soft">
    <div class="d-flex flex-column flex-md-row justify-content-between align-items-start gap-3 mb-4">
      <div>
        <p class="section-overline mb-1" style="color: aliceblue;">Delete employee</p>
        <h2 class="section-title mb-0" style="color: white;">Remove team members safely</h2>
      </div>
      <span class="badge badge-soft py-2 px-3">Delete</span>
    </div>

    <div v-if="employees.length" class="table-responsive">
      <table class="table table-dark table-custom mb-0">
        <thead>
          <tr>
            <th>Name</th>
            <th>Designation</th>
            <th>Department</th>
            <th>Salary</th>
            <th class="text-end">Action</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="employee in employees" :key="employee.id">
            <td>{{ employee.name }}</td>
            <td>{{ employee.designation }}</td>
            <td>{{ employee.department }}</td>
            <td>{{ formatSalary(employee.salary) }}</td>
            <td class="text-end">
              <button class="btn btn-danger btn-sm px-4" @click="$emit('requestDelete', employee)">
                Delete
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div v-else class="alert alert-secondary py-3">
      No employees available to delete.
    </div>
  </section>
</template>

<script setup lang="ts">
import type { Employee } from '../services/employeeService';

defineProps<{
  employees: Employee[];
}>();

defineEmits<{
  requestDelete: [employee: Employee];
}>();

const formatSalary = (salary: number | string) => {
  const amount = Number(salary);
  return Number.isFinite(amount) && amount > 0 ? `$${amount.toLocaleString()}` : 'N/A';
};
</script>

<style scoped>
.table-custom th,
.table-custom td {
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}
.btn-danger {
  border-radius: 999px;
  transition: transform 0.2s ease;
}
.btn-danger:hover {
  transform: translateY(-1px);
}
</style>