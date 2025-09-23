<template>
  <transition name="el-zoom-in-center">
    <div
      class="el-popper is-pure is-light el-dropdown__popper hy-contextmenu z-[9999]"
      :style="`top: ${state.axis.y + 5}px;left: ${state.axis.x - 14}px;width:${props.width}px`"
      :key="Math.random()"
      v-show="state.show"
      aria-hidden="false"
      data-popper-placement="bottom"
    >
      <ul class="el-dropdown-menu">
        <template v-for="(item, idx) in props.items" :key="idx">
          <li
            class="el-dropdown-menu__item"
            :class="item.disabled ? 'is-disabled' : ''"
            tabindex="-1"
            @click="onContextmenuItem(item)"
          >
            <template v-if="item.icon">
              <Icon size="16" :name="item.icon" />
            </template>
            <span>{{ item.label }}</span>
          </li>
        </template>
      </ul>

      <!-- :style="{ left: `${state.arrowAxis}px` }" -->
      <span class="el-popper__arrow"></span>
    </div>
  </transition>
</template>

<script setup>
  import { onMounted, reactive, toRaw, nextTick } from 'vue';
  import { useEventListener } from '@vueuse/core';

  const props = defineProps({
    width: {
      type: Number,
      default: 100,
    },
    items: Array,
  });

  const emit = defineEmits(['contextmenuItemClick']);

  const state = reactive({
    show: false,
    axis: {
      x: 0,
      y: 0,
    },
    menu: undefined,
    arrowAxis: 10,
  });

  const onShowContextmenu = (menu, axis) => {
    if (state.show && menu.id === state.menu?.id) {
      state.show = false;
      return;
    }
    state.menu = menu;
    state.show = true;
    let menuList = document.getElementsByClassName('hy-contextmenu');
    let menuData = null;
    let winHeigt = document.body.clientHeight;
    let winWidth = document.body.clientWidth;
    nextTick(() => {
      for (const item of menuList) {
        if (item.style.display !== 'none') {
          menuData = item;
          break;
        }
      }
      state.axis.x =
        axis.x + menuData.clientWidth > winWidth ? axis.x - menuData.clientWidth / 2 : axis.x;
      state.axis.y =
        axis.y + menuData.clientHeight > winHeigt ? axis.y - menuData.clientHeight / 2 : axis.y;
    });
  };

  const onContextmenuItem = (item) => {
    if (item.disabled) return;
    item.menu = toRaw(state.menu);
    emit('contextmenuItemClick', item);
  };

  const onHideContextmenu = () => {
    state.show = false;
  };

  defineExpose({
    onShowContextmenu,
    onHideContextmenu,
  });

  onMounted(() => {
    useEventListener(document, 'click', onHideContextmenu);
  });
</script>

<style scoped>
  .el-popper__arrow {
    left: 50%;
    transform: translateX(-50%);
  }
  .el-popper,
  .el-popper.is-light .el-popper__arrow::before {
    box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
    border: none;
  }
  .el-dropdown-menu__item {
    padding: 5px 10px;
    user-select: none;
    justify-content: center;
  }
  .el-dropdown-menu__item .icon {
    margin-right: 5px;
  }
  .el-dropdown-menu__item:not(.is-disabled):hover {
    background-color: var(--el-dropdown-menuItem-hover-fill);
    color: var(--el-dropdown-menuItem-hover-color);
  }
  .el-dropdown-menu__item:not(.is-disabled):hover .fa {
    color: var(--el-dropdown-menuItem-hover-color) !important;
  }
</style>
