<template>
  <div id="app">
    <AppNavbar :activeSection="activeSection" @navigate="navigateSection" />

    <div class="app-shell py-5">
      <div class="container">
        <Alert :message="alert.message" :type="alert.type" @close="alert.message = ''" />

        <div v-if="loading" class="page-loader d-flex justify-content-center align-items-center mb-5">
          <div class="spinner-border text-info" role="status">
            <span class="visually-hidden">Loading...</span>
          </div>
        </div>

        <transition name="fade" mode="out-in">
          <div :key="activeSection">
            <Dashboard v-if="activeSection === 'home'" :totalEmployees="employees.length" />
            <AddEmployee v-else-if="activeSection === 'add'" @add="handleAddEmployee" />
            <UpdateEmployee v-else-if="activeSection === 'update'" :employees="employees" @update="handleUpdateEmployee" />
            <DeleteEmployee v-else-if="activeSection === 'delete'" :employees="employees" @requestDelete="promptDeleteEmployee" />
          </div>
        </transition>
      </div>
    </div>

    <ConfirmModal
      :show="showConfirmModal"
      :employee="deletingEmployee"
      @confirm="deleteEmployeeConfirmed"
      @cancel="showConfirmModal = false"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import AppNavbar from './components/AppNavbar.vue';
import Dashboard from './components/Dashboard.vue';
import AddEmployee from './components/AddEmployee.vue';
import UpdateEmployee from './components/UpdateEmployee.vue';
import DeleteEmployee from './components/DeleteEmployee.vue';
import Alert from './components/Alert.vue';
import ConfirmModal from './components/ConfirmModal.vue';
import type { Employee } from './services/employeeService';
import { fetchEmployees, createEmployee, updateEmployee, deleteEmployee } from './services/employeeService';

type Section = 'home' | 'add' | 'update' | 'delete';

const activeSection = ref<Section>('home');
const employees = ref<Employee[]>([]);
const loading = ref(false);
const alert = ref({ message: '', type: 'success' as 'success' | 'error' });
const showConfirmModal = ref(false);
const deletingEmployee = ref<Employee | undefined>();

const normalizeEmployee = (employee: any): Employee => {
  const fallbackName = 'Rahul Sharma';
  const fallbackDesignation = 'Software Engineer';
  const fallbackDepartment = 'IT';
  const fallbackSalary = 60000;

  const cleanString = (value: any, fallback: string) => {
    const text = String(value || '').trim();
    const lower = text.toLowerCase();
    if (!text || lower.includes('http') || lower.includes('.jpg') || lower.includes('.png') || lower.includes('faker') || lower.includes('image')) {
      return fallback;
    }
    return text;
  };

  const salaryValue = Number(employee.salary);

  return {
    id: String(employee.id || ''),
    name: cleanString(employee.name, fallbackName),
    designation: cleanString(employee.designation, fallbackDesignation),
    department: cleanString(employee.department, fallbackDepartment),
    salary: Number.isFinite(salaryValue) && salaryValue > 0 ? salaryValue : fallbackSalary,
  };
};

const loadEmployees = async () => {
  loading.value = true;
  try {
    const response = await fetchEmployees();
    employees.value = response.map(normalizeEmployee);
  } catch (error) {
    showAlert('Unable to fetch employee data. Please try again later.', 'error');
  } finally {
    loading.value = false;
  }
};

const navigateSection = (section: Section) => {
  activeSection.value = section;
  if (section !== 'delete') {
    deletingEmployee.value = undefined;
    showConfirmModal.value = false;
  }
};

const handleAddEmployee = async (employee: Omit<Employee, 'id'>) => {
  loading.value = true;
  try {
    await createEmployee(employee);
    showAlert('Employee added successfully', 'success');
    await loadEmployees();
    activeSection.value = 'home';
  } catch {
    showAlert('Unable to add employee. Please try again.', 'error');
  } finally {
    loading.value = false;
  }
};

const handleUpdateEmployee = async (id: string, employee: Omit<Employee, 'id'>) => {
  loading.value = true;
  try {
    await updateEmployee(id, employee);
    showAlert('Employee updated successfully', 'success');
    await loadEmployees();
    activeSection.value = 'home';
  } catch {
    showAlert('Unable to update employee. Please try again.', 'error');
  } finally {
    loading.value = false;
  }
};

const promptDeleteEmployee = (employee: Employee) => {
  deletingEmployee.value = employee;
  showConfirmModal.value = true;
};

const deleteEmployeeConfirmed = async () => {
  if (!deletingEmployee.value) return;

  loading.value = true;
  try {
    await deleteEmployee(deletingEmployee.value.id);
    showAlert('Employee deleted successfully', 'success');
    await loadEmployees();
    activeSection.value = 'home';
  } catch {
    showAlert('Unable to delete employee. Please try again.', 'error');
  } finally {
    loading.value = false;
    showConfirmModal.value = false;
    deletingEmployee.value = undefined;
  }
};

const showAlert = (message: string, type: 'success' | 'error') => {
  alert.value = { message, type };
  window.clearTimeout((alert as any).timerId);
  (alert as any).timerId = window.setTimeout(() => {
    alert.value.message = '';
  }, 3200);
};

onMounted(loadEmployees);
</script>

<style scoped>
.app-shell {
  min-height: calc(100vh - 80px);
  background: radial-gradient(circle at top right, rgba(255, 255, 255, 0.04), transparent 26%),
    linear-gradient(180deg, #0f172a 0%, #111827 100%);
}
.section-card {
  background: rgba(30, 41, 59, 0.96);
  border: 1px solid rgba(148, 163, 184, 0.08);
}
.section-title {
  color: #f8fafc;
}
.section-overline {
  text-transform: uppercase;
  letter-spacing: 0.16em;
  font-size: 0.82rem;
  color: #93c5fd;
  margin-bottom: 0.5rem;
}
.page-loader {
  min-height: 180px;
}
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.35s ease, transform 0.35s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(12px);
}
</style>
