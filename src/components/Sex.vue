<template>
  <div>
    <font-awesome-icon v-if="sex === 0" class="sex" icon="fa-solid fa-mars" />
    <font-awesome-icon
      v-else
      class="sex"
      style="color: #f95553"
      icon="fa-solid fa-venus"
    />
  </div>
</template>

<script lang="ts">
import { Options, Vue } from 'vue-class-component';

@Options({
  props: ['sex'],
})
export default class Sex extends Vue {
  sex!: 0 | 1;
}
</script>

<style lang="scss" scoped>
.sex {
  font-size: 24px;
  color: #3f92ff;
}
</style>
