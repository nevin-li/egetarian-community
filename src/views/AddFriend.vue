<template>
  <ion-page>
    <ion-content :fullscreen="true">
      <div class="add-friend">
        <div class="top-box">
          <div class="top">
            <div>
              <font-awesome-icon
                @click="back()"
                class="left-icon"
                icon="fa-solid fa-chevron-left"
              />
              <span class="title">添加好友</span>
            </div>
            <point-menu
              class="menu"
              :num="3"
              :backgroundColor="'#ffffff'"
              :color="'#333333'"
            ></point-menu>
          </div>

          <div class="head-box">
            <img class="head" src="../assets/img/head.jpg" alt="" />
            <div class="name-box">
              <span class="name">蜡笔小新</span>
              <span class="place">地区：中国安徽合肥</span>
            </div>
          </div>

          <div class="remarks-box">
            <span class="remarks">备注和标签</span>
            <font-awesome-icon
              class="angle-right"
              icon="fa-solid fa-angle-right"
            />
          </div>
        </div>

        <div class="friend-circle-card">
          <div class="left">
            <span class="title">朋友圈</span>
            <div class="pic-box">
              <img src="../assets/img/head.jpg" alt="" />
              <img src="../assets/img/head.jpg" alt="" />
              <img src="../assets/img/head.jpg" alt="" />
            </div>
          </div>
          <font-awesome-icon
            class="angle-right"
            icon="fa-solid fa-angle-right"
          />
        </div>

        <div class="add">添加好友</div>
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
export default class AddFriend extends Vue {
  back() {
    this.$router.back();
  }
}
</script>

<style lang="scss" scoped>
.add-friend {
  background-color: #ededed;
  height: 100%;
  display: flex;
  flex-direction: column;

  .top-box {
    background-color: white;
    padding-left: 26px;
    padding-right: 24px;

    .top {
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

      .menu {
      }
    }

    .head-box {
      background-color: white;
      display: flex;
      margin-top: 70px;
      padding-bottom: 41px;
      border-bottom: 1px solid #eeeeee;

      .head {
        height: 130px;
        width: 130px;
        border-radius: 16px;
      }

      .name-box {
        display: flex;
        flex-direction: column;
        justify-content: space-evenly;
        margin-left: 30px;

        .name {
          font-size: 42px;
          color: #333333;
          font-weight: 500;
        }

        .place {
          font-size: 30px;
          color: #666666;
          font-weight: 400;
        }
      }
    }

    .remarks-box {
      background-color: white;
      padding: 30px 0 36px 0;
      display: flex;
      justify-content: space-between;
      align-items: center;

      .remarks {
        font-size: 34px;
        color: #333333;
        font-weight: 400;
      }

      .angle-right {
        color: #bbbbbb;
        font-size: 30px;
        margin-right: 14px;
      }
    }
  }

  .friend-circle-card {
    padding: 32px 38px 32px 24px;
    background-color: white;
    display: flex;
    justify-content: space-between;
    margin-top: 20px;
    align-items: center;

    .left {
      display: flex;
      align-items: center;

      .title {
        font-size: 34px;
        color: #333333;
        font-weight: 400;
      }

      .pic-box {
        margin-left: 50px;

        img {
          width: 96px;
          height: 96px;
          margin-right: 15px;
        }
      }
    }

    .angle-right {
      color: #bbbbbb;
      font-size: 30px;
    }
  }

  .add {
    margin-top: 20px;
    background-color: white;
    font-size: 34px;
    color: #5c6a91;
    font-weight: 500;
    padding: 28px 0;
    text-align: center;
  }
}
</style>
