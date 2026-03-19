<template>
  <div class="talk-person">
    <img class="head" src="../assets/img/head.jpg" alt="" />
    <div class="right">
      <div class="top">
        <span class="name">{{ talkPerson.name }}</span>
        <span class="time">{{ talkPerson.time }}</span>
      </div>
      <span class="short-msg">{{ talkPerson.msg }}</span>
    </div>
  </div>
</template>

<script lang="ts">
import { ITalkPerson } from '@/views/Msg.vue';
import { Options, Vue } from 'vue-class-component';

@Options({
  props: {
    talkPerson: {
      type: Object,
    },
  },
})
export default class TalkPerson extends Vue {
  talkPerson!: ITalkPerson;
}
</script>

<style lang="scss" scoped>
.talk-person {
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
    flex-direction: column;
    justify-content: space-between;
    padding: 24px 0;
    margin-left: 20px;
    padding-right: 24px;
    border-bottom: 1px solid #eeeeee;

    .top {
      display: flex;
      justify-content: space-between;

      .name {
        color: #333333;
        font-size: 30px;
        font-weight: 500;
      }

      .time {
        color: #bbbbbb;
        font-size: 24px;
        font-weight: 400;
      }
    }

    .short-msg {
      color: #999999;
      font-size: 28px;
      font-weight: 400;
    }
  }
}
</style>
