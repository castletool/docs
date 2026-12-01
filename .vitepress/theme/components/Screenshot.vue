<script setup lang="ts">
// Placeholder box for a screenshot. Swap for a real image when you have one.
defineProps<{ caption?: string }>()
</script>

<template>
  <figure class="my-6">
    <div
      class="flex aspect-video items-center justify-center rounded-xl border border-dashed border-(--vp-c-divider) bg-(--vp-c-bg-soft) text-sm text-(--vp-c-text-3)"
    >
      Screenshot placeholder
    </div>
    <figcaption v-if="caption" class="mt-2 text-center text-sm text-(--vp-c-text-2)">
      {{ caption }}
    </figcaption>
  </figure>
</template>
