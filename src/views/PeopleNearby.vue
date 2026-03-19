<template>
  <ion-page>
    <ion-content :fullscreen="true">
      <div class="people-nearby">
        <div class="top">
          <div>
            <font-awesome-icon
              @click="back()"
              class="left-icon"
              icon="fa-solid fa-chevron-left"
            />
            <span class="title">附近的人</span>
          </div>
          <point-menu
            class="menu"
            :num="3"
            :backgroundColor="'#ededed'"
            :color="'#333333'"
          ></point-menu>
        </div>

        <div class="content">
          <people-nearby-card
            v-for="peopleNearby in peopleNearbyList"
            :key="peopleNearby.id"
            :peopleNearby="peopleNearby"
            @click="goAddFriend()"
          ></people-nearby-card>
        </div>
      </div>
    </ion-content>
  </ion-page>
</template>

<script lang="ts">
import { Options, Vue } from 'vue-class-component';
import { IonPage, IonContent } from '@ionic/vue';
import PeopleNearbyCard from '@/components/PeopleNearbyCard.vue';
import { mapGetters } from 'vuex';
import { IPeopleNearby } from '@/store/modules/PeopleNearby';
import PointMenu from '@/components/PointMenu.vue';

@Options({
  components: {
    IonPage,
    IonContent,
    PeopleNearbyCard,
    PointMenu,
  },
  computed: {
    ...mapGetters('PeopleNearby', ['peopleNearbyList']),
  },
})
export default class PeopleNearby extends Vue {
  peopleNearbyList!: IPeopleNearby[];

  back() {
    this.$router.back();
  }

  goAddFriend() {
    this.$router.push({path: '/add-friend'});
  }
}
</script>

<style lang="scss" scoped>
.people-nearby {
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
  }

  .content {
    flex: 1;
    background-color: white;
    overflow-y: auto;
    padding-bottom: 20px;
  }
}
</style>
