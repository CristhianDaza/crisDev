<script setup>
import { mainMenu, projects, siteUrl } from '~/data/constants';

definePageMeta({
  key: (route) => route.path,
});

const navigationItems = mainMenu;
const route = useRoute();
const { t, locale } = useI18n();
const projectIndex = projects.findIndex((item) => item.slug === route.params.slug);

if (projectIndex === -1) {
  throw createError({ statusCode: 404, statusMessage: t('projects.projectNotFound') });
}

const project = projects[projectIndex];
const nextProject = projects[(projectIndex + 1) % projects.length];
const projectUrl = `${siteUrl}/projects/${project.slug}`;
const projectImage = project.image
  ? new URL(project.image, siteUrl).href
  : `${siteUrl}/og-image.jpg`;

useHead(() => {
  const title = `${t(project.title)} | Cristhian Daza`;
  const description = t(project.shortDescription);

  return {
    htmlAttrs: { lang: locale.value },
    title,
    meta: [
      { name: 'description', content: description },
      {
        name: 'keywords',
        content: `${project.technologies.join(', ')}, frontend developer, Cristhian Daza`,
      },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:url', content: projectUrl },
      { property: 'og:image', content: projectImage },
      { property: 'og:image:secure_url', content: projectImage },
      { property: 'og:image:alt', content: t(project.title) },
      { property: 'og:locale', content: locale.value === 'es' ? 'es_ES' : 'en_US' },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: description },
      { name: 'twitter:url', content: projectUrl },
      { name: 'twitter:image', content: projectImage },
      { name: 'twitter:image:alt', content: t(project.title) },
    ],
    link: [{ rel: 'canonical', href: projectUrl }],
    script: [
      {
        key: 'project-structured-data',
        type: 'application/ld+json',
        innerHTML: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'CreativeWork',
          name: t(project.title),
          description,
          author: { '@type': 'Person', name: 'Cristhian Daza', url: siteUrl },
          url: projectUrl,
          image: projectImage,
          inLanguage: locale.value,
        }),
      },
    ],
  };
});
</script>

<template>
  <div class="project-page">
    <CdHeader :menus="navigationItems" />
    <main class="project-main mx-auto max-w-7xl px-6">
      <NuxtLink class="back-link" to="/#projects"
        ><Icon name="mdi:arrow-left" /> {{ $t('projects.backToProjects') }}</NuxtLink
      >

      <header class="project-heading">
        <div>
          <p class="eyebrow">
            <span class="eyebrow-line" /> {{ $t('projects.projectType') }} / {{ project.date }}
          </p>
          <h1>{{ $t(project.title) }}<span>.</span></h1>
          <p class="project-lead">{{ $t(project.shortDescription) }}</p>
        </div>
        <div class="project-actions">
          <a
            v-if="project.projectUrl"
            :href="project.projectUrl"
            class="editorial-button"
            rel="noopener noreferrer"
            target="_blank"
          >
            {{ $t('projects.viewProjectLive') }} <Icon class="h-5 w-5" name="mdi:arrow-top-right" />
          </a>
          <a
            v-if="project.githubUrl"
            :href="project.githubUrl"
            class="editorial-link"
            rel="noopener noreferrer"
            target="_blank"
          >
            {{ $t('projects.viewCodeInGitHub') }} <Icon name="mdi:arrow-top-right" />
          </a>
        </div>
      </header>

      <figure v-if="project.image" class="project-cover">
        <img :alt="$t(project.title)" :src="project.image" fetchpriority="high" />
      </figure>

      <section class="detail-section about-section">
        <p class="eyebrow"><span class="eyebrow-line" /> 01 / {{ $t('projects.aboutProject') }}</p>
        <div>
          <h2>{{ $t('projects.projectOverview') }}</h2>
          <p class="body-copy">{{ $t(project.fullDescription) }}</p>
        </div>
      </section>

      <section v-if="project.imageDetail" class="detail-section mobile-showcase">
        <p class="eyebrow"><span class="eyebrow-line" /> {{ $t('projects.mobileView') }}</p>
        <div>
          <h2>{{ $t('projects.mobileView') }}</h2>
          <figure class="mobile-preview">
            <img
              :alt="$t('projects.mobileImageAlt', { name: $t(project.title) })"
              :src="project.imageDetail"
              loading="lazy"
            />
          </figure>
        </div>
      </section>

      <section v-if="project.highlights?.length" class="detail-section">
        <p class="eyebrow"><span class="eyebrow-line" /> 02 / {{ $t('projects.highlights') }}</p>
        <div>
          <h2>{{ $t('projects.highlights') }}</h2>
          <ol class="highlights-list">
            <li v-for="(highlight, index) in project.highlights" :key="highlight">
              <span class="highlight-number">{{ String(index + 1).padStart(2, '0') }}</span>
              <span>{{ $t(highlight) }}</span>
            </li>
          </ol>
        </div>
      </section>

      <section class="detail-section">
        <p class="eyebrow">
          <span class="eyebrow-line" /> 03 / {{ $t('projects.technologiesUsed') }}
        </p>
        <div>
          <h2>{{ $t('projects.technologiesUsed') }}</h2>
          <ul class="technology-list">
            <li v-for="technology in project.technologies" :key="technology">{{ technology }}</li>
          </ul>
        </div>
      </section>

      <section class="next-project">
        <p class="eyebrow"><span class="eyebrow-line" /> {{ $t('projects.nextProject') }}</p>
        <NuxtLink :to="`/projects/${nextProject.slug}`" class="next-project-link">
          <span>{{ $t(nextProject.title) }}</span><Icon name="mdi:arrow-right" />
        </NuxtLink>
        <NuxtLink :to="`/projects/${nextProject.slug}`" class="editorial-link"
          >{{ $t('projects.exploreNext') }} <Icon name="mdi:arrow-right"
        /></NuxtLink>
      </section>
    </main>
    <CdFooter />
    <CdSettings />
    <CdScrollToTop />
  </div>
