<template>
  <ion-page>
    <ion-content :fullscreen="true">
      <div class="personal-details">
        <div class="top">
          <font-awesome-icon
            @click="back()"
            class="left-icon"
            icon="fa-solid fa-chevron-left"
          />
          <span class="title">个人详情</span>
        </div>

        <div class="content">
          <div class="head-card">
            <div class="left">
              <img class="head" src="../assets/img/head.jpg" alt="" />
              <div class="info">
                <div class="top">
                  <span class="name">阿峰</span>
                  <el-tag class="ml-2 age" type="success">22岁</el-tag>
                  <sex class="sex" :sex="0"></sex>
                </div>
                <div class="bottom">希望在这里遇见素食好友</div>
              </div>
            </div>
            <el-button class="add-friend" round type="success">
              <font-awesome-icon
                class="plus"
                icon="fa-solid fa-plus"
              />加好友</el-button
            >
          </div>

          <div class="card">
            <div class="title">吃素时长</div>
            <div class="item-box margin-top-30">
              <el-tag
                @click="openDrawer(PersonalDetailsDrawerContent.vegetAge)"
                class="ml-2 item"
                type="warning"
                >素食十年</el-tag
              >
            </div>
            <div class="title margin-top-30">素食习惯</div>
            <div
              class="item-box margin-top-30"
              @click="openDrawer(PersonalDetailsDrawerContent.vegetHabit)"
            >
              <el-tag class="ml-2 item" type="warning">纯素</el-tag>
              <el-tag class="ml-2 item" type="warning">不饮茶</el-tag>
            </div>
          </div>

          <div class="card">
            <div class="title">家乡</div>
            <div class="item-box margin-top-30">
              <el-tag class="ml-2 item" type="warning">湖北省宜都市</el-tag>
            </div>
            <div class="title margin-top-30">常驻地</div>
            <div class="item-box margin-top-30">
              <el-tag class="ml-2 item" type="warning">广东深圳</el-tag>
            </div>
          </div>

          <div class="card">
            <div class="title">职业头衔</div>
            <div class="item-box margin-top-30">
              <el-tag class="ml-2 item" type="warning">素食厨师</el-tag>
            </div>
          </div>

          <div class="card">
            <div class="title">兴趣爱好</div>
            <div class="item-box margin-top-30">
              <el-tag class="ml-2 item" type="warning">插花</el-tag>
              <el-tag class="ml-2 item" type="warning">爬山</el-tag>
            </div>
            <div class="title margin-top-30">个人特点</div>
            <div class="item-box margin-top-30">
              <el-tag class="ml-2 item" type="warning">善良</el-tag>
              <el-tag class="ml-2 item" type="warning">温和</el-tag>
              <el-tag class="ml-2 item" type="warning">礼貌</el-tag>
              <el-tag class="ml-2 item" type="warning">聪明</el-tag>
            </div>
          </div>

          <div class="card">
            <div class="title">联系方式</div>
            <div class="contact-item margin-top-30">微信：15156089267</div>
            <div class="contact-item margin-top-20">电话：15156089267</div>
            <div class="contact-item margin-top-20">
              邮箱：1515608926@qq.com
            </div>
            <div class="contact-item margin-top-20">QQ：15156089267</div>
            <div class="contact-item margin-top-20">抖音：15156089267</div>
            <div class="contact-item margin-top-20">微博：15156089267</div>
          </div>

          <div class="card">
            <div class="title">自我介绍</div>
            <div class="info margin-top-30">
              本人从2000年开始吃素，一开始的时候只是觉得健康
              后来发现本人从2000年开始吃素，一开始的时候只是 觉得健康。
            </div>
          </div>

          <el-button v-if="!myDetails" class="talk-button" type="success"
            >立即沟通</el-button
          >
          <el-button v-else class="talk-button" type="success"
            >编辑详情</el-button
          >
        </div>
      </div>

      <el-drawer
        v-if="myDetails"
        v-model="state.drawer"
        :direction="state.direction"
        :with-header="false"
        size="40%"
        :before-close="handleClose"
      >
        <div v-show="state.isShowVegetAgeInDrawer">
          <van-picker
            title="素食时长"
            :columns="state.vegetAgeList"
            @confirm="onConfirmVegetAgeReq"
            @cancel="onCancel"
          />
        </div>
        <div v-show="state.isShowVegetHabitInDrawer">
          <van-picker
            title="素食习惯"
            :columns="state.vegetHabitList"
            @confirm="onConfirmVegetHabit"
            @cancel="onCancel"
          />
        </div>
        <div v-show="state.isShowHometownInDrawer"></div>
        <div v-show="state.isShowResidence"></div>
      </el-drawer>
    </ion-content>
  </ion-page>
</template>

<script lang="ts">
import { Options, Vue } from 'vue-class-component';
import { IonPage, IonContent } from '@ionic/vue';
import Sex from '@/components/Sex.vue';
import { reactive } from 'vue';

