<template>
  <ion-page>
    <ion-content :fullscreen="true">
      <div class="publish-job">
        <div class="top">
          <div>
            <font-awesome-icon
              @click="back()"
              class="left-icon"
              icon="fa-solid fa-chevron-left"
            />
            <span class="title">发布岗位</span>
          </div>
          <point-menu
            class="menu"
            :num="3"
            :backgroundColor="'#f7f7f7'"
            :color="'#333333'"
          ></point-menu>
        </div>

        <div class="content">
          <div class="card">
            <span class="title">职位名称</span>
            <div class="input-box">
              <input type="text" placeholder="请输入职位名称" />
            </div>
          </div>

          <div class="card">
            <span class="title">经验要求</span>
            <div class="input-box" @click="openDrawer(DrawerContent.expReq)">
              <span :class="[state.expReq ? 'value' : '']">{{
                state.expReq || '请选择'
              }}</span>
            </div>
            <span class="title">学历要求</span>
            <div class="input-box" @click="openDrawer(DrawerContent.education)">
              <span :class="[state.education ? 'value' : '']">{{
                state.education || '请选择'
              }}</span>
            </div>
            <span class="title">薪资待遇</span>
            <div class="input-box" @click="openDrawer(DrawerContent.salary)">
              <span :class="[state.salary ? 'value' : '']">{{
                state.salary || '请选择'
              }}</span>
            </div>
          </div>

          <div class="card">
            <span class="title">职位描述</span>
            <div class="input-box">
              <textarea rows="10" placeholder="请输入"></textarea>
            </div>
            <span class="title">工作地点</span>
            <div class="input-box" @click="openDrawer(DrawerContent.jobPlace)">
              <span :class="[state.jobPlace ? 'value' : '']">{{
                state.jobPlace || '请选择'
              }}</span>
            </div>
          </div>
        </div>
      </div>
      <el-drawer
        v-model="state.drawer"
        :direction="state.direction"
        :with-header="false"
        size="40%"
        :before-close="handleClose"
      >
        <div v-show="state.isShowExpReqInDrawer">
          <van-picker
            title="选择经验"
            :columns="state.expReqList"
            @confirm="onConfirmExpReq"
            @cancel="onCancel"
          />
        </div>
        <div v-show="state.isShowEducationInDrawer">
          <van-picker
            title="选择学历"
            :columns="state.educationList"
            @confirm="onConfirmEducation"
            @cancel="onCancel"
          />
        </div>
        <div v-show="state.isShowSalaryInDrawer">
          <van-picker
            title="薪资待遇"
            :columns="state.salaryList"
            @confirm="onConfirmSalary"
            @cancel="onCancel"
          ></van-picker>
        </div>
        <div v-show="state.isShowJobPlaceInDrawer">
          <van-area
            title="工作地点"
            :area-list="areaList"
            @confirm="onConfirmJobPlace"
            @cancel="onCancel"
          />
        </div>
      </el-drawer>
    </ion-content>
  </ion-page>
</template>

<script lang="ts">
import PointMenu from '@/components/PointMenu.vue';
import { IonContent, IonPage } from '@ionic/vue';
import { reactive } from 'vue';
import { Options, Vue } from 'vue-class-component';
import { areaList } from '@vant/area-data';

enum DrawerContent {
  expReq,
  education,
  salary,
  jobPlace,
}

type EducationOptions =
  | '研究生'
  | '本科'
  | '大专'
  | '高中'
  | '初中'
  | '小学'
  | undefined;

@Options({
  components: {
    IonPage,
    IonContent,
    PointMenu,
  },
})
export default class PublishJob extends Vue {
  DrawerContent = DrawerContent;
  areaList = areaList;

