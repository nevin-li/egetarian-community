<template>
  <ion-page>
    <ion-content :fullscreen="true">
      <div class="shake">
        <div class="top">
          <div>
            <font-awesome-icon
              @click="back()"
              class="left-icon"
              icon="fa-solid fa-chevron-left"
            />
            <span class="title">附近的人</span>
          </div>
          <font-awesome-icon class="setting" icon="fa-solid fa-gear" />
        </div>

        <div class="footer">
          <font-awesome-icon class="people" icon="fa-solid fa-user" />
          <span class="text">人</span>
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
export default class Shake extends Vue {
  back() {
    this.$router.back();
  }
}
</script>

<style lang="scss" scoped>
.shake {
  padding-top: 44px;
  background-color: #212121;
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
      color: white;
    }

    .title {
      font-size: 36px;
      font-weight: 500;
      margin-left: 24px;
      color: white;
    }

    .setting {
      font-size: 36px;
      color: white;
    }
  }

  .footer {
    text-align: center;
    display: flex;
    flex-direction: column;
    align-items: center;
    position: fixed;
    bottom: 10%;
    width: 100%;

    .people {
      color: #49c064;
      font-size: 60px;
    }

    .text {
      font-size: 24px;
      font-weight: 400;
      color: #49c064;
      margin-top: 15px;
    }
  }
}
</style>
