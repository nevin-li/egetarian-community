<template>
  <div class="people-right">
    <div class="content">
      <span class="text">我对你们APP有一个改进意见</span>
    </div>
    <img class="head" src="../../assets/img/head.jpg" alt="" />
  </div>
</template>

<script lang="ts">
import { Options, Vue } from 'vue-class-component';

@Options({})
export default class PeopleRight extends Vue {}
</script>

<style lang="scss" scoped>
.people-right {
  display: flex;
  justify-content: right;
  margin-left: 80px;

  .content {
    margin-right: 20px;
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

  .head {
    width: 90px;
    height: 90px;
    border-radius: 10px;
  }
}
</style>
