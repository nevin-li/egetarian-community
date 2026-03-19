<template>
  <div class="job-card" style="border-radius: 16px">
    <img class="head" src="../assets/img/head.jpg" alt="" />
    <div class="row1">
      <span class="name">{{ job.name }}</span>
      <el-tag class="ml-2 num" type="success">{{ job.num }}位</el-tag>
    </div>
    <div class="row2">
      <span>{{ job.place }}</span>
      <div style="width: 1px" class="vertical-line"></div>
      <span>{{ job.minSalary }}k-{{ job.maxSalary }}k</span>
      <div style="width: 1px" class="vertical-line"></div>
      <span>{{ job.needYears }}年以上工作经验</span>
    </div>
    <div class="row3">
      <font-awesome-icon class="briefcase" icon="fa-solid fa-briefcase" />
      <span class="restaurant-name">{{ job.restaurantName }}</span>
    </div>
    <div class="row4">
      <el-tag
        class="ml-2 welfare-item"
        type="warning"
        v-for="p in job.welfare"
        :key="p"
        >{{ p }}</el-tag
      >
    </div>
    <div class="row5">
      <span class="job-info">岗位简介：{{ job.jobInfo }}</span>
    </div>
  </div>
</template>

<script lang="ts">
import { IJob } from '@/store/modules/Job';
import { Options, Vue } from 'vue-class-component';

@Options({
  props: ['job'],
})
export default class JobCard extends Vue {
  job!: IJob;
}
</script>

<style lang="scss" scoped>
.job-card {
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

    .num {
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
    .restaurant-name {
      margin-left: 8px;
      color: #666666;
      font-size: 24px;
    }
  }

  .row4 {
    margin-top: 20px;

    .welfare-item {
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

    .job-info {
      color: #999999;
      font-size: 20px;
    }
  }
}
</style>
