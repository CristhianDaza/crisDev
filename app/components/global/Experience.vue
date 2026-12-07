<script setup>
import { experiences } from '~/data/constants';

const { locale, t } = useI18n();
const sortedExperiences = computed(() =>
  experiences
    .slice()
    .sort(
      (a, b) =>
        b.startDate.year * 12 + b.startDate.month - (a.startDate.year * 12 + a.startDate.month)
    )
);
function formatDate(date) {
  if (!date) return t('experience.present');
  return new Intl.DateTimeFormat(locale.value, {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(date.year, date.month - 1)));
}
</script>

<template>
  <div>
    <div class="section-intro">
      <p class="eyebrow"><span class="eyebrow-line" /> 02 / {{ $t('menu.experience') }}</p>
      <div>
        <h2 class="section-title">{{ $t('experience.title') }}</h2>
        <p class="section-description">{{ $t('experience.description') }}</p>
      </div>
    </div>
    <div class="experience-list">
      <article v-for="exp in sortedExperiences" :key="exp.id" class="experience-row">
        <p class="experience-date">
          {{ formatDate(exp.startDate) }} — {{ formatDate(exp.endDate) }}
        </p>
        <div>
          <h3 class="experience-title">{{ t(exp.position) }}</h3>
          <p class="mt-2 font-semibold text-accent">{{ t(exp.company) }}</p>
          <p class="mt-4 max-w-2xl leading-7 text-muted">{{ t(exp.description) }}</p>
          <p class="project-tech">{{ exp.technologies.join(' / ') }}</p>
        </div>
      </article>
    </div>
  </div>
</template>
