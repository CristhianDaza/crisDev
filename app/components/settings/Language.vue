<script setup>
const { locale, locales, changeLanguage } = useLanguage();
</script>

<template>
  <section aria-labelledby="settings-language-title" class="settings-section">
    <div class="section-heading">
      <div>
        <p class="section-number">01 / {{ $t('settings.title') }}</p>
        <h3 id="settings-language-title">{{ $t('settings.language.language') }}</h3>
      </div>
      <Icon class="section-icon" name="mdi:translate" />
    </div>
    <p class="section-copy">{{ $t('settings.language.languageDescription') }}</p>
    <div class="language-list">
      <button
        v-for="lang in locales"
        :key="lang.code"
        :aria-pressed="locale === lang.code"
        :class="{ selected: locale === lang.code }"
        class="language-option"
        type="button"
        @click="changeLanguage(lang.code)"
      >
        <span class="language-code">{{ lang.code.toUpperCase() }}</span>
        <span class="language-name">{{ lang.name }}</span>
        <Icon v-if="locale === lang.code" class="selected-icon" name="mdi:check" />
      </button>
    </div>
  </section>
</template>

<style scoped>
.settings-section {
  padding: 2rem 0;
  border-bottom: 1px solid var(--border);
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
.language-list {
  margin-top: 1.25rem;
  border-top: 1px solid var(--border);
}
.language-option {
  display: flex;
  align-items: center;
  gap: 1rem;
  width: 100%;
  padding: 0.95rem 0.25rem;
  border-bottom: 1px solid var(--border);
  text-align: left;
  transition: color 0.2s;
}
.language-option:hover,
.language-option.selected {
  color: var(--portfolio-accent);
}
.language-option:focus-visible {
  outline: 2px solid var(--portfolio-accent);
  outline-offset: -2px;
}
.language-code {
  min-width: 2rem;
  color: var(--muted);
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.1em;
}
.language-name {
  flex: 1;
  color: var(--text);
  font-size: 0.9rem;
  font-weight: 600;
}
.selected-icon {
  width: 1.1rem;
  height: 1.1rem;
}
</style>
