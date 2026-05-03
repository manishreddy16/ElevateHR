<template>
  <nav class="navbar navbar-expand-lg navbar-dark sticky-top shadow-sm navbar-gradient">
    <div class="container">
      <a class="navbar-brand d-flex align-items-center" href="#" @click.prevent="$emit('navigate', 'home')">
        <span class="brand-mark me-3"></span>
        <div>
          <div class="brand-name">Elevate HR</div>
          <div class="brand-subtitle">Employee Hub</div>
        </div>
      </a>

      <button
        class="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navMenu"
        aria-controls="navMenu"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span class="navbar-toggler-icon"></span>
      </button>

      <div class="collapse navbar-collapse" id="navMenu">
        <ul class="navbar-nav ms-auto align-items-lg-center">
          <li class="nav-item" v-for="item in navItems" :key="item.id">
            <a
              href="#"
              class="nav-link"
              :class="{ active: activeSection === item.id }"
              @click.prevent="$emit('navigate', item.id)"
            >
              {{ item.label }}
            </a>
          </li>
          <li class="nav-item ms-lg-3 d-none d-lg-block">
            <span class="badge rounded-pill bg-white bg-opacity-10 text-white nav-badge">Premium</span>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>

<script setup lang="ts">
const props = defineProps<{
  activeSection: 'home' | 'add' | 'update' | 'delete';
}>();

const emit = defineEmits<{
  navigate: [section: 'home' | 'add' | 'update' | 'delete'];
}>();

const navItems: Array<{ id: 'home' | 'add' | 'update' | 'delete'; label: string }> = [
  { id: 'home', label: 'Home' },
  { id: 'add', label: 'Add Employee' },
  { id: 'update', label: 'Update Employee' },
  { id: 'delete', label: 'Delete Employee' },
];
</script>

<style scoped>
.navbar-gradient {
  background: linear-gradient(135deg, #141b2d 0%, #2e3d65 45%, #4d6eb2 100%);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}
.brand-mark {
  width: 42px;
  height: 42px;
  border-radius: 14px;
  background: linear-gradient(135deg, #ff7f50, #ff9f43);
  box-shadow: 0 10px 30px rgba(255, 127, 80, 0.25);
}
.brand-name {
  font-size: 1.15rem;
  font-weight: 700;
  letter-spacing: 0.02em;
}
.brand-subtitle {
  font-size: 0.78rem;
  color: rgba(255, 255, 255, 0.7);
}
.nav-link {
  color: rgba(255, 255, 255, 0.82);
  transition: color 0.25s ease, transform 0.25s ease;
}
.nav-link:hover,
.nav-link.active {
  color: #ffffff;
  transform: translateY(-1px);
}
.nav-badge {
  font-weight: 600;
  letter-spacing: 0.04em;
  padding: 0.7rem 1rem;
}
</style>