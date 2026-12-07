<script setup>
import { contactEmail, socialMediaLinks } from '~/data/constants';

const email = contactEmail;
const linkedInUrl = socialMediaLinks.find((link) => link.name === 'social.linkedin')?.url;
const copyState = ref('');
let copyTimer;

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(email);
    copyState.value = 'copied';
  } catch {
    copyState.value = 'copyError';
  }
  clearTimeout(copyTimer);
  copyTimer = setTimeout(() => {
    copyState.value = '';
  }, 3000);
}

onUnmounted(() => clearTimeout(copyTimer));
</script>

<template>
  <div class="">
    <div class="section-intro">
      <p class="eyebrow"><span class="eyebrow-line" /> 04 / {{ $t('menu.contact') }}</p>
      <div>
        <h2 class="section-title">
          {{ $t('contact.title') }}
        </h2>
        <p class="section-description">
          {{ $t('contact.description') }}
        </p>
      </div>
    </div>

    <div :class="email ? 'md:grid-cols-2' : 'max-w-lg mx-auto'" class="grid gap-6">
      <div v-if="email" class="border-t border-border py-8">
        <Icon class="mb-4 h-8 w-8 text-primary" name="mdi:email-outline" />
        <h3 class="mb-2 text-xl font-semibold text-text">{{ $t('contact.emailTitle') }}</h3>
        <p class="mb-5 text-muted">{{ $t('contact.emailDescription') }}</p>
        <a :href="`mailto:${email}`" class="break-all font-medium text-primary hover:underline">{{
          email
        }}</a>
        <div class="mt-6 flex flex-wrap gap-3">
          <UIButton :href="`mailto:${email}`" icon="mdi:arrow-top-right">{{
            $t('contact.writeEmail')
          }}</UIButton>
          <UIButton icon="mdi:content-copy" variant="secondary" @click="copyEmail">{{
            $t('contact.copyEmail')
          }}</UIButton>
        </div>
        <p v-if="copyState" class="mt-3 text-sm text-muted" role="status">
          {{ $t(`contact.${copyState}`) }}
        </p>
      </div>

      <div v-if="linkedInUrl" class="border-t border-border py-8">
        <Icon class="mb-4 h-8 w-8 text-primary" name="mdi:linkedin" />
        <h3 class="mb-2 text-xl font-semibold text-text">LinkedIn</h3>
        <p class="mb-6 text-muted">{{ $t('contact.linkedinDescription') }}</p>
        <UIButton
          :href="linkedInUrl"
          icon="mdi:arrow-top-right"
          rel="noopener noreferrer"
          target="_blank"
          variant="secondary"
        >
          {{ $t('contact.visitLinkedin') }}
        </UIButton>
      </div>
    </div>
  </div>
</template>
