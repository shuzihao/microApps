<template>
  <el-menu
    :default-active="activeMenu"
    class="el-menu-vertical-demo"
    style="height: 100%"
    background-color="#545c64"
    text-color="#fff"
    active-text-color="#ffd04b"
    unique-opened
  >
    <template v-for="item in menuData">
      <el-sub-menu v-if="item.children" :index="item.value" :key="item.value">
        <template #title>
          <el-icon v-if="item.icon"><component :is="item.icon" /></el-icon>
          <span>{{ item.label }}</span>
        </template>
        <el-menu-item
          v-for="child in item.children"
          :index="child.value"
          :key="child.value"
          @click="pageChange(item.path)"
        >
          <span>{{ child.label }}</span>
        </el-menu-item>
      </el-sub-menu>
      <el-menu-item v-else :index="item.value" @click="pageChange(item.path)">
        <el-icon v-if="item.icon"><component :is="item.icon" /></el-icon>
        <span>{{ item.label }}</span>
      </el-menu-item>
    </template>
  </el-menu>
</template>

<script setup>
  import { ref } from 'vue';
  // 可根据实际情况引入element-plus图标
  import { Menu as MenuIcon } from '@element-plus/icons-vue';
  import { useRoute, useRouter } from 'vue-router';

  const router = useRouter();
  const route = useRoute();

  const menuData = [
    {
      label: '首页',
      icon: MenuIcon,
      value: 'Home',
      path: '/home',
    },
    {
      label: '测试',
      icon: MenuIcon,
      value: 'Test',
      path: '/test',
    },
    {
      icon: MenuIcon,
      label: 'APP3',
      value: 'vue',
      path: '/vue',
    },
  ];

  const activeMenu = ref(menuData.find((item) => item.path === route.path)?.value || '');

  const pageChange = (val) => {
    router.push(val);
  };
</script>

<style scoped>
  .el-menu-vertical-demo {
    height: 100%;
    border-right: none;
  }
</style>
