<script setup lang="ts">
import SectionTitle from "./SectionTitle.vue";
defineProps<{ title?: string; description?: string; loading?: boolean }>();
</script>
<template>
  <section v-loading="loading" class="ba-surface" :aria-busy="loading">
    <SectionTitle v-if="title" :title :description class="heading">
      <template #actions><slot name="actions" /></template>
    </SectionTitle>
    <slot />
  </section>
</template>
<style scoped>
.heading {
  margin-bottom: var(--ba-gap);
}
</style>
