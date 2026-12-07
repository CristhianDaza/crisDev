<script setup>
import { mainMenu } from '~/data/constants';

const navigationItems = mainMenu;
const { setSectionSeo, resetSeo } = useSeo();
const { locale } = useI18n();
const route = useRoute();
useHead({
  htmlAttrs: {
    lang: locale.value,
  },
});

watch(locale, (newLocale) => {
  useHead({
    htmlAttrs: {
      lang: newLocale,
    },
  });
});

watch(
  () => route.hash,
  (newHash) => {
    if (!newHash || newHash === '#home') {
      resetSeo();
    } else {
      const sectionId = newHash.replace('#', '');
      if (sectionId && sectionId !== 'home') {
        setSectionSeo(sectionId);
      }
    }
  },
  { immediate: true }
);

onMounted(() => {
  if (!route.hash || route.hash === '#home') {
    resetSeo();
  }
});
</script>

<template>
  <div class="overflow-x-hidden w-full">
    <main>
      <CdHeader :menus="navigationItems" />
    </main>

    <section id="home" class="scroll-mt-24">
      <CdHero />
    </section>

    <section id="projects" class="mx-auto max-w-7xl scroll-mt-24 px-6 py-16 md:py-24">
      <CdProjects />
    </section>

    <section id="experience" class="mx-auto max-w-7xl scroll-mt-24 px-6 py-16 md:py-24">
      <CdExperience />
    </section>

    <section id="skills" class="mx-auto max-w-7xl scroll-mt-24 px-6 py-16 md:py-24">
      <CdSkills />
    </section>

    <section id="contact" class="mx-auto max-w-7xl scroll-mt-24 px-6 py-16 md:py-24">
      <CdContact />
    </section>

    <CdFooter />
    <CdSettings />
    <CdScrollToTop />
  </div>
</template>
