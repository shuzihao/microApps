<script setup></script>

<template>
  <el-config-provider :locale="zhCn">
    <el-container class="size-full">
      <el-container>
        <el-aside class="w-1/6">
          <HyMenu />
        </el-aside>
        <el-main>
          <router-view v-show="$route.name"></router-view>
          <section v-show="$route.name === 'Layout'" id="frame"></section>
        </el-main>
      </el-container>
    </el-container>
  </el-config-provider>
</template>
<script setup>
  import zhCn from 'element-plus/es/locale/lang/zh-cn';
  import HyMenu from './menu/index.vue';
</script>
