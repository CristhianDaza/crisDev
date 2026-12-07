<script setup>
const { theme, themes, changeTheme } = useTheme();
</script>

<template>
  <section aria-labelledby="settings-theme-title" class="settings-section">
    <div class="section-heading">
      <div>
        <p class="section-number">02 / {{ $t('settings.title') }}</p>
        <h3 id="settings-theme-title">{{ $t('settings.theme.theme') }}</h3>
      </div>
      <Icon class="section-icon" name="mdi:palette-outline" />
    </div>
    <p class="section-copy">{{ $t('settings.theme.themeDescription') }}</p>
    <div class="theme-options">
      <button
        v-for="option in themes"
        :key="option.value"
        :aria-pressed="theme === option.value"
        :class="{ selected: theme === option.value }"
        class="theme-option"
        type="button"
        @click="changeTheme(option.value)"
      >
        <span
          :class="{
            'preview-default': option.value === 'default',
            'preview-dark': option.value === 'dark',
            'preview-light': option.value === 'light',
          }"
          aria-hidden="true"
          class="theme-preview"
        >
          <span /><span /><span />
        </span>
        <span class="theme-caption"
          ><span>{{ option.label }}</span
          ><Icon v-if="theme === option.value" class="selected-icon" name="mdi:check"
        /></span>
      </button>
    </div>
  </section>
</template>

<style scoped>
.settings-section {
  padding: 2rem 0;
}
.section-heading {
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 1rem;
}
.section-number {
  color: var(--portfolio-accent);
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}
h3 {
  margin-top: 0.55rem;
  font-size: 1.35rem;
  font-weight: 600;
  letter-spacing: -0.025em;
}
.section-icon {
  width: 1.35rem;
  height: 1.35rem;
  color: var(--muted);
}
.section-copy {
  margin-top: 0.65rem;
  color: var(--muted);
  font-size: 0.875rem;
  line-height: 1.6;
}
.theme-options {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.75rem;
  margin-top: 1.25rem;
}
.theme-option {
  min-width: 0;
  text-align: left;
}
.theme-option:focus-visible {
  outline: 2px solid var(--portfolio-accent);
  outline-offset: 4px;
}
.theme-preview {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 0.38rem;
  height: 4.5rem;
  padding: 0.7rem;
  border: 1px solid var(--border);
  transition: border-color 0.2s;
}
.theme-option:hover .theme-preview,
.theme-option.selected .theme-preview {
  border-color: var(--portfolio-accent);
}
.theme-preview span {
  display: block;
  height: 0.25rem;
  background: currentColor;
  opacity: 0.6;
}
.theme-preview span:first-child {
  width: 38%;
  opacity: 1;
}
.theme-preview span:nth-child(2) {
  width: 78%;
}
.theme-preview span:last-child {
  width: 55%;
  opacity: 0.3;
}
.preview-default {
  background: #083d56;
  color: #75dfbc;
}
.preview-dark {
  background: #10141b;
  color: #dbe7ee;
}
.preview-light {
  background: #f5f7fa;
  color: #08785e;
}
.theme-caption {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.2rem;
  margin-top: 0.65rem;
  color: var(--muted);
  font-size: 0.75rem;
  font-weight: 600;
  overflow-wrap: anywhere;
}
.selected .theme-caption {
  color: var(--text);
}
.selected-icon {
  flex: none;
  width: 0.9rem;
  height: 0.9rem;
  color: var(--portfolio-accent);
}
</style>
