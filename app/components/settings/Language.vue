<script setup>
const { locale, locales, changeLanguage } = useLanguage()
</script>

<template>
  <section class="settings-section" aria-labelledby="settings-language-title">
    <div class="section-heading">
      <div><p class="section-number">01 / {{ $t('settings.title') }}</p><h3 id="settings-language-title">{{ $t('settings.language.language') }}</h3></div>
      <Icon name="mdi:translate" class="section-icon" />
    </div>
    <p class="section-copy">{{ $t('settings.language.languageDescription') }}</p>
    <div class="language-list">
      <button v-for="lang in locales" :key="lang.code" type="button" class="language-option" :class="{ selected: locale === lang.code }" :aria-pressed="locale === lang.code" @click="changeLanguage(lang.code)">
        <span class="language-code">{{ lang.code.toUpperCase() }}</span>
        <span class="language-name">{{ lang.name }}</span>
        <Icon v-if="locale === lang.code" name="mdi:check" class="selected-icon" />
      </button>
    </div>
  </section>
</template>

<style scoped>
.settings-section { padding: 2rem 0; border-bottom: 1px solid var(--border); }
.section-heading { display: flex; align-items: end; justify-content: space-between; gap: 1rem; }
.section-number { color: var(--portfolio-accent); font-size: .65rem; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; }
h3 { margin-top: .55rem; font-size: 1.35rem; font-weight: 600; letter-spacing: -.025em; }
.section-icon { width: 1.35rem; height: 1.35rem; color: var(--muted); }
.section-copy { margin-top: .65rem; color: var(--muted); font-size: .875rem; line-height: 1.6; }
.language-list { margin-top: 1.25rem; border-top: 1px solid var(--border); }
.language-option { display: flex; align-items: center; gap: 1rem; width: 100%; padding: .95rem .25rem; border-bottom: 1px solid var(--border); text-align: left; transition: color .2s; }
.language-option:hover, .language-option.selected { color: var(--portfolio-accent); }
.language-option:focus-visible { outline: 2px solid var(--portfolio-accent); outline-offset: -2px; }
.language-code { min-width: 2rem; color: var(--muted); font-size: .7rem; font-weight: 700; letter-spacing: .1em; }
.language-name { flex: 1; color: var(--text); font-size: .9rem; font-weight: 600; }
.selected-icon { width: 1.1rem; height: 1.1rem; }
</style>
