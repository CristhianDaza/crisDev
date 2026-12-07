<script setup>
defineProps({
  project: { type: Object, required: true },
});
</script>

<template>
  <article class="other-project">
    <NuxtLink
      :aria-label="$t('projects.openDetails', { name: $t(project.title) })"
      :to="`/projects/${project.slug}`"
      class="other-project-image"
    >
      <img v-if="project.image" :alt="$t(project.title)" :src="project.image" loading="lazy" />
      <span aria-hidden="true" class="image-arrow"><Icon name="mdi:arrow-top-right" /></span>
    </NuxtLink>
    <div class="other-project-content">
      <p class="eyebrow">{{ project.date }}</p>
      <h3>
        <NuxtLink :to="`/projects/${project.slug}`">{{ $t(project.title) }}</NuxtLink>
      </h3>
      <p class="other-description">{{ $t(project.shortDescription) }}</p>
      <p class="other-tech">{{ project.technologies.slice(0, 3).join(' / ') }}</p>
      <NuxtLink :to="`/projects/${project.slug}`" class="editorial-link"
        >{{ $t('projects.detailsLink') }} <Icon name="mdi:arrow-right"
      /></NuxtLink>
    </div>
  </article>
</template>

<style scoped>
.other-project {
  min-width: 0;
  border-bottom: 1px solid var(--border);
}
.other-project-image {
  position: relative;
  display: block;
  overflow: hidden;
  background: var(--surface);
}
.other-project-image img {
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
  object-position: top;
  transition: transform 0.4s;
}
.other-project-image:hover img {
  transform: scale(1.025);
}
.image-arrow {
  position: absolute;
  right: 0.75rem;
  bottom: 0.75rem;
  display: grid;
  width: 2.5rem;
  height: 2.5rem;
  place-items: center;
  background: var(--bg);
  color: var(--text);
}
.other-project-content {
  padding: 1.5rem 0 2rem;
}
h3 {
  margin-top: 0.75rem;
  font-size: 1.4rem;
  font-weight: 600;
  letter-spacing: -0.03em;
}
h3 a:hover {
  color: var(--portfolio-accent);
}
.other-description {
  margin-top: 0.75rem;
  color: var(--muted);
  line-height: 1.7;
}
.other-tech {
  margin: 1rem 0 1.5rem;
  color: var(--muted);
  font-size: 0.75rem;
  font-weight: 600;
  line-height: 1.7;
}
</style>
