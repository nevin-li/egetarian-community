<template>
  <div class="restaurant-card" style="border-radius: 16px">
    <img class="head" src="../assets/img/head.jpg" alt="" />
    <div class="row1">
      <span class="name">{{ restaurant.name }}</span>
      <el-tag class="ml-2 vegetarian-type" type="success">{{
        restaurant.vegetarianType
      }}</el-tag>
    </div>
    <div class="row2">
      <span>{{ restaurant.place }}</span>
      <div style="width: 1px" class="vertical-line"></div>
      <span>人均{{ restaurant.perCapita }}元</span>
      <div style="width: 1px" class="vertical-line"></div>
      <span>经营{{ restaurant.age }}年</span>
    </div>
    <div class="row3">
      <font-awesome-icon class="briefcase" icon="fa-solid fa-briefcase" />
      <span class="cook-style">{{ restaurant.cookStyle }}</span>
    </div>
    <div class="row4">
      <el-tag
        class="ml-2 speciality-item"
        type="warning"
        v-for="p in restaurant.specialityList"
        :key="p"
        >{{ p }}</el-tag
      >
    </div>
    <div class="row5">
      <span class="restaurant-info"
        >餐厅简介：{{ restaurant.restaurantInfo }}</span
      >
    </div>
  </div>
</template>

<script lang="ts">
import { IRestaurant } from '@/store/modules/Restaurant';
import { Options, Vue } from 'vue-class-component';

@Options({
  props: ['restaurant'],
})
export default class RestaurantCard extends Vue {
  restaurant!: IRestaurant;
}
</script>

<style lang="scss" scoped>
.restaurant-card {
  padding: 20px 24px 24px 20px;
  background-color: white;
  position: relative;

  .head {
    position: absolute;
    right: 24px;
    width: 100px;
    height: 100px;
    border-radius: 50%;
  }

  .row1 {
    display: flex;
    align-items: center;

    .name {
      font-size: 32px;
      color: #333333;
      font-weight: 500;
    }

    .vegetarian-type {
      font-size: 20px;
      margin-left: 12px;
    }

    ::v-deep(.el-tag) {
      height: unset;
      padding: 6px 10px 5px 10px;
    }
  }

  .row2 {
    display: flex;
    align-items: center;
    margin-top: 20px;

    span {
      font-size: 24px;
      color: #333333;
    }

    .vertical-line {
      height: 24px;
      background-color: #333333;
      margin: 0 10px;
    }
  }

  .row3 {
    margin-top: 15px;

    .briefcase {
      font-size: 24px;
      color: #666666;
    }
    .cook-style {
      margin-left: 8px;
      color: #666666;
      font-size: 24px;
    }
  }

  .row4 {
    margin-top: 20px;

    .speciality-item {
      margin-right: 12px;
    }

    ::v-deep(.el-tag) {
      font-size: 24px;
      height: unset;
      padding: 6px 20px 5px 20px;
    }
  }

  .row5 {
    margin-top: 20px;

    .restaurant-info {
      color: #999999;
      font-size: 20px;
    }
  }
}
</style>
