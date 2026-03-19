<template>
  <div class="menu-item-one">
    <div>
      <slot></slot>
      <span class="title">{{ title }}</span>
    </div>
    <font-awesome-icon class="angle-right" icon="fa-solid fa-angle-right" />
  </div>
</template>

<script lang="ts">
import { Options, Vue } from 'vue-class-component';

@Options({
  props: {
    title: {
      type: String,
    },
  },
})
export default class MenuItemOne extends Vue {
  title!: string;
}
</script>

<style lang="scss" scoped>
.menu-item-one {
  background-color: white;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 29px 24px;

  .title {
    font-size: 34px;
    color: #333333;
    font-weight: 400;
    margin-left: 20px;
  }

  .angle-right {
    font-size: 30px;
    color: #bbbbbb;
  }
}
</style>
