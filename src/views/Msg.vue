<template>
  <ion-page>
    <ion-content :fullscreen="true">
      <div class="msg">
        <div class="top">
          <span class="page-name">消息</span>
          <div>
            <font-awesome-icon
              class="glass"
              icon="fa-solid fa-magnifying-glass"
            />
            <font-awesome-icon class="plus" icon="fa-solid fa-circle-plus" />
          </div>
        </div>
        <div class="content">
          <talk-person
            v-for="item in state.talkPersion"
            :key="item.id"
            :talkPerson="item"
            @click="goChatRoom()"
          ></talk-person>
        </div>
      </div>
    </ion-content>
  </ion-page>
</template>

<script lang="ts">
import { IonPage, IonContent } from '@ionic/vue';
import TalkPerson from '@/components/TalkPerson.vue';
import { Options, Vue } from 'vue-class-component';
import { reactive } from 'vue';

export interface ITalkPerson {
  id: number;
  name: string;
  msg: string;
  time: string;
}

@Options({
  components: {
    IonContent,
    IonPage,
    TalkPerson,
  },
})
export default class Msg extends Vue {
  state = reactive<{
    talkPersion: ITalkPerson[];
  }>({
    talkPersion: [
      {
        id: 0,
        name: '蜡笔小新',
        time: '22:18',
        msg: '你好，我有不懂得问题想请教你',
      },
      {
        id: 1,
        name: '小黑老师',
        time: '22:18',
        msg: '你好，我有不懂得问题想请教你',
      },
      {
        id: 2,
        name: '柯南',
        time: '22:18',
        msg: '你好，我有不懂得问题想请教你',
      },
      {
        id: 3,
        name: '哆啦A梦',
        time: '22:18',
        msg: '你好，我有不懂得问题想请教你',
      },
      {
        id: 4,
        name: '大熊',
        time: '22:18',
        msg: '你好，我有不懂得问题想请教你',
      },
      {
        id: 5,
        name: '静香',
        time: '22:18',
        msg: '你好，我有不懂得问题想请教你',
      },
    ],
  });

  goChatRoom() {
    this.$router.push({ path: '/chat-room' });
  }
}
</script>

<style lang="scss" scoped>
.msg {
  background-color: #ededed;
  height: 100%;
  padding-top: 44px;
  display: flex;
  flex-direction: column;

  .top {
    display: flex;
    justify-content: space-between;
    padding: 0 24px;
    padding-bottom: 20px;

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
    flex: 1;
    overflow: auto;
    background-color: white;
  }
}
</style>
