<template>
  <div class="friend-card" style="border-radius: 16px">
    <img class="head" src="../assets/img/head.jpg" alt="" />
    <div class="row1">
      <span class="nick">{{ friend.nickName }}</span>
      <el-tag class="ml-2 age" type="success">{{ friend.age }}岁</el-tag>
      <sex class="sex" :sex="friend.sex"></sex>
    </div>
    <div class="row2">
      <span>吃素{{ friend.vAge }}年</span>
      <div style="width: 1px" class="vertical-line"></div>
      <span>{{ friend.job }}</span>
      <div style="width: 1px" class="vertical-line"></div>
      <span>{{ friend.placeOfResidence }}</span>
    </div>
    <div class="row3">
      <font-awesome-icon class="briefcase" icon="fa-solid fa-briefcase" />
      <span class="say">{{ friend.say }}</span>
    </div>
    <div class="row4">
      <el-tag
        class="ml-2 personality-item"
        type="warning"
        v-for="p in friend.personality"
        :key="p"
        >{{ p }}</el-tag
      >
    </div>
    <div class="row5">
      <span class="personal-info">个人简介：{{ friend.personalInfo }}</span>
    </div>
  </div>
</template>

<script lang="ts">
import { IFriend } from '@/store/modules/Friends';
import { Options, Vue } from 'vue-class-component';
import Sex from '@/components/Sex.vue';

@Options({
  props: ['friend'],
  components: {
    Sex,
  },
})
export default class FriendCard extends Vue {
  friend!: IFriend;
}
</script>

<style lang="scss" scoped>
.friend-card {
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

    .nick {
      font-size: 32px;
      color: #333333;
      font-weight: 500;
    }

    .age {
      font-size: 20px;
      margin-left: 12px;
    }

    ::v-deep(.el-tag) {
      height: unset;
      padding: 6px 10px 5px 10px;
    }

    .sex {
      margin-left: 8px;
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
    .say {
      margin-left: 8px;
      color: #666666;
      font-size: 24px;
    }
  }

  .row4 {
    margin-top: 20px;
    .personality-item {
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

    .personal-info {
      color: #999999;
      font-size: 20px;
    }
  }
}
</style>
