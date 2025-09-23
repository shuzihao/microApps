<template>
  <div class="login-container">
    <el-form class="login-form" :model="form" :rules="rules" ref="loginForm" label-width="60px">
      <h2>登录</h2>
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
          class="login-btn"
          style="width: 100%"
        >
          登录
        </el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<script setup>
  import { reactive, ref } from 'vue';
  import { useRouter } from 'vue-router';
  import { checkLoginStatus, login, getUserInfo } from '@/api/login';
  import { ElMessageBox } from 'element-plus';
  import { Session } from '@/utils/storage';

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

  const loginForm = ref(null);

  const onSubmit = () => {
    loginForm.value.validate(async (valid) => {
      if (valid) {
        try {
          loading.value = true;
          const { data: beLogin } = await checkLoginStatus(form.value);
          beLogin ? takeOverLogin() : handleLogin();
        } catch (e) {
          loading.value = false;
        }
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
    try {
      const { data: loginData } = await login(form.value);
      const { data: userInfo } = await getUserInfo(loginData.token);
      Session.set('user-info', { ...userInfo, token: loginData.token });
      router.push({ name: 'Home' });
    } catch (error) {
      loading.value = false;
    }
  };
</script>

<style scoped>
  .login-container {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100vh;
    background: #f5f6fa;
  }
  .login-form {
    background: #fff;
    padding: 32px 24px;
    border-radius: 8px;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
    min-width: 320px;
    display: flex;
    flex-direction: column;
    gap: 18px;
  }
  .login-form h2 {
    text-align: center;
    margin-bottom: 12px;
  }
  .login-btn {
    padding: 8px 0;
    font-size: 16px;
  }
</style>
