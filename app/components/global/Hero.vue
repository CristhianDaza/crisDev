<script setup>
import photoUrl from '../../assets/images/image-cris_old.png';
import { socialMediaLinks } from '~/data/constants';

const socialLinks = socialMediaLinks;
const experience = computed(() => calculateYearsOfExperience());
</script>

<template>
  <div
    class="hero-layout mx-auto grid max-w-7xl items-center gap-12 px-6 pb-16 pt-32 md:pb-24 md:pt-40 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20"
  >
    <div class="hero-copy">
      <p class="eyebrow mb-7"><span class="eyebrow-line" /> {{ $t('hero.editorialLabel') }}</p>
      <h1 class="hero-title text-text">
        <span>{{ $t('hero.greeting') }}</span>
        <strong>{{ $t('hero.name') }}<span class="text-accent">.</span></strong>
      </h1>
      <p class="mt-7 max-w-xl text-lg leading-8 text-muted md:text-xl">
        {{ $t('hero.description', { years: experience }) }}
      </p>
      <div class="mt-9 flex flex-wrap items-center gap-4">
        <NuxtLink :to="{ path: '/', hash: '#projects' }" class="editorial-button"
          >{{ $t('hero.projectsButton') }} <Icon class="h-5 w-5" name="mdi:arrow-down-right"
        /></NuxtLink>
        <NuxtLink :to="{ path: '/', hash: '#contact' }" class="editorial-link"
          >{{ $t('hero.contactButton') }} <Icon class="h-4 w-4" name="mdi:arrow-right"
        /></NuxtLink>
      </div>
      <div class="mt-12 flex items-center gap-5 border-t border-border pt-6">
        <span class="eyebrow">{{ $t('hero.findMe') }}</span>
        <a
          v-for="social in socialLinks"
          :key="social.name"
          :aria-label="$t(social.name)"
          :href="social.url"
          class="text-muted transition-colors hover:text-accent"
          rel="noopener noreferrer"
          target="_blank"
        >
          <Icon :name="social.icon" class="h-5 w-5" />
        </a>
      </div>
    </div>
    <figure class="hero-portrait mx-auto w-full max-w-md">
      <div class="portrait-image">
        <img :alt="$t('global.altImagePerfil')" :src="photoUrl" fetchpriority="high" />
      </div>
      <figcaption
        class="mt-4 flex justify-between gap-3 text-xs uppercase tracking-widest text-muted"
      >
        <span>Cristhian Daza</span><span>Frontend / Open Source</span>
      </figcaption>
    </figure>
  </div>
</template>
