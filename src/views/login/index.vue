<template>
  <div class="login-container">
    <el-form class="login-form" :model="form" :rules="rules" ref="loginForm" label-width="60px">
      <h2>登录</h2>
      <el-form-item label="账号" prop="username">
        <el-input v-model="form.username" placeholder="请输入账号" />
      </el-form-item>
      <el-form-item label="密码" prop="password">
        <el-input v-model="form.password" type="password" placeholder="请输入密码" />
      </el-form-item>
      <el-form-item>
        <el-checkbox v-model="form.remember">记住密码</el-checkbox>
      </el-form-item>
      <el-form-item label-width="0">
        <el-button type="primary" @click="onSubmit" class="login-btn" style="width: 100%">
          登录
        </el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<script setup>
  import { reactive, ref } from 'vue';
  import { useRouter } from 'vue-router';

  const router = useRouter();

  const form = ref({
    username: '',
    password: '',
    remember: false,
  });

  const rules = reactive({
    username: [
      { required: true, message: '请输入账号', trigger: 'blur' },
      {
        pattern: /^[a-zA-Z0-9_]{4,16}$/,
        message: '账号需为4-16位字母、数字或下划线',
        trigger: 'blur',
      },
    ],
    password: [
      { required: true, message: '请输入密码', trigger: 'blur' },
      {
        pattern: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,18}$/,
        message: '密码需为6-18位字母和数字组合',
        trigger: 'blur',
      },
    ],
  });

  const loginForm = ref(null);

  const onSubmit = () => {
    loginForm.value.validate((valid) => {
      if (valid) {
        router.push('/');
      }
    });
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
