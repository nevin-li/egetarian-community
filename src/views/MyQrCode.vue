<template>
  <ion-page>
    <ion-content :fullscreen="true">
      <div class="my-qr-code">
        <div class="top">
          <div>
            <font-awesome-icon
              @click="back()"
              class="left-icon"
              icon="fa-solid fa-chevron-left"
            />
            <span class="title">二维码</span>
          </div>
          <point-menu
            class="menu"
            :num="3"
            :backgroundColor="'#ededed'"
            :color="'#333333'"
          ></point-menu>
        </div>

        <div class="card-box">
          <div class="card">
            <div class="card-top">
              <img class="head" src="../assets/img/head.jpg" alt="" />
              <div class="name-box">
                <span class="name">蜡笔小新</span>
                <span class="place">地区：中国安徽合肥</span>
              </div>
            </div>
            <div class="code-box"></div>
            <div class="tip">扫一扫上面的二维码，添加好友</div>
          </div>
        </div>
      </div>
    </ion-content>
  </ion-page>
</template>

<script lang="ts">
import { Options, Vue } from 'vue-class-component';
import { IonPage, IonContent } from '@ionic/vue';
import PointMenu from '@/components/PointMenu.vue';

@Options({
  components: {
    IonPage,
    IonContent,
    PointMenu,
  },
})
export default class MyQrCode extends Vue {
  back() {
    this.$router.back();
  }
}
</script>

<style lang="scss" scoped>
.my-qr-code {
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
  }

  .card-box {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    width: 100%;
    padding: 0 24px;

    .card {
      background-color: white;
      border-radius: 20px;
      padding: 40px;
      padding-bottom: 33px;

      .card-top {
        display: flex;

        .head {
          width: 130px;
          height: 130px;
          border-radius: 16px;
        }

        .name-box {
          margin-left: 30px;
          display: flex;
          flex-direction: column;
          justify-content: space-evenly;

          .name {
            font-size: 36px;
            font-weight: 500;
            color: #333333;
          }

          .place {
            font-size: 30px;
            font-weight: 400;
            color: #666666;
          }
        }
      }

      .code-box {
        height: 0;
        padding-bottom: 100%;
        background-color: green;
        margin: 30px 0;
      }

      .tip {
        font-size: 26px;
        font-weight: 400;
        color: #999999;
        text-align: center;
      }
    }
  }
}
</style>
