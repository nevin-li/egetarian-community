<template>
  <div class="friend">
    <div class="quick-filter">
      <div class="left">
        <span class="light-item">推荐</span>
        <span class="light-item left-40">最新</span>
        <span @click="goFilter()" class="light-item left-40">筛选</span>
      </div>

      <div class="right">
        <el-tag class="ml-2 left-20" type="success">男士</el-tag>
        <el-tag class="ml-2 left-20" type="success">合肥</el-tag>
        <el-tag class="ml-2 left-20" type="success">厨师</el-tag>
      </div>
    </div>

    <div class="home-content">
      <friend-card
        class="item"
        v-for="friend in friendList"
        :key="friend.id"
        :friend="friend"
        @click="goPersonalDetails()"
      ></friend-card>
    </div>
  </div>
</template>

<script lang="ts">
import { IFriend } from '@/store/modules/Friends';
import { Options, Vue } from 'vue-class-component';
import { mapGetters } from 'vuex';
import FriendCard from '@/components/FriendCard.vue';

@Options({
  components: {
    FriendCard,
  },
  computed: {
    ...mapGetters('Friends', ['friendList']),
  },
})
export default class Friend extends Vue {
  friendList!: IFriend[];

  goPersonalDetails() {
    this.$router.push({ path: '/personal-details' });
  }

  goFilter() {
    this.$router.push({ path: '/filter' });
  }
}
</script>

<style lang="scss" scoped>
.friend {
  display: flex;
  flex-direction: column;
  height: 100%;

  .quick-filter {
    padding: 16px 20px 16px 24px;
    display: flex;
    justify-content: space-between;
    align-items: center;

    .left {
      .light-item {
        font-size: 28px;
        font-weight: 300;
        color: #333333;
      }

      .left-40 {
        margin-left: 40px;
      }
    }

    .right {
      ::v-deep(.el-tag) {
        font-size: 24px;
        height: unset;
        padding: 12px 20px 10px 20px;
      }

      .left-20 {
        margin-left: 20px;
      }
    }
  }

  .home-content {
    flex: 1;
    background-color: #f7f7f7;
    padding: 24px 20px;
    overflow-y: auto;

    .item {
      margin-bottom: 20px;
    }
  }
}
</style>
