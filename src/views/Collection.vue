<template>
  <ion-page>
    <ion-content :fullscreen="true">
      <div class="collection">
        <div class="top">
          <div>
            <font-awesome-icon
              @click="back()"
              class="left-icon"
              icon="fa-solid fa-chevron-left"
            />
            <span class="title">收藏</span>
          </div>
        </div>
        <div>
          <van-search
            class="search"
            v-model="state.searchValue"
            placeholder="请输入"
            input-align="center"
          />
        </div>
        <div class="active-column-tabs-box">
          <div class="tabs-tip">
            <font-awesome-icon
              class="angles-left"
              icon="fa-solid fa-angles-left"
            />
            <font-awesome-icon
              class="angles-right"
              icon="fa-solid fa-angles-right"
            />
          </div>
          <van-tabs
            v-if="state.isShowActiveColumn"
            class="active-column"
            v-model:active="state.activeColumn"
            :swipeable="true"
          >
            <van-tab title="全部" :name="ActiveColumn.all">
              <div class="active-column-item">
                <friend-card
                  class="item"
                  v-for="friend in friendList"
                  :key="friend.id"
                  :friend="friend"
                  @click="goPersonalDetails()"
                ></friend-card>
              </div>
            </van-tab>
            <van-tab title="素友" :name="ActiveColumn.friend"
              ><div class="active-column-item">
                <friend-card
                  class="item"
                  v-for="friend in friendList"
                  :key="friend.id"
                  :friend="friend"
                  @click="goPersonalDetails()"
                ></friend-card></div
            ></van-tab>
            <van-tab title="岗位" :name="ActiveColumn.job"
              ><div class="active-column-item">
                <job-card
                  class="item"
                  v-for="job in jobList"
                  :key="job.id"
                  :job="job"
                ></job-card></div
            ></van-tab>
            <van-tab title="餐厅" :name="ActiveColumn.restaurant"
              ><div>餐厅</div></van-tab
            >
            <van-tab title="众筹" :name="ActiveColumn.crowdfunding"
              ><div>众筹</div></van-tab
            >
            <van-tab title="购物" :name="ActiveColumn.shopping"
              ><div>购物</div></van-tab
            >
            <van-tab title="活动" :name="ActiveColumn.activity"
              ><div>活动</div></van-tab
            >
          </van-tabs>
        </div>
      </div>
    </ion-content>
  </ion-page>
</template>

<script lang="ts">
import { IonContent, IonPage } from '@ionic/vue';
import { reactive } from 'vue';
import { Options, Vue } from 'vue-class-component';
import FriendCard from '@/components/FriendCard.vue';
import JobCard from '@/components/JobCard.vue';
import { mapGetters } from 'vuex';
import { IFriend } from '@/store/modules/Friends';
import { IJob } from '@/store/modules/Job';

enum ActiveColumn {
  all,
  friend,
  job,
  restaurant,
  crowdfunding,
  shopping,
  activity,
}

@Options({
  components: {
    IonPage,
    IonContent,
    FriendCard,
    JobCard,
  },
  computed: {
    ...mapGetters('Friends', ['friendList']),
    ...mapGetters('Job', ['jobList']),
  },
})
export default class Collection extends Vue {
  friendList!: IFriend[];
  jobList!: IJob[];
  ActiveColumn = ActiveColumn;
  state = reactive<{
    searchValue: string;
    activeColumn: ActiveColumn;
    isShowActiveColumn: boolean;
  }>({
    searchValue: '',
    activeColumn: ActiveColumn.all,
    isShowActiveColumn: false,
  });

  mounted() {
    setTimeout(() => {
      this.state.isShowActiveColumn = true;
    }, 30);
  }

  back() {
    this.$router.back();
  }

  goPersonalDetails() {
    this.$router.push({ path: '/personal-details' });
  }
}
</script>

<style lang="scss" scoped>
.collection {
  background-color: #ededed;
  height: 100%;
  display: flex;
  flex-direction: column;

  .top {
    padding: 0 24px;
    padding-bottom: 20px;
    padding-top: 44px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    background-color: white;

    .left-icon {
      font-size: 36px;
      color: #333333;
    }

    .title {
      font-size: 36px;
      font-weight: 500;
      margin-left: 24px;
      color: #333333;
    }
  }

  .search {
    ::v-deep(.van-field__left-icon) {
      display: flex;
      align-items: center;

      .van-icon {
        font-size: 28px;
      }
    }

    ::v-deep(.van-cell__value) {
      .van-field__body {
        .van-field__control {
          font-size: 28px;
        }
      }
    }
  }

  .active-column-tabs-box {
    --van-tabs-line-height: 100px;
    position: relative;
    flex: 1;
    overflow-y: auto;

    .tabs-tip {
      z-index: 9;
      position: absolute;
      top: 0;
      left: 0;
      height: var(--van-tabs-line-height);
      display: flex;
      align-items: center;
      justify-content: space-between;
      width: 100%;
      padding: 0 6px;
      color: #99999925;
      pointer-events: none;

      .angles-left {
        font-size: 32px;
      }
      .angles-right {
        font-size: 32px;
      }
    }

    .active-column {
      height: 100%;

      ::v-deep(.van-tabs__content) {
        height: calc(100% - var(--van-tabs-line-height));
        overflow-y: auto;

        .van-swipe-item {
          overflow-y: auto;
          background-color: #f7f7f7;
        }
      }

      ::v-deep(.van-tabs__wrap) {
        height: var(--van-tabs-line-height);

        .van-tab {
          .van-tab__text {
            font-size: 32px;
            color: #999999;
            font-weight: 400;
          }
        }

        .van-tab--active {
          .van-tab__text {
            color: #49c064 !important;
            padding: 18px 28px;
            background-color: #e5f9ea;
            border-radius: 30px;
          }
        }

        .van-tabs__line {
          display: none;
        }
      }

      .active-column-item {
        padding: 24px 20px;

        .item {
          margin-bottom: 20px;
        }
      }
    }
  }
}
</style>
