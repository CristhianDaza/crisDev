<script setup>
import { skillCategories } from '~/data/constants';

const categories = skillCategories;
</script>

<template>
  <div>
    <div class="section-intro">
      <p class="eyebrow"><span class="eyebrow-line" /> 03 / {{ $t('menu.skills') }}</p>
      <div>
        <h2 class="section-title">{{ $t('skills.title') }}</h2>
        <p class="section-description">{{ $t('skills.description') }}</p>
      </div>
    </div>
    <div class="skills-grid">
      <article v-for="(category, index) in categories" :key="category.id" class="skill-group">
        <div class="mb-6 flex items-center justify-between">
          <h3>{{ $t(category.name) }}</h3>
          <span class="eyebrow">0{{ index + 1 }}</span>
        </div>
        <ul>
          <li v-for="skill in category.skills" :key="skill.name">{{ skill.name }}</li>
        </ul>
      </article>
    </div>
  </div>
</template>
