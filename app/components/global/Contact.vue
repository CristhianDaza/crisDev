<script setup>
import { contactEmail, socialMediaLinks } from '~/data/constants'

const email = contactEmail
const linkedInUrl = socialMediaLinks.find((link) => link.name === 'social.linkedin')?.url
const copyState = ref('')
let copyTimer

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(email)
    copyState.value = 'copied'
  } catch {
    copyState.value = 'copyError'
  }
  clearTimeout(copyTimer)
  copyTimer = setTimeout(() => { copyState.value = '' }, 3000)
}

onUnmounted(() => clearTimeout(copyTimer))
</script>

<template>
  <div class="mx-auto max-w-5xl">
    <div class="mb-12 text-center">
      <h2 class="mb-4 text-4xl font-bold text-text md:text-5xl">
        {{ $t('contact.title') }}
      </h2>
      <p class="mx-auto max-w-2xl text-lg text-muted">
        {{ $t('contact.description') }}
      </p>
    </div>

    <div class="grid gap-6" :class="email ? 'md:grid-cols-2' : 'max-w-lg mx-auto'">
      <div v-if="email" class="rounded-2xl border border-border bg-surface p-8 shadow-card">
        <Icon name="mdi:email-outline" class="mb-4 h-8 w-8 text-primary" />
        <h3 class="mb-2 text-xl font-semibold text-text">{{ $t('contact.emailTitle') }}</h3>
        <p class="mb-5 text-muted">{{ $t('contact.emailDescription') }}</p>
        <a :href="`mailto:${email}`" class="break-all font-medium text-primary hover:underline">{{ email }}</a>
        <div class="mt-6 flex flex-wrap gap-3">
          <UIButton :href="`mailto:${email}`" icon="mdi:arrow-top-right">{{ $t('contact.writeEmail') }}</UIButton>
          <UIButton variant="secondary" icon="mdi:content-copy" @click="copyEmail">{{ $t('contact.copyEmail') }}</UIButton>
        </div>
        <p v-if="copyState" class="mt-3 text-sm text-muted" role="status">{{ $t(`contact.${copyState}`) }}</p>
      </div>

      <div v-if="linkedInUrl" class="rounded-2xl border border-border bg-surface p-8 shadow-card">
        <Icon name="mdi:linkedin" class="mb-4 h-8 w-8 text-primary" />
        <h3 class="mb-2 text-xl font-semibold text-text">LinkedIn</h3>
        <p class="mb-6 text-muted">{{ $t('contact.linkedinDescription') }}</p>
        <UIButton :href="linkedInUrl" target="_blank" rel="noopener noreferrer" variant="secondary" icon="mdi:arrow-top-right">
          {{ $t('contact.visitLinkedin') }}
        </UIButton>
      </div>
    </div>
  </div>
</template>
