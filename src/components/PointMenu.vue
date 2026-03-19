<template>
  <div class="point-menu" :style="{ 'background-color': backgroundColor }">
    <template v-for="(i, index) in num" :key="i">
      <div class="point" :style="{ 'background-color': color }"></div>
      <div v-if="index < num - 1" class="gap"></div>
    </template>
  </div>
</template>

<script lang="ts">
import { Options, Vue } from 'vue-class-component';

@Options({
  props: {
    num: {
      type: Number,
      default: 2,
    },
    color: {
      type: String,
      default: '#5c6a91',
    },
    backgroundColor: {
      type: String,
      default: '#f7f7f7',
    },
  },
})
export default class PointMenu extends Vue {
  num!: number;
  color!: string;
  backgroundColor!: string;
}
</script>

<style lang="scss" scoped>
.point-menu {
  display: inline-flex;
  background-color: #f7f7f7;
  padding: 15px 17px;
  border-radius: 10px;

  .point {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background-color: #5c6a91;
  }

  .gap {
    width: 10px;
  }
}
</style>
