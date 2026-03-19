<template>
  <ion-page>
    <ion-content :fullscreen="true">
      <div class="my">
        <!-- <div class="line"></div> -->
        <div class="head-box" @click="goMyDetails()">
          <div style="display: flex">
            <img class="head" src="../assets/img/head.jpg" alt="" />
            <div class="center-box">
              <span class="name">蜡笔小新</span>
              <span class="phone-num">手机号：15156089197</span>
            </div>
          </div>
          <font-awesome-icon
            class="angle-right"
            icon="fa-solid fa-angle-right"
          />
        </div>

        <div class="content">
          <menu-item-one
            style="margin-top: 20px; border-bottom: 1px solid #ededed"
            :title="'钱包'"
          >
            <font-awesome-icon class="menu-icon" icon="fa-solid fa-briefcase" />
          </menu-item-one>
          <menu-item-one @click="goMyQrCode()" :title="'二维码'">
            <font-awesome-icon class="menu-icon" icon="fa-solid fa-briefcase" />
          </menu-item-one>
          <menu-item-one
            @click="goFriendCircle()"
            style="margin-top: 20px; border-bottom: 1px solid #ededed"
            :title="'朋友圈'"
          >
            <font-awesome-icon class="menu-icon" icon="fa-solid fa-briefcase" />
          </menu-item-one>
          <menu-item-one @click="goCollection()" :title="'收藏'">
            <font-awesome-icon class="menu-icon" icon="fa-solid fa-briefcase" />
          </menu-item-one>
          <menu-item-one
            @click="goChatRoom()"
            style="margin-top: 20px"
            :title="'联系我们'"
          >
            <font-awesome-icon class="menu-icon" icon="fa-solid fa-briefcase" />
          </menu-item-one>
          <menu-item-one
            @click="goSetting()"
            style="margin-top: 20px"
            :title="'设置'"
          >
            <font-awesome-icon class="menu-icon" icon="fa-solid fa-briefcase" />
          </menu-item-one>
        </div>
      </div>
    </ion-content>
  </ion-page>
</template>

<script lang="ts">
import { IonPage, IonContent } from '@ionic/vue';
import { Options, Vue } from 'vue-class-component';
import MenuItemOne from '@/components/MenuItemOne.vue';

@Options({
  components: {
    IonPage,
    IonContent,
    MenuItemOne,
  },
})
export default class My extends Vue {
  goMyQrCode() {
    this.$router.push({ path: '/my-qr-code' });
  }

  goFriendCircle() {
    this.$router.push({ path: '/friend-circle' });
  }

  goCollection() {
    this.$router.push({ path: '/collection' });
  }

  goChatRoom() {
    this.$router.push({ path: '/chat-room' });
  }

  goSetting() {
    this.$router.push({ path: '/setting' });
  }

  goMyDetails() {
    this.$router.push({ path: '/my-details' });
  }
}
</script>

<style lang="scss" scoped>
.my {
  background-color: #ededed;
  height: 100%;
  overflow: auto;

  .line {
    width: 100%;
    height: 100px;
    border-bottom: 1px solid #dcdcdc;
    background-color: white;
  }

  .head-box {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 30px 29px 70px 24px;
    background-color: white;

    .head {
      width: 130px;
      height: 130px;
      border-radius: 16px;
    }

    .center-box {
      margin-left: 30px;
      display: flex;
      flex-direction: column;
      justify-content: space-evenly;

      .name {
        font-size: 36px;
        color: #333333;
      }

      .phone-num {
        font-size: 30px;
        color: #666666;
      }
    }

    .angle-right {
      font-size: 30px;
      color: #bbbbbb;
    }
  }

  .content {
    .menu-icon {
      font-size: 34px;
    }
  }
}
</style>
