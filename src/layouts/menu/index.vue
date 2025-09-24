<template>
  <el-menu :default-active="activeMenu" class="hy-menu" mode="horizontal" unique-opened>
    <template v-for="item in menuData">
      <template v-if="item.children">
        <el-sub-menu :index="item.value" :key="item.value">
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
      </template>
      <template v-else>
        <el-menu-item :index="item.value" :key="item.value" @click="pageChange(item.path)">
          <el-icon v-if="item.icon"><component :is="item.icon" /></el-icon>
          <span>{{ item.label }}</span>
        </el-menu-item>
      </template>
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
    {
      icon: MenuIcon,
      label: '警保联动',
      value: 'police',
      path: '/police',
    },
  ];

  const activeMenu = ref(menuData.find((item) => item.path === route.path)?.value || '');

  const pageChange = (val) => {
    router.push(val);
  };
</script>

<style scoped>
  .hy-menu {
    border-bottom: none;
    height: calc(var(--el-menu-horizontal-height) - 1px);
  }
</style>
