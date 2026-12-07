<script setup>
import logoUrl from '../../assets/images/main-logo-cris-dev.png';

const props = defineProps({
  menus: {
    type: Array,
    default: () => [],
  },
});

const route = useRoute();
const router = useRouter();
const hydrated = ref(false);
const isMenuOpen = ref(false);
const menuTrigger = ref(null);
const menuCloseButton = ref(null);
const mobileMenu = ref(null);
let savedScrollStyles = null;
const isScrolled = ref(false);
const isManualNavigation = ref(false);
const activeSection = ref(route.hash ? route.hash.slice(1) : 'home');
const skipHomeDetection = ref(false);
let manualNavigationTimeout = null;
let scrollDetectionTimeout = null;
let skipHomeDetectionTimeout = null;

const ensureHash = (href) => {
  if (!href) return '';
  return href.startsWith('#') ? href : `#${href}`;
};

const isActive = (href) => {
  if (!href) return false;
  const sectionId = href.startsWith('#') ? href.slice(1) : href;
  if (route.path === '/projects' || route.path.startsWith('/projects/')) {
    return sectionId === 'projects';
  }
  return route.path === '/' && activeSection.value === sectionId;
};

const closeMenu = (restoreFocus = false) => {
  if (!isMenuOpen.value) return;
  isMenuOpen.value = false;
  if (savedScrollStyles) {
    document.documentElement.style.overflow = savedScrollStyles.htmlOverflow;
    document.body.style.overflow = savedScrollStyles.bodyOverflow;
    document.body.style.paddingRight = savedScrollStyles.bodyPaddingRight;
    savedScrollStyles = null;
  }
  if (restoreFocus) nextTick(() => menuTrigger.value?.focus());
};

const toggleMenu = () => {
  if (isMenuOpen.value) {
    closeMenu(true);
    return;
  }

  savedScrollStyles = {
    htmlOverflow: document.documentElement.style.overflow,
    bodyOverflow: document.body.style.overflow,
    bodyPaddingRight: document.body.style.paddingRight,
  };
  const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
  isMenuOpen.value = true;
  document.documentElement.style.overflow = 'hidden';
  document.body.style.overflow = 'hidden';
  if (scrollbarWidth > 0) document.body.style.paddingRight = `${scrollbarWidth}px`;
  nextTick(() => menuCloseButton.value?.focus());
};

const handleScroll = () => {
  isScrolled.value = window.scrollY > 50;
  if (scrollDetectionTimeout) {
    clearTimeout(scrollDetectionTimeout);
  }

  scrollDetectionTimeout = setTimeout(() => {
    if (!isMenuOpen.value && hydrated.value && !isManualNavigation.value) {
      detectCurrentSection();
    }
  }, 150);
};

const detectCurrentSection = () => {
  if (typeof document === 'undefined' || !props.menus || route.path !== '/') return;
  if (isMenuOpen.value || isManualNavigation.value) return;

  const scrollY = window.scrollY;
  const windowHeight = window.innerHeight;

  const menuIds = props.menus
    .map((item) => {
      const id = item.id || '';
      return id.startsWith('#') ? id.substring(1) : id;
    })
    .filter(Boolean);

  if (menuIds.length === 0) return;

  if (scrollY < 100) {
    if (skipHomeDetection.value) return;
    activeSection.value = 'home';
    return;
  }

  let currentSection = null;
  let maxVisibility = 0;

  menuIds.forEach((sectionId) => {
    if (sectionId.startsWith('__') || sectionId === 'teleports') return;

    const section = document.getElementById(sectionId);
    if (!section) return;

    try {
      const rect = section.getBoundingClientRect();
      const sectionTop = rect.top;
      const sectionBottom = rect.bottom;

      const visibleTop = Math.max(sectionTop, 0);
      const visibleBottom = Math.min(sectionBottom, windowHeight);
      const visibleHeight = Math.max(0, visibleBottom - visibleTop);

      const isNearTop = sectionTop >= -50 && sectionTop <= 150;

      let score = visibleHeight;
      if (isNearTop) {
        score += 200;
      }

      if (score > maxVisibility && visibleHeight > 100) {
        maxVisibility = score;
        currentSection = sectionId;
      }
    } catch {
      console.warn('Detecting section failed for:', sectionId);
    }
  });

  if (currentSection) {
    activeSection.value = currentSection;
  }
};

