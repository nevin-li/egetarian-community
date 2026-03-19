<template>
  <ion-page>
    <ion-content :fullscreen="true">
      <div class="search">
        <el-input
          v-model="state.searchValue"
          class="w-50 m-2 search-value"
          placeholder="搜索"
          :prefix-icon="SearchIcon"
        />
        <span class="cancel" @click="back()">取消</span>
      </div>
    </ion-content>
  </ion-page>
</template>

<script lang="ts">
import { Options, Vue } from 'vue-class-component';
import { Search as SearchIcon } from '@element-plus/icons-vue';
import { reactive } from 'vue-demi';
import { IonPage, IonContent } from '@ionic/vue';

@Options({
  components: {
    IonPage,
    IonContent,
  },
})
export default class Search extends Vue {
  SearchIcon = SearchIcon;
  state = reactive<{
    searchValue: string;
  }>({
    searchValue: '',
  });

  back() {
    this.$router.back();
  }
}
</script>

<style lang="scss" scoped>
.search {
  display: flex;
  padding: 24px;

  .search-value {
    font-size: 32px;
    flex: 1;
    width: unset;

    ::v-deep(.el-input__wrapper) {
      padding-top: 4px;
      padding-bottom: 4px;

      .el-input__inner {
        line-height: unset;
        height: unset;
      }

      .el-icon {
        color: unset;
      }
    }
  }

  .cancel {
    margin-left: 20px;
    display: flex;
    align-items: center;
    font-size: 32px;
    color: #333333;
  }
}
</style>
