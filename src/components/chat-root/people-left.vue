<template>
  <div class="people-left">
    <img class="head" src="../../assets/img/head.jpg" alt="" />
    <div class="content">
      <span class="text">您好，我是素友APP的客服，有什么 可以帮您。</span>
    </div>
  </div>
</template>

<script lang="ts">
import { Options, Vue } from 'vue-class-component';

@Options({})
export default class PeopleLeft extends Vue {}
</script>

<style lang="scss" scoped>
.people-left {
  display: flex;
  margin-right: 80px;

  .head {
    width: 90px;
    height: 90px;
    border-radius: 10px;
  }

  .content {
    margin-left: 20px;
    padding: 23px 6px 23px 25px;
    background-color: white;
    border-radius: 14px;
    flex: 1;

    .text {
      font-size: 30px;
      font-weight: 400;
      color: #333333;
    }
  }
}
</style>
