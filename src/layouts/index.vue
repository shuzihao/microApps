<script setup></script>

<template>
  <el-config-provider :locale="zhCn">
    <el-container class="size-full">
      <el-header class="flex items-center justify-between border-b-(--el-menu-border-color)">
        <HyMenu class="flex-1" />
        <div class="">
          <ChangeTheme />
        </div>
      </el-header>
      <el-main>
        <router-view v-show="$route.name" v-slot="{ Component, route }">
          <transition mode="out-in">
            <component :is="Component" :key="route.path" />
          </transition>
        </router-view>
        <section v-show="$route.name === 'Layout'" id="frame"></section>
      </el-main>
    </el-container>
    <!-- @change="handleSwitchChange"
            @click="capturePosition" -->
    <!-- <el-container class="size-full">
      <el-container>
        <div class="w-2/13 overflow-hidden break-words">
          <HyMenu />
        </div>
        <el-main>
          
        </el-main>
      </el-container>
    </el-container> -->
  </el-config-provider>
</template>
<script setup>
  import zhCn from 'element-plus/es/locale/lang/zh-cn';
  import { ref } from 'vue';

  import HyMenu from './menu/index.vue';
  import ChangeTheme from 'components/changeTheme/index.vue';
  import startQiankun from '@/micro';

  startQiankun();
</script>
