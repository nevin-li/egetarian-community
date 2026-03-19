<template>
  <ion-page>
    <ion-content :fullscreen="true">
      <div class="charitable">
        <div class="top">
          <div>
            <font-awesome-icon
              @click="back()"
              class="left-icon"
              icon="fa-solid fa-chevron-left"
            />
            <span class="title">随喜</span>
          </div>
        </div>

        <div class="content">
          <div class="top-info">
            <span>随喜的金额，将会用于素食社区的建设工作</span>
            <span>希望我们能在全国各地，乃至全球各地，都能建设</span>
            <span>这样的社区，方便素食者的生活。</span>
            <span>随喜完成后，您将成为素食社区的会员</span>
            <span>并且您将获得一张未来素食社区的参观邀请帖</span>
            <span>将来素食社区建设好之后，我们将第一时间安排您</span>
            <span>前来参观</span>
          </div>
          <div class="charitable-btn-box">
            <el-button @click="goInvitation()" type="success" class="charitable-btn">随喜</el-button>
          </div>
          <span class="info-span">已经获得的随喜总金额：10356元</span>
          <span class="info-span margin-177">实时榜单</span>
          <div class="ranking-box">
            <div class="item" v-for="i in 5" :key="i">
              <img class="head" src="../assets/img/head.jpg" alt="" />
              <span>张三</span>
              <span>99元</span>
              <span>2022年10月22日</span>
            </div>
          </div>
          <span class="span-item margin-40"
            >随喜时间越早的用户，安排参观的时间越靠前。</span
          >
          <span class="span-item margin-40">历史榜单</span>
          <div class="ranking-box">
            <div class="item" v-for="i in 5" :key="i">
              <img class="head" src="../assets/img/head.jpg" alt="" />
              <span>张三</span>
              <span>99元</span>
              <span>2022年10月22日</span>
            </div>
          </div>
          <span class="span-item margin-90">历史排名前五的随喜者</span>
          <span class="span-item margin-18"
            >在社区建设好之后，将可以直接入住社区。</span
          >
          <span class="span-item margin-18"
            >随喜金额靠前的用户，可以在入住面试时加分。</span
          >
        </div>
      </div>
    </ion-content>
  </ion-page>
</template>

<script lang="ts">
import { Options, Vue } from 'vue-class-component';
import { IonPage, IonContent } from '@ionic/vue';

@Options({
  components: {
    IonPage,
    IonContent,
  },
})
export default class Charitable extends Vue {
  back() {
    this.$router.back();
  }

  goInvitation() {
    this.$router.push({ path: '/invitation' });
  }
}
</script>

<style lang="scss" scoped>
.charitable {
  padding-top: 44px;
  background-color: #ededed;
  height: 100%;
  display: flex;
  flex-direction: column;

  .top {
    padding: 0 24px;
    padding-bottom: 20px;
    display: flex;
    align-items: center;
    justify-content: space-between;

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

    .menu {
    }
  }

  .content {
    flex: 1;
    background-color: white;
    overflow-y: auto;
    padding-bottom: 20px;

    span {
      font-size: 32px;
      color: #666666;
      font-weight: 400;
    }

    .span-item {
      display: block;
      text-align: center;
    }

    .margin-40 {
      margin-top: 40px;
    }

    .margin-90 {
      margin-top: 90px;
    }

    .margin-18 {
      margin-top: 18px;
    }

    .top-info {
      font-size: 32px;
      color: #666666;
      font-weight: 400;

      span {
        display: block;
        text-align: center;
        margin-top: 28px;
      }
    }

    .charitable-btn-box {
      margin-top: 50px;
      text-align: center;

      .charitable-btn {
        font-size: 30px;
        padding-top: 24px;
        padding-bottom: 24px;
        width: 90%;
      }
    }

    .info-span {
      font-size: 32px;
      color: #666666;
      font-weight: 400;
      display: block;
      text-align: center;
      margin-top: 72px;
    }

    .margin-177 {
      margin-top: 177px;
    }

    .ranking-box {
      display: flex;
      flex-direction: column;

      .item {
        display: flex;
        justify-content: space-evenly;
        align-items: center;
        margin-top: 40px;

        .head {
          width: 97px;
          height: 97px;
          border-radius: 50%;
        }
      }
    }
  }
}
</style>
