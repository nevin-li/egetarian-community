<template>
  <ion-page>
    <ion-content :fullscreen="true">
      <div class="setting">
        <div class="top">
          <div>
            <font-awesome-icon
              @click="back()"
              class="left-icon"
              icon="fa-solid fa-chevron-left"
            />
            <span class="title">设置</span>
          </div>
        </div>

        <div class="content">
          <div class="card">
            <span class="title">字体设置</span>
            <font-awesome-icon
              class="angle-right"
              icon="fa-solid fa-angle-right"
            />
          </div>
          <div class="line"></div>
          <div class="card">
            <span class="title">声音设置</span>
            <font-awesome-icon
              class="angle-right"
              icon="fa-solid fa-angle-right"
            />
          </div>
          <div class="card2">
            <span class="switch-account">切换账号</span>
          </div>
          <div class="card2">
            <span class="logout">退出登录</span>
          </div>
        </div>
      </div>
    </ion-content>
  </ion-page>
</template>

<script lang="ts">
import { Options, Vue } from 'vue-class-component';
import { IonContent, IonPage } from '@ionic/vue';

@Options({
  components: {
    IonPage,
    IonContent,
  },
})
export default class Setting extends Vue {
  back() {
    this.$router.back();
  }
}
</script>

<style lang="scss" scoped>
.setting {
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

    .send-btm {
      font-size: 30px;
      height: 100%;
    }
  }

  .content {
    .line {
      background-color: white;
      height: 1px;
      width: 24px;
    }

    .card {
      padding: 29px;
      padding-left: 24px;
      background-color: white;
      display: flex;
      justify-content: space-between;
      text-align: center;
      align-items: center;

      .title {
        font-size: 34px;
        color: #333333;
        font-weight: 400;
      }

      .angle-right {
        font-size: 30px;
        color: #bbbbbb;
      }
    }

    .card2 {
      margin-top: 20px;
      padding: 29px;
      padding-left: 24px;
      background-color: white;
      text-align: center;
      align-items: center;

      .switch-account,
      .logout {
        font-size: 36px;
        font-weight: 400;
        color: #333333;
      }
    }
  }
}
</style>