  state = reactive<{
    drawer: boolean;
    direction: string;
    isShowExpReqInDrawer: boolean;
    isShowEducationInDrawer: boolean;
    isShowSalaryInDrawer: boolean;
    isShowJobPlaceInDrawer: boolean;
    educationList: string[];
    education: EducationOptions;
    expReqList: { values: number[]; defaultIndex: number }[];
    expReq: string;
    salaryList: { values: number[]; defaultIndex: number }[];
    salary: string;
    jobPlace: string;
  }>({
    drawer: false,
    direction: 'btt',
    isShowExpReqInDrawer: false,
    isShowEducationInDrawer: false,
    isShowSalaryInDrawer: false,
    isShowJobPlaceInDrawer: false,
    educationList: ['研究生', '本科', '大专', '高中', '初中', '小学'],
    education: undefined,
    expReqList: [
      {
        values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        defaultIndex: 0,
      },
      {
        values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        defaultIndex: 2,
      },
    ],
    expReq: '',
    salaryList: [
      {
        values: [
          3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
        ],
        defaultIndex: 0,
      },
      {
        values: [
          3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21,
          22, 23, 24, 25, 26, 27, 28, 29, 30,
        ],
        defaultIndex: 2,
      },
    ],
    salary: '',
    jobPlace: '',
  });

  handleClose(done: () => void) {
    done();
  }

  openDrawer(drawerContent: DrawerContent) {
    this.hiddenAllDrawerContent();

    switch (drawerContent) {
      case DrawerContent.expReq:
        this.state.isShowExpReqInDrawer = true;
        break;
      case DrawerContent.education:
        this.state.isShowEducationInDrawer = true;
        break;
      case DrawerContent.salary:
        this.state.isShowSalaryInDrawer = true;
        break;
      case DrawerContent.jobPlace:
        this.state.isShowJobPlaceInDrawer = true;
        break;
    }

    this.state.drawer = true;
  }

  private closeDrawer() {
    this.state.drawer = false;
  }

  private hiddenAllDrawerContent() {
    this.state.isShowExpReqInDrawer = false;
    this.state.isShowEducationInDrawer = false;
    this.state.isShowSalaryInDrawer = false;
    this.state.isShowJobPlaceInDrawer = false;
  }

  onConfirmSalary(value: number[]) {
    const max = Math.max(value[0], value[1]);
    const min = Math.min(value[0], value[1]);
    if (max === min) {
      this.state.salary = `${max}k`;
    } else {
      this.state.salary = `${min}k至${max}k`;
    }
    this.closeDrawer();
    this.hiddenAllDrawerContent();
  }

  onConfirmExpReq(value: number[]) {
    const max = Math.max(value[0], value[1]);
    const min = Math.min(value[0], value[1]);
    if (max === min) {
      this.state.expReq = `${max}年以上`;
    } else {
      this.state.expReq = `${min}年至${max}年`;
    }
    this.closeDrawer();
    this.hiddenAllDrawerContent();
  }

  onConfirmEducation(value: EducationOptions) {
    this.state.education = value;
    this.closeDrawer();
    this.hiddenAllDrawerContent();
  }

  onConfirmJobPlace(value: { name: string }[]) {
    this.state.jobPlace = value.map((item) => item.name).join('-');
    this.closeDrawer();
    this.hiddenAllDrawerContent();
  }

  onCancel() {
    this.closeDrawer();
    this.hiddenAllDrawerContent();
  }

  back() {
    this.$router.back();
  }
}
</script>

<style lang="scss" scoped>
.publish-job {
  padding-top: 44px;
  background-color: #f7f7f7;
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

  .content {
    flex: 1;
    padding: 0 24px;
    padding-bottom: 24px;
    overflow: auto;

    .card {
      margin-top: 20px;
      padding: 30px 20px;
      background-color: white;
      border-radius: 16px;

      .title {
        font-size: 32px;
        color: #333333;
        font-weight: 500;
        display: block;
      }
      .title:nth-child(n + 2) {
        margin-top: 30px;
      }

      .input-box {
        margin-top: 16px;
        padding: 26px 20px;
        border: 1px solid #eeeeee;
        border-radius: 10px;

        span,
        input {
          color: #333333;
          font-size: 28px;
          font-weight: 400;
          border: unset;
        }
        span {
          color: #bbbbbb;
        }
        input:focus {
          outline: none;
        }
        input::placeholder {
          color: #bbbbbb;
        }

        textarea {
          width: 100%;
          color: #333333;
          font-size: 28px;
          font-weight: 400;
          border: unset;
          resize: none;
          outline: none;
        }
        textarea::placeholder {
          color: #bbbbbb;
        }

        .value {
          color: #333333;
        }
      }
    }
  }
}
</style>
