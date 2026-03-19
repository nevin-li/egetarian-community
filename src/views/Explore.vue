<template>
  <ion-page>
    <ion-content :fullscreen="true">
      <div class="explore">
        <div class="top">
          <div>
            <font-awesome-icon
              @click="back()"
              class="left-icon"
              icon="fa-solid fa-chevron-left"
            />
            <span class="title">探一探</span>
          </div>
          <span class="filter">筛选</span>
        </div>

        <div class="explore-box">
          <explore-card class="item"></explore-card>
          <explore-card class="item"></explore-card>
          <explore-card class="item"></explore-card>
        </div>
      </div>
    </ion-content>
  </ion-page>
</template>

<script lang="ts">
import { IonPage, IonContent } from '@ionic/vue';
import { Options, Vue } from 'vue-class-component';
import ExploreCard from '@/components/ExploreCard.vue';

@Options({
  components: {
    IonPage,
    IonContent,
    ExploreCard,
  },
})
export default class Explore extends Vue {
  back() {
    this.$router.back();
  }
}
</script>

<style lang="scss" scoped>
.explore {
  padding-top: 44px;
  background-color: white;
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

    .filter {
      font-size: 36px;
      color: #333333;
    }
  }

  .explore-box {
    position: relative;
    margin-top: 40px;
    margin-left: 25px;

    .item {
      width: 650px;
      position: absolute;
      z-index: 3;
    }
    .item:nth-child(2) {
      top: 30px;
      left: 25px;
      z-index: 2;
    }
    .item:nth-child(3) {
      top: 60px;
      left: 50px;
      z-index: 1;
    }
  }
}
</style>
