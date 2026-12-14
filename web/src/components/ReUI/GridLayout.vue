<script setup lang="ts">
defineProps<{ ratio?: "2:1" | "1:1" | "7:5" }>();
</script>
<template>
  <div class="grid-host">
    <div class="tracks" :data-ratio="ratio"><slot /></div>
  </div>
</template>
<style scoped>
.grid-host {
  min-width: 0;
  container-type: inline-size;
}

.tracks {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: var(--ba-gap);
}

.tracks > :deep(*) {
  min-width: 0;
}

.tracks[data-ratio="2:1"] {
  grid-template-columns: 2fr 1fr;
}

.tracks[data-ratio="7:5"] {
  grid-template-columns: 7fr 5fr;
}

.tracks[data-ratio="1:1"] {
  grid-template-columns: 1fr 1fr;
}

@container (width < 900px) {
  .tracks {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .tracks[data-ratio] {
    grid-template-columns: 100%;
  }
}

@container (width < 460px) {
  .tracks {
    grid-template-columns: 100%;
  }
}
</style>
