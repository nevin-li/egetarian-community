<template>
  <ion-page>
    <ion-content
      :fullscreen="true"
      :scroll-events="true"
      @ionScroll="scrolling($event)"
    >
      <div class="friend-circle">
        <div ref="topBackground" class="top-backgroud"></div>

        <div ref="topBar" :class="['top', state.isShowTopBar ? 'top-bar' : '']">
          <font-awesome-icon
            @click="back()"
            class="left-icon"
            icon="fa-solid fa-chevron-left"
          />
          <span class="title">朋友圈</span>
          <font-awesome-icon
            @click="goPublish()"
            class="icon-camera"
            icon="fa-solid fa-camera-retro"
          />
        </div>

        <div class="name-box">
          <div></div>
          <div class="align-box">
            <span class="name">蜡笔小新</span>
            <img class="head" src="../assets/img/head.jpg" alt="" />
          </div>
        </div>

        <div class="content">
          <template v-for="(friendCircle, index) in 10" :key="friendCircle">
            <friend-circle-card></friend-circle-card>
            <div v-if="index < 9" class="gap"></div>
          </template>
        </div>
      </div>
    </ion-content>
  </ion-page>
</template>

<script lang="ts">
import { Options, Vue } from 'vue-class-component';
import { IonPage, IonContent } from '@ionic/vue';
import FriendCircleCard from '@/components/FriendCircleCard.vue';
import { reactive } from 'vue-demi';

@Options({
  components: {
    IonPage,
    IonContent,
    FriendCircleCard,
  },
})
export default class FriendCircle extends Vue {
  $refs: {
    topBackground?: HTMLElement;
    topBar?: HTMLElement;
  } = {};

  state = reactive<{
    topBarHeight: number;
    topBackgroundHeight: number;
    isShowTopBar: boolean;
  }>({
    topBarHeight: 0,
    topBackgroundHeight: 0,
    isShowTopBar: false,
  });

  mounted() {
    setTimeout(() => {
      this.state.topBackgroundHeight =
        this.$refs.topBackground?.clientHeight || 0;
      this.state.topBarHeight = this.$refs.topBar?.clientHeight || 0;
    }, 0);
  }

  scrolling(event: { detail: { scrollTop: number } }) {
    this.state.isShowTopBar =
      event.detail.scrollTop >=
      this.state.topBackgroundHeight - this.state.topBarHeight;
  }

  back() {
    this.$router.back();
  }

  goPublish() {
    this.$router.push({ path: '/publish' });
  }
}
</script>

<style lang="scss" scoped>
.friend-circle {
  padding-left: 26px;
  padding-right: 24px;

  .top-backgroud {
    position: absolute;
    top: 0;
    left: 0;
    height: 650px;
    width: 100%;
    background-image: url('../assets/img/top-background.jpg');
    background-size: cover;
    background-position: center;
    z-index: -1;
  }

  .top-bar {
    background-color: #cecece;
    --color: #333333 !important;
  }

  .top {
    position: fixed;
    top: 0;
    left: 0;
    z-index: 9;
    padding: 20px;
    padding-top: 44px;
    width: 100%;
    --color: rgba(255, 255, 255, 0.8);
    transition: all 0.6s;

    .left-icon {
      font-size: 36px;
      color: var(--color);
    }

    .title {
      font-size: 36px;
      font-weight: 500;
      margin-left: 24px;
      color: var(--color);
    }

    .icon-camera {
      font-size: 36px;
      color: var(--color);
      float: right;
    }
  }

  .name-box {
    margin-top: 560px;
    display: flex;
    justify-content: space-between;

    .align-box {
      display: flex;

      .name {
        font-size: 34px;
        color: white;
        font-weight: 500;
        margin-right: 30px;
        transform: translateY(22px);
      }

      .head {
        width: 130px;
        height: 130px;
        border-radius: 16px;
      }
    }
  }

  .content {
    background-color: white;

    .gap {
      width: 100%;
      height: 1px;
      background-color: #eeeeee;
      margin-top: 21px;
      margin-bottom: 30px;
    }
  }
}
</style>