</template>

<style scoped>
.project-main {
  padding-top: 9rem;
  padding-bottom: 6rem;
}
.back-link {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  color: var(--muted);
  font-size: 0.85rem;
  font-weight: 600;
  transition: color 0.2s;
}
.back-link:hover {
  color: var(--portfolio-accent);
}
.project-heading {
  display: grid;
  gap: 2rem;
  margin: 3.5rem 0;
}
h1 {
  margin-top: 1.3rem;
  font-size: clamp(3rem, 7vw, 6rem);
  font-weight: 600;
  line-height: 1.03;
  letter-spacing: -0.06em;
  overflow-wrap: anywhere;
}
h1 span {
  color: var(--portfolio-accent);
}
.project-lead {
  max-width: 44rem;
  margin-top: 1.5rem;
  color: var(--muted);
  font-size: clamp(1rem, 1.6vw, 1.2rem);
  line-height: 1.8;
}
.project-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1.5rem;
}
.project-cover {
  overflow: hidden;
  background: var(--surface);
  border: 1px solid var(--border);
}
.project-cover img {
  width: 100%;
  height: auto;
  display: block;
}
.detail-section {
  display: grid;
  gap: 1.5rem;
  padding: 3.5rem 0;
  border-bottom: 1px solid var(--border);
}
.detail-section h2 {
  font-size: clamp(1.7rem, 3vw, 2.35rem);
  font-weight: 600;
  letter-spacing: -0.035em;
  line-height: 1.15;
}
.body-copy {
  max-width: 48rem;
  margin-top: 1.25rem;
  color: var(--muted);
  font-size: 1.05rem;
  line-height: 1.9;
  white-space: pre-line;
}
.mobile-preview {
  display: flex;
  justify-content: center;
  margin-top: 1.5rem;
  padding: clamp(1.5rem, 5vw, 3rem);
  border: 1px solid var(--border);
  background: var(--surface);
}
.mobile-preview img {
  display: block;
  width: min(100%, 18rem);
  height: auto;
  border: 1px solid var(--border);
}
.highlights-list {
  margin-top: 1.5rem;
  border-top: 1px solid var(--border);
}
.highlights-list li {
  display: grid;
  grid-template-columns: 2.5rem 1fr;
  gap: 1rem;
  padding: 1.1rem 0;
  border-bottom: 1px solid var(--border);
  color: var(--muted);
  line-height: 1.7;
}
.highlight-number {
  color: var(--portfolio-accent);
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.08em;
}
.technology-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem 1.5rem;
  margin-top: 1.5rem;
  color: var(--muted);
  line-height: 1.7;
}
.next-project {
  padding-top: 4rem;
}
.next-project-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin: 1.5rem 0;
  font-family: var(--font-headings), sans-serif;
  font-size: clamp(2rem, 5vw, 4rem);
  font-weight: 600;
  letter-spacing: -0.045em;
  line-height: 1.1;
  transition: color 0.2s;
}
.next-project-link:hover {
  color: var(--portfolio-accent);
}
.next-project-link svg {
  flex: none;
}
a:focus-visible {
  outline: 2px solid var(--portfolio-accent);
  outline-offset: 4px;
}
@media (min-width: 768px) {
  .project-main {
    padding-top: 10rem;
    padding-bottom: 8rem;
  }
  .project-heading {
    grid-template-columns: 1fr auto;
    align-items: end;
    gap: 3rem;
  }
  .project-actions {
    flex-direction: column;
    align-items: flex-start;
    padding-bottom: 0.4rem;
  }
  .detail-section {
    grid-template-columns: 1fr 2fr;
    gap: 2rem;
    padding: 5rem 0;
  }
  .next-project {
    padding-top: 5rem;
  }
}
</style>
