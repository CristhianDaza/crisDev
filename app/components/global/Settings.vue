<script setup>
const isSettingsOpen = ref(false);
const settingsTrigger = ref(null);

function closeSettings() {
  isSettingsOpen.value = false;
}
</script>

<template>
  <div>
    <div class="fixed bottom-4 left-4 z-[60] sm:bottom-6 sm:left-6">
      <CdTooltip :delay="100" :offset="12" :show-arrow="false" position="right" variant="code">
        <button
          ref="settingsTrigger"
          :aria-expanded="isSettingsOpen"
          :aria-label="$t('settings.openSettings')"
          aria-controls="settings-panel"
          class="settings-trigger"
          type="button"
          @click="isSettingsOpen = true"
        >
          <Icon class="h-5 w-5" name="mdi:cog-outline" />
        </button>
        <template #content
          ><span class="text-xs font-medium">{{ $t('settings.title') }}</span></template
        >
      </CdTooltip>
    </div>
    <CdSeSidebar :is-open="isSettingsOpen" :trigger="settingsTrigger" @close="closeSettings" />
  </div>
</template>

<style scoped>
.settings-trigger {
  display: grid;
  width: 3rem;
  height: 3rem;
  place-items: center;
  border: 1px solid var(--border);
  border-radius: 0.35rem;
  background: var(--surface);
  color: var(--text);
  box-shadow: 0 4px 16px rgb(0 0 0 / 0.12);
  transition:
    color 0.2s,
    border-color 0.2s;
}
.settings-trigger:hover {
  color: var(--portfolio-accent);
  border-color: var(--portfolio-accent);
}
.settings-trigger:focus-visible {
  outline: 2px solid var(--portfolio-accent);
  outline-offset: 3px;
}
</style>
