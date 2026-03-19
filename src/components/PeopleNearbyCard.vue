<template>
  <div class="people-nearby-card">
    <img class="head" src="../assets/img/head.jpg" alt="" />
    <div class="right">
      <div class="left">
        <div class="top">
          <span class="name">{{ peopleNearby.name }}</span>
          <sex class="sex" :sex="peopleNearby.sex"></sex>
        </div>
        <div class="bottom">{{ peopleNearby.distance }}米以内</div>
      </div>
      <div class="talk">{{ peopleNearby.talk }}</div>
    </div>
  </div>
</template>

<script lang="ts">
import { Options, Vue } from 'vue-class-component';
import Sex from '@/components/Sex.vue';
import { IPeopleNearby } from '@/store/modules/PeopleNearby';

@Options({
  props: {
    peopleNearby: {
      type: Object,
    },
  },
  components: {
    Sex,
  },
})
export default class PeopleNearbyCard extends Vue {
  peopleNearby!: IPeopleNearby;
}
</script>

<style lang="scss" scoped>
.people-nearby-card {
  display: flex;
  background-color: white;
  align-items: center;
  padding-left: 24px;

  .head {
    width: 90px;
    height: 90px;
    border-radius: 10px;
  }

  .right {
    flex: 1;
    display: flex;
    justify-content: space-between;
    padding: 24px 0;
    margin-left: 20px;
    padding-right: 24px;
    border-bottom: 1px solid #eeeeee;

    .left {
      display: flex;
      flex-direction: column;
      justify-content: space-between;

      .top {
        display: flex;
        align-items: center;

        .name {
          font-size: 32px;
          color: #333333;
          font-weight: 500;
        }

        .sex {
          margin-left: 12px;
        }
      }

      .bottom {
        font-size: 28px;
        color: #999999;
        font-weight: 400;
      }
    }

    .talk {
      font-size: 24px;
      color: #333333;
      font-weight: 300;
      width: 50%;
    }
  }
}
</style>
