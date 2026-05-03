<template>
  <div class="card form-card rounded-4 shadow-soft border-0">
    <div class="card-body p-4">
      <div class="d-flex align-items-start justify-content-between mb-4 gap-3">
        <div>
          <p class="section-overline mb-1" style="color: aliceblue;">Employee details</p>
          <h3 class="mb-0" style="color: aliceblue;">{{ title }}</h3>
        </div>
        <button v-if="employee" type="button" class="btn btn-sm btn-outline-secondary" @click="$emit('close')">
          Cancel
        </button>
      </div>

      <form @submit.prevent="submitForm" novalidate>
        <div v-if="errors.length" class="alert alert-danger py-2 mb-4">
          <ul class="mb-0 small">
            <li v-for="error in errors" :key="error">{{ error }}</li>
          </ul>
        </div>

        <div class="row g-3">
          <div class="col-12">
            <div class="form-floating">
              <input
                id="name"
                type="text"
                class="form-control form-control-lg bg-dark text-white border-0"
                placeholder="Full name"
                v-model="form.name"
              />
              <label for="name">Full name</label>
            </div>
          </div>

          <div class="col-md-6">
            <div class="form-floating">
              <input
                id="designation"
                type="text"
                class="form-control form-control-lg bg-dark text-white border-0"
                placeholder="Designation"
                v-model="form.designation"
              />
              <label for="designation">Designation</label>
            </div>
          </div>

          <div class="col-md-6">
            <div class="form-floating">
              <input
                id="department"
                type="text"
                class="form-control form-control-lg bg-dark text-white border-0"
                placeholder="Department"
                v-model="form.department"
              />
              <label for="department">Department</label>
            </div>
          </div>

          <div class="col-12">
            <div class="form-floating">
              <input
                id="salary"
                type="number"
                min="0"
                step="1"
                class="form-control form-control-lg bg-dark text-white border-0"
                placeholder="Salary"
                v-model.number="form.salary"
              />
              <label for="salary">Salary</label>
            </div>
          </div>
        </div>

        <div class="mt-4 text-end">
          <button type="submit" class="btn btn-gradient btn-lg px-4">
            {{ employee ? 'Update Employee' : 'Add Employee' }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import type { Employee } from '../services/employeeService';

interface EmployeeFormData {
  name: string;
  designation: string;
  department: string;
  salary: number;
}

const props = defineProps<{
  title: string;
  employee?: Employee;
}>();

const emit = defineEmits<{
  submit: [employee: EmployeeFormData];
  close: [];
}>();

const form = ref<EmployeeFormData>({
  name: '',
  designation: '',
  department: '',
  salary: 0,
});
const errors = ref<string[]>([]);

const resetForm = () => {
  form.value = { name: '', designation: '', department: '', salary: 0 };
  errors.value = [];
};

watch(
  () => props.employee,
  (employee) => {
    if (employee) {
      form.value = {
        name: employee.name || '',
        designation: employee.designation || '',
        department: employee.department || '',
        salary: Number(employee.salary) || 0,
      };
      errors.value = [];
    } else {
      resetForm();
    }
  },
  { immediate: true }
);

const submitForm = () => {
  errors.value = [];

  if (!form.value.name.trim()) {
    errors.value.push('Name is required.');
  }
  if (!form.value.designation.trim()) {
    errors.value.push('Designation is required.');
  }
  if (!form.value.department.trim()) {
    errors.value.push('Department is required.');
  }
  if (!Number.isFinite(form.value.salary) || form.value.salary <= 0) {
    errors.value.push('Salary must be a positive number.');
  }

  if (errors.value.length) {
    return;
  }

  emit('submit', { ...form.value });
};
</script>

<style scoped>
.form-card {
  background: rgba(12, 18, 34, 0.98);
}
.btn-gradient {
  background: linear-gradient(135deg, #ff7f50, #ffb56b);
  border: none;
  color: #0d1220;
}
.btn-gradient:hover {
  transform: translateY(-1px);
}
.form-floating > .form-control,
.form-floating > .form-control:focus {
  background-color: rgba(255, 255, 255, 0.04);
  box-shadow: none;
  color: #fff;
}
.form-floating > label {
  color: rgba(255, 255, 255, 0.65);
}
.alert {
  min-height: 2.5rem;
}
</style>