const scheduleManualNavigationReset = (duration = 1000) => {
  isManualNavigation.value = true;
  if (manualNavigationTimeout) {
    clearTimeout(manualNavigationTimeout);
  }
  manualNavigationTimeout = setTimeout(() => {
    isManualNavigation.value = false;
    detectCurrentSection();
  }, duration);
};

const scrollIntoViewById = (
  id,
  behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
) => {
  if (!id || typeof document === 'undefined') return false;
  const el = document.getElementById(id);
  if (!el) return false;
  el.scrollIntoView({ behavior, block: 'start' });
  return true;
};

const handleInitialHashNavigation = () => {
  if (!import.meta.client) return;
  const hash = route.hash;
  if (!hash || hash === '#home') return;

  const sectionId = hash.slice(1);
  if (!document.getElementById(sectionId)) return;
  activeSection.value = sectionId;

  if (skipHomeDetectionTimeout) {
    clearTimeout(skipHomeDetectionTimeout);
  }
  skipHomeDetection.value = true;
  skipHomeDetectionTimeout = setTimeout(() => {
    skipHomeDetection.value = false;
  }, 2000);

  scheduleManualNavigationReset(1200);
  nextTick(() => {
    requestAnimationFrame(() => {
      scrollIntoViewById(sectionId, 'auto');
    });
  });
};

const scrollToSection = (href) => {
  if (!import.meta.client || !href) return;

  const hash = href.startsWith('#') ? href : `#${href}`;
  const id = hash.slice(1);

  if (route.path !== '/') {
    router.push({ path: '/', hash });
    return;
  }

  if (!document.getElementById(id)) return;

  activeSection.value = id;

  if (route.hash !== hash) {
    router.replace({ hash });
  }

  scheduleManualNavigationReset();
  scrollIntoViewById(id);
};

const navigateToSection = (event, id) => {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
    return;
  event.preventDefault();
  closeMenu();
  scrollToSection(id);
};

const goHome = (event) => {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
    return;
  closeMenu();
  if (route.path === '/') {
    event.preventDefault();
    scrollToSection('#home');
  }
};

onMounted(() => {
  hydrated.value = true;
  window.addEventListener('scroll', handleScroll, { passive: true });

  const onKeydown = (e) => {
    if (!isMenuOpen.value) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      closeMenu(true);
      return;
    }
    if (e.key !== 'Tab' || !mobileMenu.value) return;
    const items = [...mobileMenu.value.querySelectorAll('a[href], button:not([disabled])')];
    const first = items[0];
    const last = items[items.length - 1];
    if (
      e.shiftKey &&
      (document.activeElement === first || !mobileMenu.value.contains(document.activeElement))
    ) {
      e.preventDefault();
      last?.focus();
    } else if (
      !e.shiftKey &&
      (document.activeElement === last || !mobileMenu.value.contains(document.activeElement))
    ) {
      e.preventDefault();
      first?.focus();
    }
  };
  window.addEventListener('keydown', onKeydown);

  handleInitialHashNavigation();
  setTimeout(() => {
    detectCurrentSection();
  }, 100);

  onBeforeUnmount(() => {
    window.removeEventListener('scroll', handleScroll);
    window.removeEventListener('keydown', onKeydown);
    if (manualNavigationTimeout) {
      clearTimeout(manualNavigationTimeout);
    }
    if (scrollDetectionTimeout) {
      clearTimeout(scrollDetectionTimeout);
    }
    if (skipHomeDetectionTimeout) {
      clearTimeout(skipHomeDetectionTimeout);
    }
    closeMenu();
  });
});
</script>

