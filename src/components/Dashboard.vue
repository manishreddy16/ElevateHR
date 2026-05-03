<template>
  <section class="dashboard-panel px-3 px-lg-0">
    <div class="welcome-card shadow-soft rounded-4 p-4 mb-4">
      <div class="row align-items-center gy-3">
        <div class="col-md-8">
          <span class="badge bg-gradient text-white px-3 py-2 mb-3">Welcome to Elevate HR</span>
          <h2 class="fw-bold text-white">A premium workspace for employee records.</h2>
          <p class="lead text-white-50 mb-0">
            Create, update, and manage team members with confidence through a clean, modern experience.
          </p>
        </div>
        <div class="col-md-4 text-md-end">
          <div class="dashboard-hero-box rounded-4 p-4 text-white">
            <div class="small opacity-75">Employee count</div>
            <div class="display-6 fw-bold mb-0">{{ totalEmployees }}</div>
          </div>
        </div>
      </div>
    </div>

    <div class="row g-4">
      <div class="col-md-6">
        <div class="summary-card rounded-4 shadow-soft p-4">
          <div class="summary-label">Total Staff</div>
          <div class="summary-value">{{ totalEmployees }}</div>
        </div>
      </div>
      <div class="col-md-6">
        <div class="summary-card rounded-4 shadow-soft p-4">
          <div class="summary-label">Next step</div>
          <div class="summary-value">Use the navigation to Add, Update, or Delete employees</div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const props = defineProps<{
  totalEmployees: number;
}>();
</script>

<style scoped>
.welcome-card {
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.18), rgba(255, 255, 255, 0.07));
  backdrop-filter: blur(18px);
  border: 1px solid rgba(255, 255, 255, 0.1);
}
.dashboard-hero-box {
  background: linear-gradient(135deg, #ff7f50, #ffb56b);
}
.summary-card {
  background: #0d1220;
  border: 1px solid rgba(255, 255, 255, 0.08);
  color: #f3f4f8;
}
.summary-label {
  text-transform: uppercase;
  letter-spacing: 0.14em;
  font-size: 0.8rem;
  opacity: 0.72;
}
.summary-value {
  font-size: 2.1rem;
  font-weight: 700;
  margin-top: 0.75rem;
}
</style>