export const useTheme = () => {
  const { t } = useI18n();
  const theme = useState('theme', () => 'default');
  const STORAGE_KEY = 'crisDev_theme';

  const themes = computed(() => [
    { value: 'default', label: t('settings.theme.default'), icon: 'mdi:theme-light-dark' },
    { value: 'dark', label: t('settings.theme.dark'), icon: 'mdi:weather-night' },
    { value: 'light', label: t('settings.theme.light'), icon: 'mdi:white-balance-sunny' },
  ]);

  const initializeTheme = () => {
    if (typeof window === 'undefined') return;

    let savedTheme;
    try {
      savedTheme = localStorage.getItem(STORAGE_KEY);
    } catch {
      savedTheme = null;
    }

    if (savedTheme && themes.value.some((t) => t.value === savedTheme)) {
      theme.value = savedTheme;
      applyTheme(savedTheme);
    } else {
      theme.value = 'default';
      applyTheme('default');
    }
  };

  const applyTheme = (newTheme) => {
    if (typeof document === 'undefined') return;
    const html = document.documentElement;
    html.classList.remove('default', 'dark', 'light');
    html.classList.add(newTheme);
  };

  const changeTheme = (newTheme) => {
    if (typeof window === 'undefined') return;

    theme.value = newTheme;
    try {
      localStorage.setItem(STORAGE_KEY, newTheme);
    } catch {
      // Apply the theme for this session even if storage is unavailable.
    }
    applyTheme(newTheme);
  };

  return {
    theme,
    themes,
    initializeTheme,
    changeTheme,
  };
};