<template>
  <div :class="{ 'is-scrolled': isScrolled }" class="header-wrap">
    <header class="site-header">
      <NuxtLink
        :aria-label="$t('menu.home')"
        :to="{ path: '/', hash: '#home' }"
        class="brand"
        @click="goHome"
      >
        <img :src="logoUrl" alt="" class="brand-logo" />
        <span class="brand-name">Cris<span>Dev</span><span class="brand-dot">.</span></span>
      </NuxtLink>

      <nav :aria-label="$t('menu.navigation')" class="desktop-nav">
        <ul>
          <li v-for="{ name, id } in menus" :key="id">
            <NuxtLink
              :aria-current="
                isActive(id) && (hydrated || route.path.startsWith('/projects/'))
                  ? 'page'
                  : undefined
              "
              :class="{
                'is-active': (hydrated || route.path.startsWith('/projects/')) && isActive(id),
              }"
              :to="{ path: '/', hash: ensureHash(id) }"
              class="nav-link"
              @click="navigateToSection($event, id)"
            >
              {{ $t(name) }}
            </NuxtLink>
          </li>
        </ul>
      </nav>

      <button
        ref="menuTrigger"
        :aria-expanded="isMenuOpen"
        :aria-label="$t('menu.open')"
        aria-controls="mobile-navigation"
        class="menu-trigger"
        type="button"
        @click="toggleMenu"
      >
        <Icon class="h-6 w-6" name="mdi:menu" />
      </button>
    </header>
  </div>

  <Teleport to="body">
    <Transition
      enter-active-class="menu-fade-enter-active"
      enter-from-class="menu-fade-enter-from"
      leave-active-class="menu-fade-leave-active"
      leave-to-class="menu-fade-leave-to"
    >
      <div v-if="isMenuOpen" class="mobile-overlay" @click.self="closeMenu(true)">
        <div
          id="mobile-navigation"
          ref="mobileMenu"
          :aria-label="$t('menu.navigation')"
          aria-modal="true"
          class="mobile-panel"
          role="dialog"
        >
          <div class="mobile-heading">
            <NuxtLink
              :aria-label="$t('menu.home')"
              :to="{ path: '/', hash: '#home' }"
              class="brand"
              @click="goHome"
            >
              <img :src="logoUrl" alt="" class="brand-logo" />
              <span class="brand-name">Cris<span>Dev</span><span class="brand-dot">.</span></span>
            </NuxtLink>
            <button
              ref="menuCloseButton"
              :aria-label="$t('global.close')"
              class="menu-trigger"
              type="button"
              @click="closeMenu(true)"
            >
              <Icon class="h-6 w-6" name="mdi:close" />
            </button>
          </div>
          <nav :aria-label="$t('menu.navigation')" class="mobile-nav">
            <p class="mobile-label">CrisDev / {{ $t('menu.navigation') }}</p>
            <ul>
              <li v-for="({ name, id }, index) in menus" :key="id">
                <NuxtLink
                  :aria-current="isActive(id) ? 'page' : undefined"
                  :class="{ 'is-active': isActive(id) }"
                  :to="{ path: '/', hash: ensureHash(id) }"
                  class="mobile-link"
                  @click="navigateToSection($event, id)"
                >
                  <span class="mobile-number">0{{ index + 1 }}</span>
                  <span>{{ $t(name) }}</span>
                  <Icon class="mobile-arrow" name="mdi:arrow-right" />
                </NuxtLink>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.header-wrap {
  position: fixed;
  inset: 0 0 auto;
  z-index: 50;
  padding: 0.75rem 1rem;
}
.site-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  max-width: 80rem;
  min-height: 4.25rem;
  margin: 0 auto;
  padding: 0 1.25rem;
  border: 1px solid var(--border);
  border-radius: 0.35rem;
  background: var(--surface);
  color: var(--text);
  transition: box-shadow 0.2s;
}
.is-scrolled .site-header {
  box-shadow: 0 6px 24px rgb(0 0 0 / 0.12);
}
.brand {
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  gap: 0.65rem;
  color: var(--text);
}
.brand-logo {
  width: 2rem;
  height: 1.65rem;
  object-fit: contain;
}
.brand-name {
  font-family: var(--font-headings), sans-serif;
  font-size: 1.2rem;
  font-weight: 700;
  letter-spacing: -0.055em;
}
.brand-name > span {
  font-family: inherit;
}
.brand-dot {
  color: var(--portfolio-accent);
}
.desktop-nav {
  display: none;
}
.desktop-nav ul {
  display: flex;
  align-items: center;
  gap: 0.25rem;
}
.nav-link {
  position: relative;
  display: inline-flex;
  align-items: center;
  min-height: 4.25rem;
  padding: 0 0.8rem;
  color: var(--muted);
  font-size: 0.78rem;
  font-weight: 600;
  transition: color 0.2s;
}
.nav-link::after {
  position: absolute;
  right: 0.8rem;
  bottom: 0.8rem;
  left: 0.8rem;
  height: 2px;
  background: var(--portfolio-accent);
  content: '';
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.2s;
}
.nav-link:hover,
.nav-link.is-active {
  color: var(--text);
}
.nav-link.is-active::after {
  transform: scaleX(1);
}
.menu-trigger {
  display: grid;
  width: 2.75rem;
  height: 2.75rem;
  place-items: center;
  border: 1px solid var(--border);
  color: var(--text);
  transition:
    color 0.2s,
    border-color 0.2s;
}
.menu-trigger:hover {
  color: var(--portfolio-accent);
  border-color: var(--portfolio-accent);
}
.brand:focus-visible,
.nav-link:focus-visible,
.menu-trigger:focus-visible,
.mobile-link:focus-visible {
  outline: 2px solid var(--portfolio-accent);
  outline-offset: 3px;
}
.mobile-overlay {
  position: fixed;
  inset: 0;
  z-index: 100;
  background: rgb(0 0 0 / 0.55);
}
.mobile-panel {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  overflow-y: auto;
  background: var(--bg);
  color: var(--text);
}
.mobile-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 5.75rem;
  padding: 1rem 1.5rem;
  border-bottom: 1px solid var(--border);
}
.mobile-nav {
  width: 100%;
  max-width: 32rem;
  margin: auto;
  padding: 2.5rem 1.5rem 4rem;
}
.mobile-label {
  margin-bottom: 1.5rem;
  color: var(--portfolio-accent);
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}
.mobile-nav ul {
  border-top: 1px solid var(--border);
}
.mobile-link {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1.05rem 0;
  border-bottom: 1px solid var(--border);
  font-family: var(--font-headings), sans-serif;
  font-size: clamp(1.3rem, 5vw, 1.7rem);
  font-weight: 600;
  letter-spacing: -0.03em;
  transition: color 0.2s;
}
.mobile-link:hover,
.mobile-link.is-active {
  color: var(--portfolio-accent);
}
.mobile-number {
  color: var(--muted);
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.08em;
}
.mobile-arrow {
  width: 1.15rem;
  height: 1.15rem;
  margin-left: auto;
}
.menu-fade-enter-active,
.menu-fade-leave-active {
  transition: opacity 0.2s ease;
}
.menu-fade-enter-from,
.menu-fade-leave-to {
  opacity: 0;
}
@media (min-width: 768px) {
  .header-wrap {
    padding: 0.75rem 1.5rem;
  }
  .desktop-nav {
    display: block;
  }
  .site-header > .menu-trigger {
    display: none;
  }
}
@media (min-width: 1024px) {
  .desktop-nav ul {
    gap: 1rem;
  }
}
@supports (height: 100dvh) {
  .mobile-panel {
    height: 100dvh;
  }
}
@media (prefers-reduced-motion: reduce) {
  .menu-fade-enter-active,
  .menu-fade-leave-active {
    transition: none;
  }
}
</style>
