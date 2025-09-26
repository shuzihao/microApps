<script setup></script>

<template>
  <el-config-provider :locale="zhCn">
    <el-container class="size-full">
      <el-header
        class="flex items-center justify-between border-b border-b-(--el-menu-border-color)"
      >
        <HyMenu class="flex-1" />
        <div>
          <el-space :size="10" spacer="|">
            <div class="flex items-center gap-1">
              <el-avatar
                size="small"
                src="https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png"
              />
              <span>{{ showName }}</span>
            </div>
            <ChangeTheme />
            <el-icon
              class="cursor-pointer !text-2xl transition-colors hover:!text-(--el-color-primary)"
              @click="handleLogout"
            >
              <SwitchButton />
            </el-icon>
          </el-space>
        </div>
      </el-header>
      <el-main>
        <router-view v-show="$route.name !== 'other'" v-slot="{ Component, route }">
          <transition name="fade" mode="out-in">
            <component :is="Component" :key="route.path" />
          </transition>
        </router-view>
        <section v-show="$route.name === 'other'" id="frame" class="size-full"></section>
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
  import { ref, computed, onMounted, onBeforeUnmount } from 'vue';
  import HyMenu from './menu/index.vue';
  import ChangeTheme from 'components/changeTheme/index.vue';
  // import startQiankun from '@/micro'; startQiankun();
  import { SwitchButton } from '@element-plus/icons-vue';
  import { ElMessageBox } from 'element-plus';
  import { useRouter } from 'vue-router';
  import { logout } from '@/api/login';
  import { Session } from '@/utils/storage';
  import { useMeetStore } from '@/lib-jitsi-meet/jitsiMeet';

  const socketStore = useMeetStore();
  const { initLib, createConnection } = socketStore;

  initLib();

  onMounted(() => {
    createConnection();
  });

  const router = useRouter();

  const userInfo = Session.get('user-info');

  const showName = computed(() => {
    return userInfo ? userInfo.realName || userInfo.nickName || userInfo.userName : '未登录';
  });

  // 退出登录
  const handleLogout = () => {
    ElMessageBox.confirm('确定要退出登录吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(async () => {
        // 这里写退出登录的逻辑，比如跳转到登录页
        logout();
        Session.remove('user-info');
        router.push('/login');
      })
      .catch(() => {
        // 用户取消退出
      });
  };

  onBeforeUnmount(() => {
    console.log('hhhhh');
  });
</script>
<style scoped>
  .fade-enter-active,
  .fade-leave-active {
    transition: opacity 0.5s ease;
  }

  .fade-enter-from,
  .fade-leave-to {
    opacity: 0;
  }
</style>
