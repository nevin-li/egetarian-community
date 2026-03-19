<template>
  <ion-page>
    <ion-content :fullscreen="true">
      <div class="home">
        <van-tabs
          v-if="state.isShowActiveColumn"
          v-model:active="state.activeName"
          class="menu-tabs"
          swipeable
        >
          <van-tab title="素友" name="friend">
            <friend></friend>
          </van-tab>
          <van-tab title="岗位" name="job">
            <job></job>
          </van-tab>
          <van-tab title="餐厅" name="restaurant">
            <restaurant></restaurant>
          </van-tab>
          <van-tab title="众筹" name="crowdfunding">
            <crowdfunding></crowdfunding>
          </van-tab>
          <van-tab title="购物" name="shopping">
            <shopping></shopping>
          </van-tab>
          <van-tab title="活动" name="activity">
            <activity></activity>
          </van-tab>
        </van-tabs>

        <div class="right">
          <font-awesome-icon
            class="glass"
            icon="fa-solid fa-magnifying-glass"
            @click="goSearch()"
          />
          <div style="width: 1px" class="vertical-line"></div>
          <font-awesome-icon class="plus" icon="fa-solid fa-circle-plus" />
        </div>

        <div class="line"></div>
      </div>
    </ion-content>
  </ion-page>
</template>

<script lang="ts">
import { IonContent, IonPage, IonRouterOutlet } from '@ionic/vue';
import { reactive } from 'vue';
import { Options, Vue } from 'vue-class-component';
import Activity from './HomePage/Activity.vue';
import Crowdfunding from './HomePage/Crowdfunding.vue';
import Friend from './HomePage/Friend.vue';
import Job from './HomePage/Job.vue';
import Restaurant from './HomePage/Restaurant.vue';
import Shopping from './HomePage/Shopping.vue';

@Options({
  components: {
    IonPage,
    IonContent,
    IonRouterOutlet,
    Friend,
    Job,
    Restaurant,
    Crowdfunding,
    Shopping,
    Activity,
  },
})
export default class Home extends Vue {
  state = reactive<{
    activeName: string;
    isShowActiveColumn: boolean;
  }>({
    activeName: 'friend',
    isShowActiveColumn: false,
  });

  mounted() {
    setTimeout(() => {
      this.state.isShowActiveColumn = true;
    }, 30);
  }

  goSearch() {
    this.$router.push({ path: '/search' });
  }
}
</script>

<style lang="scss" scoped>
.home {
  height: 100%;
  --van-tabs-line-height: 90px;

  .menu-tabs {
    display: flex;
    flex-direction: column;
    height: 100%;

    ::v-deep(.van-tabs__wrap) {
      width: 80%;
      height: var(--van-tabs-line-height);

      .van-tab--grow {
        padding: 0;
      }

      .van-tab {
        .van-tab__text {
          font-size: 32px;
          color: #666666;
          font-weight: 400;
        }
      }

      .van-tab--active {
        .van-tab__text {
          color: #49c064 !important;
          font-size: 34px !important;
        }
      }

      .van-tabs__line {
        background: #49c064 !important;
        height: 4px !important;
        border-radius: 2px !important;
        width: 60px !important;
      }
    }

    ::v-deep(.van-tabs__content) {
      overflow-y: auto;
      height: calc(100% - var(--van-tabs-line-height));

      .van-swipe-item {
        .van-tab__panel {
          height: 100%;
        }
      }

      .van-tab__panel-wrapper--inactive {
        height: unset !important;
      }
    }
  }

  .right {
    z-index: 9;
    position: absolute;
    top: 0;
    right: 23px;
    display: flex;
    height: var(--van-tabs-line-height);
    align-items: center;

    .glass {
      margin-left: 40px;
      color: #999999;
      font-size: 28px;
    }

    .plus {
      margin-left: 20px;
      color: #999999;
      font-size: 28px;
    }

    .vertical-line {
      height: 28px;
      background-color: #cccccc;
      margin-left: 20px;
    }
  }

  .line {
    position: absolute;
    top: var(--van-tabs-line-height);
    height: 1px;
    width: 100%;
    background-color: #e5e5e5;
  }
}
</style>
