<template>
  <ion-page>
    <ion-tabs>
      <ion-router-outlet></ion-router-outlet>
      <ion-tab-bar slot="bottom">
        <ion-tab-button tab="home" href="/tabs/home">
          <font-awesome-icon class="menu-icon" icon="fa-solid fa-house" />
          <ion-label class="menu-title">首页</ion-label>
        </ion-tab-button>

        <ion-tab-button tab="msg" href="/tabs/msg">
          <font-awesome-icon class="menu-icon" icon="fa-solid fa-message" />
          <ion-label class="menu-title">消息</ion-label>
        </ion-tab-button>

        <ion-tab-button tab="find" href="/tabs/find">
          <font-awesome-icon class="menu-icon" icon="fa-solid fa-infinity" />
          <ion-label class="menu-title">发现</ion-label>
        </ion-tab-button>

        <ion-tab-button tab="my" href="/tabs/my">
          <font-awesome-icon class="menu-icon" icon="fa-solid fa-user" />
          <ion-label class="menu-title">我的</ion-label>
        </ion-tab-button>
      </ion-tab-bar>
    </ion-tabs>
  </ion-page>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import {
  IonTabBar,
  IonTabButton,
  IonTabs,
  IonLabel,
  IonPage,
  IonRouterOutlet,
} from '@ionic/vue';
import { ellipse, square, triangle } from 'ionicons/icons';

export default defineComponent({
  name: 'TabsPage',
  components: {
    IonLabel,
    IonTabs,
    IonTabBar,
    IonTabButton,
    IonPage,
    IonRouterOutlet,
  },
  setup() {
    return {
      ellipse,
      square,
      triangle,
    };
  },
});
</script>

<style lang="scss" scoped>
ion-tab-button {
  --color-selected: #49c064;
  --color: #64646c;
}
.menu-icon {
  font-size: 32px;
}
.menu-title {
  font-size: 24px;
}
</style>
