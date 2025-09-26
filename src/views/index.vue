<template>
  <div class="size-full" id="szh">
    <el-input v-model="conferenceName" placeholder="会议名称" size="normal" clearable></el-input>
    <el-button type="primary" size="default" @click="startMeeting">进入会议</el-button>
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import { analytics } from '@/lib-jitsi-meet/index';

  const conferenceName = ref('');

  const startMeeting = () => {
    analytics.sendEvent({
      source: 'welcomePage',
      action: 'clicked',
      actionSubject: 'joinButton',
      attributes: {
        isGenerated: true,
        room: conferenceName.value,
      },
    });
  };
</script>
