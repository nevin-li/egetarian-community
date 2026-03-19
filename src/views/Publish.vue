<template>
  <ion-page>
    <ion-content :fullscreen="true">
      <div class="publish">
        <div class="top">
          <div>
            <font-awesome-icon
              @click="back()"
              class="left-icon"
              icon="fa-solid fa-chevron-left"
            />
            <span class="title">发布</span>
          </div>
          <el-button class="send-btm" type="success">发布</el-button>
        </div>

        <div class="text-box">
          <textarea
            rows="8"
            class="text"
            v-model="state.text"
            placeholder="说点什么。。"
          />
        </div>

        <div class="img-box">
          <img class="pic" src="../assets/img/top-background.jpg" alt="" />
          <div class="add-pic">
            <font-awesome-icon icon="fa-solid fa-plus" />
          </div>
        </div>

        <div class="setting">
          <div class="item">
            <div class="left">
              <font-awesome-icon
                class="briefcase"
                icon="fa-solid fa-briefcase"
              />
              <span class="title">所在位置</span>
            </div>
            <font-awesome-icon
              class="angle-right"
              icon="fa-solid fa-angle-right"
            />
          </div>
          <div class="item">
            <div class="left">
              <font-awesome-icon
                class="briefcase"
                icon="fa-solid fa-briefcase"
              />
              <span class="title">提醒谁看</span>
            </div>
            <font-awesome-icon
              class="angle-right"
              icon="fa-solid fa-angle-right"
            />
          </div>
          <div class="item" style="border-bottom: 1px solid #eeeeee">
            <div class="left">
              <font-awesome-icon
                class="briefcase"
                icon="fa-solid fa-briefcase"
              />
              <span class="title">谁可以看</span>
            </div>
            <div class="right">
              <span class="value">公开</span>
              <font-awesome-icon
                class="angle-right"
                icon="fa-solid fa-angle-right"
              />
            </div>
          </div>
        </div>
      </div>
    </ion-content>
  </ion-page>
</template>

<script lang="ts">
import { Options, Vue } from 'vue-class-component';
import { IonPage, IonContent } from '@ionic/vue';
import { reactive } from 'vue';

@Options({
  components: {
    IonPage,
    IonContent,
  },
})
export default class Publish extends Vue {
  state = reactive<{
    text: string;
  }>({
    text: '',
  });

  back() {
    this.$router.back();
  }
}
</script>

<style lang="scss" scoped>
.publish {
  padding-top: 44px;
  background-color: white;
  height: 100%;
  display: flex;
  flex-direction: column;

  .top {
    padding: 0 24px;
    padding-bottom: 20px;
    display: flex;
    align-items: center;
    justify-content: space-between;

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

    .menu {
    }

    .send-btm {
      font-size: 30px;
      height: 100%;
    }
  }

  .text-box {
    padding: 0 44px;
    padding-top: 59px;

    .text {
      font-size: 34px;
      font-weight: 400;
      border: unset;
      width: 100%;
      resize: none;
    }
    .text:focus {
      outline: unset;
    }
  }

  .img-box {
    margin-top: 20px;
    padding: 0 44px;
    display: flex;

    .pic {
      width: 190px;
      height: 190px;
    }

    .add-pic {
      width: 190px;
      height: 190px;
      background-color: #f7f7f7;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #bbbbbb;
      margin-left: 30px;
      font-size: 100px;
    }
  }

  .setting {
    padding: 0 44px;
    margin-top: 152px;

    .item {
      padding: 25px 0;
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-top: 1px solid #eeeeee;

      .left {
        display: flex;
        align-items: center;

        .briefcase {
          font-size: 36px;
          color: #333333;
        }

        .title {
          margin-left: 33px;
          font-size: 36px;
          color: #333333;
          font-weight: 400;
        }
      }

      .angle-right {
        font-size: 36px;
        color: #bbbbbb;
      }

      .right {
        .value {
          font-size: 32px;
          color: #333333;
          font-weight: 400;
          margin-right: 25px;
        }
      }
    }
  }
}
</style>
