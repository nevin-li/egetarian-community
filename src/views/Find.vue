<template>
  <ion-page>
    <ion-content :fullscreen="true">
      <div class="find">
        <div class="top">
          <span class="page-name">发现</span>
          <div>
            <font-awesome-icon
              class="glass"
              icon="fa-solid fa-magnifying-glass"
            />
            <font-awesome-icon class="plus" icon="fa-solid fa-circle-plus" />
          </div>
        </div>
        <div class="content">
          <menu-item-one
            @click="goFriendCircle()"
            style="margin-top: 20px"
            :title="'朋友圈'"
          >
            <font-awesome-icon class="menu-icon" icon="fa-solid fa-briefcase" />
          </menu-item-one>
          <menu-item-one
            @click="goPeopleNearby()"
            style="margin-top: 20px"
            :title="'附近的人'"
          >
            <font-awesome-icon class="menu-icon" icon="fa-solid fa-briefcase" />
          </menu-item-one>
          <menu-item-one
            style="margin-top: 20px; border-bottom: 1px solid #ededed"
            :title="'扫一扫'"
          >
            <font-awesome-icon class="menu-icon" icon="fa-solid fa-briefcase" />
          </menu-item-one>
          <menu-item-one
            @click="goShake()"
            style="border-bottom: 1px solid #ededed"
            :title="'摇一摇'"
          >
            <font-awesome-icon class="menu-icon" icon="fa-solid fa-briefcase" />
          </menu-item-one>
          <menu-item-one @click="goExplore()" :title="'探一探'">
            <font-awesome-icon class="menu-icon" icon="fa-solid fa-briefcase" />
          </menu-item-one>
          <menu-item-one
            @click="goCharitable()"
            style="margin-top: 20px"
            :title="'随喜'"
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
export default class Find extends Vue {
  goPeopleNearby() {
    this.$router.push({ path: '/people-nearby' });
  }

  goFriendCircle() {
    this.$router.push({ path: '/friend-circle' });
  }

  goCharitable() {
    this.$router.push({ path: '/charitable' });
  }

  goShake() {
    this.$router.push({ path: '/shake' });
  }

  goExplore() {
    this.$router.push({ path: '/explore' });
  }
}
</script>

<style lang="scss" scoped>
.find {
  background-color: #ededed;
  height: 100%;
  padding-top: 44px;
  overflow: auto;

  .top {
    display: flex;
    justify-content: space-between;
    padding: 0 24px;

    .page-name {
      font-size: 36px;
      color: #333333;
      font-weight: 500;
    }

    .glass {
      color: #333333;
      font-size: 36px;
    }

    .plus {
      margin-left: 43px;
      color: #333333;
      font-size: 36px;
    }
  }

  .content {
    .menu-icon {
      font-size: 34px;
    }
  }
}
</style>
