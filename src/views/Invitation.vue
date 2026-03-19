<template>
  <ion-page>
    <ion-content :fullscreen="true">
      <div class="invitation">
        <div class="back-box">
          <font-awesome-icon
            @click="back()"
            class="left-icon"
            icon="fa-solid fa-chevron-left"
          />
          <span class="back">返回</span>
        </div>
        <div class="file">
          <div class="outline">
            <div class="border-1">
              <div class="border-2">
                <span class="title">邀请函</span>
                <span class="title-en">INVITATION</span>
              </div>
              <div class="line-box">
                <div class="line-1"></div>
                <div class="line-2"></div>
                <div class="line-3"></div>
              </div>
              <div class="tip">诚/邀/您/的/参/与</div>
            </div>
          </div>
          <div class="left-bottom"></div>
          <div class="right-top"></div>
        </div>

        <div class="big-title">
          <div class="text">一路有你</div>
          <div class="point"></div>
          <div class="text">感恩同行</div>
        </div>

        <div class="big-title-en">- THANKSGIVING SEASON -</div>

        <div class="bottom-box">
          <span class="declaration"
            >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;您好，非常感谢您的支持。现在您已经成为我们素食社区的会员。当素食社区建设完成之后，我们的工作人员会第一时间安排您来素食社区参观。希望我们可以携手共同在世界各个风景优美的地区，建设一个又一个的素食社区，方便素食者的生活。</span
          >
          <span class="author">素食社区共建工作室</span>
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
export default class Invitation extends Vue {
  back() {
    this.$router.back();
  }
}
</script>

<style lang="scss" scoped>
.invitation {
  background-color: #0d1545;
  height: 100%;
  padding: 100px 40px;
  padding-bottom: 0;
  overflow: auto;

  .back-box {
    position: absolute;
    top: 20px;
    z-index: 9;

    .left-icon {
      font-size: 28px;
      color: #d5be78;
    }

    .back {
      font-size: 28px;
      color: #d5be78;
    }
  }

  .file {
    height: 0;
    padding-bottom: 100%;
    width: 100%;
    background-color: #212158;
    position: relative;
    box-shadow: 0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19);

    .outline {
      padding: 66px 20px;
      height: 100%;
      width: 100%;
      position: absolute;
      display: flex;
      align-items: center;

      .border-1 {
        border: 2px solid #d5be78;
        padding: 100px;
        text-align: center;
        width: 100%;
        height: 100%;

        .border-2 {
          border: 2px solid #d5be78;
          padding: 20px 40px;
          padding-bottom: 10px;
          display: inline-flex;
          flex-direction: column;
          align-items: center;
          width: 100%;

          .title {
            font-size: 80px;
            color: #d5be78;
            font-weight: 900;
            line-height: 1;
          }

          .title-en {
            font-size: 44px;
            color: #d5be78;
            font-weight: 400;
            letter-spacing: 1px;
          }
        }

        .line-box {
          margin-top: 30px;

          .line-1 {
            height: 1px;
            width: 50%;
            background-color: #d5be78;
          }

          .line-2 {
            height: 1px;
            width: 4%;
            background-color: #d5be78;
            transform: rotate(45deg);
            margin-left: 49.3%;
            margin-top: 1.2%;
          }

          .line-3 {
            height: 1px;
            width: 70%;
            background-color: #d5be78;
            margin-top: 5px;
            float: right;
          }
        }

        .tip {
          font-size: 30px;
          font-weight: 400;
          letter-spacing: 8px;
          color: #d5be78;
          margin-top: 30px;
        }
      }
    }

    .left-bottom {
      height: 0;
      width: 40%;
      border-top: 40px solid #d5be78;
      border-left: 40px solid transparent;
      border-right: 40px solid transparent;
      position: absolute;
      top: 85%;
      left: -8%;
      transform: rotate(45deg);
    }

    .right-top {
      height: 0;
      width: 40%;
      border-bottom: 40px solid #d5be78;
      border-left: 40px solid transparent;
      border-right: 40px solid transparent;
      position: absolute;
      top: 9%;
      left: 68%;
      transform: rotate(45deg);
    }
  }

  .big-title {
    display: flex;
    align-items: center;
    justify-content: center;
    margin-top: 100px;

    .text {
      font-size: 44px;
      color: #d5be78;
      font-weight: 900;
    }

    .point {
      height: 16px;
      width: 16px;
      border-radius: 50%;
      background-color: #d5be78;
      margin: 10px;
    }
  }

  .big-title-en {
    font-size: 30px;
    color: #d5be78;
    margin-top: 20px;
    text-align: center;
  }

  .bottom-box {
    margin-top: 60px;
    overflow: hidden;
    border-left: 2px solid #d5be78;
    border-right: 2px solid #d5be78;
    padding: 40px 20px;

    .declaration {
      font-size: 32px;
      color: #d5be78;
      font-weight: 600;
      line-height: 1.8;
    }

    .author {
      font-size: 34px;
      color: #d5be78;
      font-weight: 600;
      margin-top: 80px;
      display: block;
      float: right;
    }
  }
}
</style>
