<template>
  <div class="explore-card">
    <div class="pic-num-box">
      <font-awesome-icon class="img" icon="fa-solid fa-image" />
      <span class="num">4</span>
    </div>

    <div class="top-img">
      <img src="../assets/img/top-background.jpg" alt="" class="img" />
    </div>
    <div class="footer">
      <div class="name-box">
        <span class="name">洛洛蛋糕</span>
        <vc-tag class="age" :title="'20岁'"></vc-tag>
        <sex class="sex" :sex="1"></sex>
      </div>
      <div class="say">签名：我们都喜欢光虽然转瞬即逝。</div>
      <div class="distance">500m</div>
      <div class="star">
        <font-awesome-icon class="icon-star" icon="fa-solid fa-star" />
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { Options, Vue } from 'vue-class-component';
import VcTag from '@/vc-components/vc-tag.vue';
import Sex from './Sex.vue';

@Options({
  components: {
    VcTag,
    Sex,
  },
})
export default class ExploreCard extends Vue {}
</script>

<style lang="scss" scoped>
.explore-card {
  position: relative;
  border-radius: 14px;
  box-shadow: 2px 2px 8px 1px #eeeeee;

  .pic-num-box {
    padding: 10px 26px;
    border-radius: 26px;
    background-color: black;
    opacity: 0.15;
    position: absolute;
    top: 30px;
    left: 30px;

    .img {
      font-size: 32px;
      color: white;
    }

    .num {
      font-size: 32px;
      color: white;
      font-weight: 400;
      margin-left: 8px;
    }
  }

  .top-img {
    height: 1080px;

    .img {
      border-top-left-radius: 14px;
      border-top-right-radius: 14px;
      height: 100%;
    }
  }

  .footer {
    padding: 20px 30px;
    background-color: white;
    border-radius: 0px 0px 14px 14px;
    position: relative;

    .name-box {
      display: flex;
      align-items: center;

      .name {
        font-size: 32px;
        font-weight: 500;
        color: #333333;
      }

      .age {
        margin-left: 10px;
      }

      .sex {
        font-size: 32px;
        margin-left: 20px;
      }
    }

    .say {
      font-size: 28px;
      color: #666666;
      font-weight: 300;
      margin-top: 10px;
    }

    .distance {
      font-size: 28px;
      color: #666666;
      font-weight: 300;
      margin-top: 10px;
    }

    .star {
      width: 108px;
      height: 108px;
      border-radius: 50%;
      background: linear-gradient(129deg, #49c064 0%, #6ee98a 100%);
      position: absolute;
      top: 0;
      right: 30px;
      transform: translateY(-50%);
      display: flex;
      justify-content: center;
      align-items: center;

      .icon-star {
        color: white;
        width: 50px;
        height: 50px;
      }
    }
  }
}
</style>
