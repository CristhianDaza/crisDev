<script setup>
import { projects } from '~/data/constants'

const selectedProject = ref(null)
const isProjectDetailOpen = ref(false)
const showAll = ref(false)
const { setProjectSeo, resetSeo } = useSeo()
const featuredProjects = computed(() => projects.filter(project => project.featured))
const otherProjects = computed(() => projects.filter(project => !project.featured))

function openProject(project) {
  selectedProject.value = project
  isProjectDetailOpen.value = true
  setProjectSeo(project)
}

function closeProjectDetail() {
  isProjectDetailOpen.value = false
  resetSeo()
  setTimeout(() => { selectedProject.value = null }, 300)
}
</script>

<template>
  <div>
    <div class="section-intro">
      <p class="eyebrow"><span class="eyebrow-line" /> 01 / {{ $t('menu.projects') }}</p>
      <div><h2 class="section-title">{{ $t('projects.title') }}</h2><p class="section-description">{{ $t('projects.description') }}</p></div>
    </div>
    <div class="featured-list">
      <article v-for="(project, index) in featuredProjects" :key="project.id" class="featured-project">
        <button type="button" class="project-image" :aria-label="$t('projects.openDetails', { name: $t(project.title) })" @click="openProject(project)">
          <img :src="project.image" :alt="$t(project.title)" loading="lazy">
          <span class="project-image-arrow" aria-hidden="true">↗</span>
        </button>
        <div class="project-copy">
          <p class="eyebrow">0{{ index + 1 }} <span class="mx-2 text-border">/</span> {{ project.date }} <span class="mx-2 text-border">/</span> {{ $t('projects.featured') }}</p>
          <h3>{{ $t(project.title) }}</h3>
          <p class="project-description">{{ $t(project.shortDescription) }}</p>
          <p class="project-tech">{{ project.technologies.slice(0, 4).join(' / ') }}</p>
          <div class="flex flex-wrap items-center gap-x-6 gap-y-3">
            <button type="button" class="editorial-link" @click="openProject(project)">{{ $t('projects.detailsLink') }} <Icon name="mdi:arrow-right" /></button>
            <a v-if="project.projectUrl" :href="project.projectUrl" target="_blank" rel="noopener noreferrer" class="editorial-link muted-link">{{ $t('projects.viewProject') }} <Icon name="mdi:arrow-top-right" /></a>
          </div>
        </div>
      </article>
    </div>
    <div class="mt-12 border-t border-border pt-7">
      <button type="button" class="editorial-link" :aria-expanded="showAll" @click="showAll = !showAll">{{ $t(showAll ? 'projects.hideOther' : 'projects.showOther') }} <Icon :name="showAll ? 'mdi:minus' : 'mdi:plus'" /></button>
      <div v-if="showAll" class="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <CdPrCard v-for="project in otherProjects" :key="project.id" :project="project" @open-project="openProject" />
      </div>
    </div>
    <CdPrDetail v-if="selectedProject" :project="selectedProject" :is-open="isProjectDetailOpen" @close="closeProjectDetail" />
  </div>
</template>
