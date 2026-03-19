<template>
  <div class="vc-tag">
    <el-tag class="ml-2 tag" type="success">{{title}}</el-tag>
  </div>
</template>

<script lang="ts">
import { Options, Vue } from 'vue-class-component';

@Options({
  props: {
    title: {
      type: String
    },
  },
})
export default class VcTag extends Vue {
  title!: string;
}
</script>

<style lang="scss" scoped>
.vc-tag {
  .tag {
    font-size: 20px;
    margin-left: 12px;
  }

  ::v-deep(.el-tag) {
    height: unset;
    padding: 6px 10px 5px 10px;
  }
}
</style>
