<script setup>
const props = defineProps({
  isOpen: { type: Boolean, default: false },
  trigger: { type: Object, default: null },
});
const emit = defineEmits(['close']);
const panel = ref(null);
const closeButton = ref(null);
let previousStyles = null;

function close() {
  emit('close');
}

function handleKeydown(event) {
  if (!props.isOpen) return;
  if (event.key === 'Escape') {
    event.preventDefault();
    close();
    return;
  }
  if (event.key !== 'Tab' || !panel.value) return;
  const items = [
    ...panel.value.querySelectorAll(
      'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
    ),
  ];
  if (!items.length) return;
  const first = items[0];
  const last = items[items.length - 1];
  if (
    event.shiftKey &&
    (document.activeElement === first || !panel.value.contains(document.activeElement))
  ) {
    event.preventDefault();
    last.focus();
  } else if (
    !event.shiftKey &&
    (document.activeElement === last || !panel.value.contains(document.activeElement))
  ) {
    event.preventDefault();
    first.focus();
  }
}

function unlockScroll() {
  if (!previousStyles) return;
  document.documentElement.style.overflow = previousStyles.htmlOverflow;
  document.body.style.overflow = previousStyles.bodyOverflow;
  document.body.style.paddingRight = previousStyles.bodyPaddingRight;
  previousStyles = null;
}

watch(
  () => props.isOpen,
  async (open) => {
    if (!import.meta.client) return;
    if (open) {
      previousStyles = {
        htmlOverflow: document.documentElement.style.overflow,
        bodyOverflow: document.body.style.overflow,
        bodyPaddingRight: document.body.style.paddingRight,
      };
      const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
      if (scrollbarWidth > 0) document.body.style.paddingRight = `${scrollbarWidth}px`;
      await nextTick();
      if (props.isOpen) closeButton.value?.focus();
    } else {
      unlockScroll();
      props.trigger?.focus();
    }
  }
);

onMounted(() => window.addEventListener('keydown', handleKeydown));
onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeydown);
  unlockScroll();
});
</script>

<template>
  <Teleport to="body">
    <Transition
      enter-active-class="settings-enter-active"
      enter-from-class="settings-enter-from"
      leave-active-class="settings-leave-active"
      leave-to-class="settings-leave-to"
    >
      <div v-if="isOpen" class="settings-overlay" @click.self="close">
        <div
          id="settings-panel"
          ref="panel"
          aria-labelledby="settings-title"
          aria-modal="true"
          class="settings-panel"
          role="dialog"
        >
          <header class="panel-header">
            <div>
              <p class="panel-label"><span /> CrisDev / {{ $t('settings.title') }}</p>
              <h2 id="settings-title">
                {{ $t('settings.title') }}<span class="title-dot">.</span>
              </h2>
            </div>
            <button
              ref="closeButton"
              :aria-label="$t('global.close')"
              class="close-button"
              type="button"
              @click="close"
            >
              <Icon class="h-5 w-5" name="mdi:close" />
            </button>
          </header>
          <div class="panel-content">
            <CdSeLanguage />
            <CdSeTheme />
          </div>
          <footer class="panel-footer">{{ $t('settings.footer') }}</footer>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.settings-overlay {
  position: fixed;
  inset: 0;
  z-index: 100;
  background: rgb(0 0 0 / 0.55);
}
.settings-panel {
  position: absolute;
  inset: 0 auto 0 0;
  display: flex;
  flex-direction: column;
  width: min(100%, 28rem);
  height: 100%;
  overflow: hidden;
  border-right: 1px solid var(--border);
  background: var(--bg);
  color: var(--text);
  box-shadow: 12px 0 40px rgb(0 0 0 / 0.18);
}
.panel-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
  padding: 2rem 1.75rem 1.75rem;
  border-bottom: 1px solid var(--border);
}
.panel-label {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  color: var(--portfolio-accent);
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 0.13em;
  text-transform: uppercase;
}
.panel-label span {
  width: 1.5rem;
  height: 1px;
  background: currentColor;
}
.panel-header h2 {
  margin-top: 0.9rem;
  font-size: clamp(1.9rem, 7vw, 2.6rem);
  font-weight: 600;
  line-height: 1.1;
  letter-spacing: -0.045em;
}
.title-dot {
  color: var(--portfolio-accent);
}
.close-button {
  display: grid;
  flex: none;
  width: 2.5rem;
  height: 2.5rem;
  place-items: center;
  border: 1px solid var(--border);
  color: var(--muted);
  transition:
    color 0.2s,
    border-color 0.2s;
}
.close-button:hover {
  color: var(--text);
  border-color: var(--portfolio-accent);
}
.close-button:focus-visible {
  outline: 2px solid var(--portfolio-accent);
  outline-offset: 3px;
}
.panel-content {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 0 1.75rem;
}
.panel-footer {
  padding: 1.25rem 1.75rem;
  border-top: 1px solid var(--border);
  color: var(--muted);
  font-size: 0.75rem;
  line-height: 1.5;
}
.settings-enter-active,
.settings-leave-active {
  transition: opacity 0.25s ease;
}
.settings-enter-active .settings-panel,
.settings-leave-active .settings-panel {
  transition: transform 0.25s ease;
}
.settings-enter-from,
.settings-leave-to {
  opacity: 0;
}
.settings-enter-from .settings-panel,
.settings-leave-to .settings-panel {
  transform: translateX(-100%);
}
@supports (height: 100dvh) {
  .settings-panel {
    height: 100dvh;
  }
}
@media (prefers-reduced-motion: reduce) {
  .settings-enter-active,
  .settings-leave-active,
  .settings-enter-active .settings-panel,
  .settings-leave-active .settings-panel {
    transition: none;
  }
}
</style>
