<template>
  <el-switch
    ref="my-switch"
    v-model="darkMode"
    :active-action-icon="Moon"
    :inactive-action-icon="Sunny"
    :before-change="changeTheme"
  />
</template>
<script setup>
  import { useDark, useToggle } from '@vueuse/core';
  import { Sunny, Moon } from '@element-plus/icons-vue';
  import { ref, watch, useTemplateRef, nextTick } from 'vue';

  const switchRef = useTemplateRef('my-switch');

  const isDark = useDark({
    storageKey: 'vitepress-theme-appearance',
  });
  const toggleDark = useToggle(isDark);

  const darkMode = ref(isDark.value);

  watch(
    () => isDark.value,
    (newVal) => {
      darkMode.value = newVal;
    }
  );

  watch(
    () => darkMode.value,
    (newVal) => {
      if (newVal !== isDark.value) {
        toggleDark();
      }
    }
  );

  const changeTheme = () => {
    return new Promise((resolve) => {
      const isAppearanceTransition =
        document.startViewTransition &&
        !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!isAppearanceTransition) {
        resolve(true);
        return;
      }
      const switchElement = switchRef.value.$el;
      const rect = switchElement.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;

      const endRadius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

      const ratioX = (100 * x) / innerWidth;
      const ratioY = (100 * y) / innerHeight;
      const referR = Math.hypot(innerWidth, innerHeight) / Math.SQRT2;
      const ratioR = (100 * endRadius) / referR;

      // @ts-expect-error: Transition API
      const transition = document.startViewTransition(async () => {
        resolve(true);
        await nextTick();
      });
      transition.ready.then(() => {
        const clipPath = [
          `circle(0% at ${ratioX}% ${ratioY}%)`,
          `circle(${ratioR}% at ${ratioX}% ${ratioY}%)`,
        ];
        document.documentElement.animate(
          {
            clipPath: isDark.value ? [...clipPath].reverse() : clipPath,
          },
          {
            duration: 400,
            easing: 'ease-in',
            fill: 'both',
            pseudoElement: isDark.value
              ? '::view-transition-old(root)'
              : '::view-transition-new(root)',
          }
        );
      });
    });
  };
</script>
