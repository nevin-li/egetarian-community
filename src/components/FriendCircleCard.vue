<template>
  <div class="friend-circle-card">
    <img src="../assets/img/head.jpg" class="head" alt="" />
    <div class="right">
      <span class="name">蜡笔小新</span>
      <div class="text">
        我们都喜欢光虽然转瞬即逝。但你还是你们有我们—喊就颤心的最美名字——余秀华的《风吹》
      </div>
      <div class="img-box">
        <img src="../assets/img/top-background.jpg" alt="" />
      </div>
      <div class="time-box">
        <span class="time">10分钟前</span>
        <div class="menu">
          <point-menu  :num="2"></point-menu>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { Options, Vue } from 'vue-class-component';
import PointMenu from './PointMenu.vue';

@Options({
  components: {
    PointMenu,
  },
})
export default class FriendCircleCard extends Vue {}
</script>

<style lang="scss" scoped>
.friend-circle-card {
  display: flex;

  .head {
    width: 80px;
    height: 80px;
    border-radius: 8px;
  }

  .right {
    margin-left: 20px;

    .name {
      font-size: 34px;
      color: #5c6a91;
      font-weight: 500;
    }

    .text {
      font-size: 32px;
      color: #333333;
      font-weight: 500;
      margin-top: 15px;
      margin-bottom: 30px;
    }

    .img-box {
      img {
        width: 320px;
      }
    }

    .time-box {
      margin-top: 27px;
      display: flex;
      justify-content: space-between;

      .time {
        font-size: 28px;
        color: #bbbbbb;
        font-weight: 400;
      }

      .menu {
        font-size: 28px;
        line-height: 28px;
      }
    }
  }
}
</style>
