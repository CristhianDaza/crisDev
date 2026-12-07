<script setup>
const router = useRouter();
const isVisible = ref(false);

function handleScroll() {
  isVisible.value = window.scrollY > 300;
}

function scrollToTop() {
  const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ? 'instant'
    : 'smooth';
  const homeElement = document.getElementById('home');

  if (homeElement) {
    homeElement.scrollIntoView({ behavior, block: 'start' });
    router.replace({ hash: '#home' });
    return;
  }

  window.scrollTo({ top: 0, behavior });
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
});

onBeforeUnmount(() => {
  window.removeEventListener('scroll', handleScroll);
});
</script>

<template>
  <Transition
    enter-active-class="scroll-fade-enter-active"
    enter-from-class="scroll-fade-enter-from"
    leave-active-class="scroll-fade-leave-active"
    leave-to-class="scroll-fade-leave-to"
  >
    <div v-if="isVisible" class="scroll-top-position">
      <CdTooltip :delay="100" :offset="12" :show-arrow="false" position="left" variant="code">
        <button
          :aria-label="$t('global.upToTop')"
          class="scroll-top"
          type="button"
          @click="scrollToTop"
        >
          <Icon class="arrow-icon" name="mdi:arrow-up" />
        </button>
        <template #content>{{ $t('global.upToTop') }}</template>
      </CdTooltip>
    </div>
  </Transition>
</template>

<style scoped>
.scroll-top-position {
  position: fixed;
  right: 1rem;
  bottom: 1rem;
  z-index: 40;
}
.scroll-top {
  display: grid;
  width: 3rem;
  height: 3rem;
  place-items: center;
  border: 1px solid var(--border);
  border-radius: 0.35rem;
  background: var(--surface);
  color: var(--text);
  box-shadow: 0 4px 16px rgb(0 0 0 / 0.12);
  transition:
    color 0.2s,
    border-color 0.2s;
}
.scroll-top:hover {
  color: var(--portfolio-accent);
  border-color: var(--portfolio-accent);
}
.scroll-top:focus-visible {
  outline: 2px solid var(--portfolio-accent);
  outline-offset: 3px;
}
.arrow-icon {
  width: 1.25rem;
  height: 1.25rem;
  transition: transform 0.2s;
}
.scroll-top:hover .arrow-icon {
  transform: translateY(-2px);
}
.scroll-fade-enter-active,
.scroll-fade-leave-active {
  transition:
    opacity 0.2s,
    transform 0.2s;
}
.scroll-fade-enter-from,
.scroll-fade-leave-to {
  opacity: 0;
  transform: translateY(0.4rem);
}
@media (min-width: 640px) {
  .scroll-top-position {
    right: 1.5rem;
    bottom: 1.5rem;
  }
}
@media (prefers-reduced-motion: reduce) {
  .scroll-fade-enter-active,
  .scroll-fade-leave-active,
  .arrow-icon {
    transition: none;
  }
  .scroll-top:hover .arrow-icon {
    transform: none;
  }
}
</style>
