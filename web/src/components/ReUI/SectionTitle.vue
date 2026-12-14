<script setup lang="ts">
defineProps<{ title: string; description?: string }>();
</script>
<template>
  <header class="ba-row">
    <div>
      <h2 class="card-title">{{ title }}</h2>
      <p v-if="description">{{ description }}</p>
    </div>
    <slot name="actions" />
  </header>
</template>
<style scoped>
h2 {
  margin: 0;
  font-size: var(--ba-title);
}

p {
  margin: 4px 0 0;
  font-size: 13px;
  color: var(--ba-muted);
}
</style>
