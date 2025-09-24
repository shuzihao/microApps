<template>
  <div
    class="flex-center flex size-full items-center justify-center bg-[url(@/assets/login/login_bg.png)] bg-cover bg-center"
  >
    <el-form
      class="flex w-1/4 min-w-xs flex-col gap-4 rounded-lg bg-white px-6 py-4 shadow-xl/20"
      :model="form"
      :rules="rules"
      ref="loginForm"
      label-width="4rem"
      @keyup.capture.enter="onSubmit"
    >
      <h2 class="text-center font-bold">登 录</h2>
      <el-form-item label="账号" prop="userName">
        <el-input v-model="form.userName" placeholder="请输入账号" />
      </el-form-item>
      <el-form-item label="密码" prop="password">
        <el-input v-model="form.password" type="password" placeholder="请输入密码" />
      </el-form-item>
      <el-form-item>
        <el-checkbox v-model="form.remember">记住密码</el-checkbox>
      </el-form-item>
      <el-form-item label-width="0">
        <el-button
          type="primary"
          @click="onSubmit"
          :loading="loading"
          class="text-base"
          style="width: 100%"
        >
          登录
        </el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<script setup>
  import { onMounted, reactive, ref, useTemplateRef } from 'vue';
  import { useRouter } from 'vue-router';
  import { checkLoginStatus, login, getUserInfo } from '@/api/login';
  import { ElMessageBox } from 'element-plus';
  import { Session, Local } from '@/utils/storage';

  const router = useRouter();

  const loading = ref(false);

  const form = ref({
    userName: '',
    password: '',
    terminalType: '0',
    grantType: '0',
    remember: false,
  });

  const rules = reactive({
    userName: [
      { required: true, message: '请输入账号', trigger: 'blur' },
      {
        validator: (rule, value, callback) => {
          if (value && (value.length > 15 || !/^[A-Za-z0-9]+$/.test(value))) {
            callback(new Error('无效的账号'));
          } else {
            callback();
          }
        },
        trigger: ['blur', 'change'],
      },
    ],
    password: [
      { required: true, message: '请输入密码', trigger: 'blur' },
      {
        validator: (rule, value, callback) => {
          if (value && (value.length < 6 || value.length > 10 || !/^[A-Za-z0-9]+$/.test(value))) {
            callback(new Error('无效的密码'));
          } else {
            callback();
          }
        },
        trigger: ['blur', 'change'],
      },
    ],
  });

  const formRef = useTemplateRef('loginForm');

  onMounted(() => {
    const loginInfo = Local.get('login-info');
    if (loginInfo) {
      form.value.userName = loginInfo.userName;
      form.value.password = loginInfo.password;
      form.value.remember = true;
    }
  });

  const onSubmit = () => {
    formRef.value.validate(async (valid) => {
      if (valid) {
        loading.value = true;
        const [error, { data: beLogin }] = await checkLoginStatus(form.value);
        if (error) {
          loading.value = false;
          return;
        }
        beLogin ? takeOverLogin() : handleLogin();
      }
    });
  };

  // 接管登录
  const takeOverLogin = () => {
    ElMessageBox.confirm('您的账号已在其它地方登录，确定要接管登录吗?', '抢占登录', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
      closeOnClickModal: false,
    })
      .then(() => {
        handleLogin();
      })
      .catch(() => {
        loading.value = false;
      });
  };

  // 登录
  const handleLogin = async () => {
    const [loginError, { data: loginData }] = await login(form.value);
    loading.value = false;
    if (loginError) return;
    if (form.value.remember) {
      Local.set('login-info', { userName: form.value.userName, password: form.value.password });
    } else {
      Local.remove('login-info');
    }
    const [error, { data: userInfo }] = await getUserInfo(loginData.token);
    Session.set('user-info', { ...userInfo, token: loginData.token });
    router.push({ name: 'Home' });
  };
</script>