enum PersonalDetailsDrawerContent {
  vegetAge,
  vegetHabit,
}

@Options({
  components: {
    IonPage,
    IonContent,
    Sex,
  },
  props: ['myDetails'],
})
export default class PersonalDetails extends Vue {
  myDetails!: boolean;
  PersonalDetailsDrawerContent = PersonalDetailsDrawerContent;

  state = reactive<{
    drawer: boolean;
    direction: string;
    isShowVegetAgeInDrawer: boolean;
    isShowVegetHabitInDrawer: boolean;
    isShowHometownInDrawer: boolean;
    isShowResidence: boolean;
    vegetAgeList: string[];
    vegetHabitList: { values: string[]; defaultIndex: number }[];
  }>({
    drawer: false,
    direction: 'btt',
    isShowVegetAgeInDrawer: false,
    isShowVegetHabitInDrawer: false,
    isShowHometownInDrawer: false,
    isShowResidence: false,
    vegetAgeList: [],
    vegetHabitList: [
      {
        values: ['纯素', '蛋奶蜜素', '蛋奶素', '奶素', '蛋素'],
        defaultIndex: 0,
      },
      {
        values: ['不饮茶', '饮茶'],
        defaultIndex: 0,
      },
    ],
  });

  created() {
    for (let i = 1; i < 12; i++) {
      this.state.vegetAgeList.push(`素食${i}个月`);
    }
    for (let i = 1; i < 31; i++) {
      this.state.vegetAgeList.push(`素食${i}年`);
    }
    this.state.vegetAgeList.push(`素食超30年`);
  }

  onConfirmVegetAgeReq(value: string) {
    console.log(value);
    this.onCancel();
  }

  onConfirmVegetHabit(value: string[]) {
    console.log(value);
    this.onCancel();
  }

  handleClose(done: () => void) {
    done();
  }

  openDrawer(drawerContent: PersonalDetailsDrawerContent) {
    this.hiddenAllDrawerContent();

    switch (drawerContent) {
      case PersonalDetailsDrawerContent.vegetAge:
        this.state.isShowVegetAgeInDrawer = true;
        break;
      case PersonalDetailsDrawerContent.vegetHabit:
        this.state.isShowVegetHabitInDrawer = true;
        break;
    }

    this.state.drawer = true;
  }

  private hiddenAllDrawerContent() {
    this.state.isShowVegetAgeInDrawer = false;
    this.state.isShowVegetHabitInDrawer = false;
  }

  onCancel() {
    this.closeDrawer();
    this.hiddenAllDrawerContent();
  }

  private closeDrawer() {
    this.state.drawer = false;
  }

  back() {
    this.$router.back();
  }
}
</script>

<style lang="scss" scoped>
.personal-details {
  padding: 24px;
  background-color: #ededed;
  height: 100%;
  display: flex;
  flex-direction: column;

  .top {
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
  }

  .content {
    flex: 1;
    overflow-y: auto;
    padding-bottom: 20px;

    .head-card {
      margin-top: 20px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-radius: 36px;
      padding: 29px 30px 44px 25px;
      background-color: white;

      .left {
        display: flex;

        .head {
          width: 120px;
          height: 120px;
          border-radius: 50%;
        }

        .info {
          margin-left: 20px;
          display: flex;
          flex-direction: column;
          justify-content: space-evenly;

          .top {
            display: flex;
            align-items: center;

            .name {
              font-size: 36px;
              color: black;
            }

            .age {
              margin-left: 15px;
              font-size: 22px;
            }
            ::v-deep(.el-tag) {
              height: unset;
              padding: 6px 20px 5px 20px;
            }

            .sex {
              margin-left: 10px;
            }
          }

          .bottom {
            font-size: 26px;
            color: black;
            opacity: 0.68;
          }
        }
      }

      .add-friend {
        font-size: 32px;
        padding: 38px 24px;
        border-radius: 36px;

        .plus {
          font-size: 22px;
          margin-right: 4px;
        }
      }
    }

    .card {
      margin-top: 20px;
      border-radius: 36px;
      padding: 25px;
      background-color: white;

      .title {
        color: #333333;
        font-size: 34px;
      }

      .item-box {
        .item {
          font-size: 26px;
          margin-right: 30px;
        }

        ::v-deep(.el-tag) {
          height: unset;
          padding: 6px 20px 5px 20px;
        }
      }

      .margin-top-30 {
        margin-top: 30px;
      }

      .margin-top-20 {
        margin-top: 20px;
      }

      .contact-item {
        color: #666666;
        font-size: 30px;
      }

      .info {
        color: #999999;
        font-size: 28px;
      }
    }

    .talk-button {
      padding: 40px 0;
      margin-top: 20px;
      width: 100%;
      font-size: 30px;
    }
  }
}
</style>
