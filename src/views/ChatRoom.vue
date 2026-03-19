<template>
  <ion-page>
    <ion-content :fullscreen="true">
      <div class="chat-room">
        <div class="top">
          <div>
            <font-awesome-icon
              @click="back()"
              class="left-icon"
              icon="fa-solid fa-chevron-left"
            />
            <span class="title">客服一号</span>
          </div>
          <div class="right">
            <font-awesome-icon
              class="glass"
              icon="fa-solid fa-magnifying-glass"
            />
            <point-menu
              class="menu"
              :num="3"
              :backgroundColor="'#ededed'"
              :color="'#333333'"
            ></point-menu>
          </div>
        </div>

        <div class="content">
          <template v-for="item in 10" :key="item">
            <people-left></people-left>
            <people-right></people-right>
          </template>
        </div>

        <div class="operate-box">
          <font-awesome-icon class="menu-icon" icon="fa-solid fa-briefcase" />
          <el-input
            class="input-text"
            v-model="state.inputText"
            :autosize="{ minRows: 1, maxRows: 5 }"
            type="textarea"
            placeholder=""
            resize="none"
          />
          <font-awesome-icon class="menu-icon" icon="fa-solid fa-briefcase" />
          <font-awesome-icon class="menu-icon" icon="fa-solid fa-briefcase" />
        </div>
      </div>
    </ion-content>
  </ion-page>
</template>

<script lang="ts">
import { Options, Vue } from 'vue-class-component';
import { IonPage, IonContent } from '@ionic/vue';
import PointMenu from '@/components/PointMenu.vue';
import PeopleLeft from '@/components/chat-root/people-left.vue';
import PeopleRight from '@/components/chat-root/people-right.vue';
import { reactive } from 'vue';

@Options({
  components: {
    IonPage,
    IonContent,
    PointMenu,
    PeopleLeft,
    PeopleRight,
  },
})
export default class ChatRoom extends Vue {
  state = reactive<{
    inputText: string;
  }>({
    inputText: '',
  });

  back() {
    this.$router.back();
  }
}
</script>

<style lang="scss" scoped>
.chat-room {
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
    border-bottom: 1px solid #e5e5e5;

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

    .send-btm {
      font-size: 30px;
      height: 100%;
    }

    .right {
      display: flex;
      align-items: center;

      .glass {
        font-size: 36px;
        color: #333333;
      }

      .menu {
        margin-left: 20px;
      }
    }
  }

  .content {
    padding: 24px;
    flex: 1;
    overflow: auto;

    * {
      margin-top: 65px;
    }
  }

  .operate-box {
    padding: 17px 24px;
    display: flex;
    align-items: center;
    > *:nth-child(n + 2) {
      margin-left: 20px;
    }

    .input-text {
      ::v-deep(.el-textarea__inner) {
        font-size: 30px;
        color: #333333;
        font-weight: 400;
        outline-color: #333333;
        border: none;
        box-shadow: unset;
      }

      ::v-deep(.el-textarea__inner:focus) {
        outline: none;
      }
    }

    .menu-icon {
      font-size: 50px;
    }
  }
}
</style>
