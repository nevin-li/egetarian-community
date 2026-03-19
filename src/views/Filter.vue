<template>
  <ion-page>
    <ion-content :fullscreen="true">
      <div class="filter">
        <div class="top">
          <font-awesome-icon
            @click="back()"
            class="left-icon"
            icon="fa-solid fa-chevron-left"
          />
          <span class="title">筛选</span>
        </div>

        <div class="content">
          <div class="filter-item">
            <div class="item">
              <div class="title">性别</div>
              <div class="optional-box">
                <el-tag class="ml-2 optional-item" type="success">男</el-tag>
                <el-tag class="ml-2 optional-item" type="success">女</el-tag>
              </div>
            </div>
          </div>

          <div class="filter-item">
            <div class="item">
              <div class="title">年龄</div>
              <div class="optional-box">
                <el-tag class="ml-2 optional-item" type="success"
                  >18岁以下</el-tag
                >
                <el-tag class="ml-2 optional-item" type="success">18-25</el-tag>
                <el-tag class="ml-2 optional-item" type="success">26-30</el-tag>
                <el-tag class="ml-2 optional-item" type="success">31-35</el-tag>
                <el-tag class="ml-2 optional-item" type="success">36-40</el-tag>
                <el-tag class="ml-2 optional-item" type="success"
                  >40以上</el-tag
                >
              </div>
            </div>
          </div>

          <div class="filter-item">
            <div class="item">
              <div class="title">吃素时长</div>
              <div class="optional-box">
                <el-tag class="ml-2 optional-item" type="success"
                  >一年以下</el-tag
                >
                <el-tag class="ml-2 optional-item" type="success"
                  >一年至三年</el-tag
                >
                <el-tag class="ml-2 optional-item" type="success"
                  >三年至五年</el-tag
                >
                <el-tag class="ml-2 optional-item" type="success"
                  >五年至十年</el-tag
                >
                <el-tag class="ml-2 optional-item" type="success"
                  >十年以上</el-tag
                >
                <el-tag class="ml-2 optional-item" type="success"
                  >胎里素</el-tag
                >
              </div>
            </div>
          </div>

          <div class="filter-item">
            <div class="item">
              <div class="title">常驻地</div>
              <div class="optional-box">
                <el-tag class="ml-2 optional-item" type="success">北京</el-tag>
                <el-tag class="ml-2 optional-item" type="success">上海</el-tag>
                <el-tag class="ml-2 optional-item" type="success">广东</el-tag>
                <el-tag class="ml-2 optional-item" type="success">成都</el-tag>
                <el-tag class="ml-2 optional-item" type="success">台北</el-tag>
                <el-tag class="ml-2 optional-item" type="success">香港</el-tag>
              </div>
            </div>
          </div>

          <div class="filter-item">
            <div class="item">
              <div class="title">职业</div>
              <div class="optional-box">
                <el-tag class="ml-2 optional-item" type="success">厨师</el-tag>
                <el-tag class="ml-2 optional-item" type="success">教师</el-tag>
                <el-tag class="ml-2 optional-item" type="success"
                  >工程师</el-tag
                >
              </div>
            </div>
          </div>

          <div class="filter-item">
            <div class="item">
              <div class="title">爱好</div>
              <div class="optional-box">
                <el-tag class="ml-2 optional-item" type="success">唱歌</el-tag>
                <el-tag class="ml-2 optional-item" type="success">跳舞</el-tag>
                <el-tag class="ml-2 optional-item" type="success">rap</el-tag>
              </div>
            </div>
          </div>

          <div class="model-box">
            <span class="tilte">模版</span>
            <el-tag class="ml-2 model-item" round type="success">模版1</el-tag>
            <el-tag class="ml-2 model-item" round type="success">模版2</el-tag>
            <el-tag class="ml-2 model-item" round type="success">模版3</el-tag>
          </div>

          <div class="bottom-box">
            <el-button class="bottom-item">清除</el-button>
            <el-button class="bottom-item">保存为模版</el-button>
            <el-button class="bottom-item" type="success">确认选择</el-button>
          </div>
        </div>
      </div>
    </ion-content>
  </ion-page>
</template>

<script lang="ts">
import { Options, Vue } from 'vue-class-component';
import { IonPage, IonContent } from '@ionic/vue';

@Options({
  components: {
    IonPage,
    IonContent,
  },
})
export default class Filter extends Vue {
  back() {
    this.$router.back();
  }
}
</script>

<style lang="scss" scoped>
.filter {
  padding: 24px;
  background-color: white;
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
    overflow: auto;
    padding: 20px 0;

    .filter-item {
      margin-bottom: 43px;

      .item {
        .title {
          font-size: 36px;
          font-weight: 500;
          color: #333333;
        }

        .optional-box {
          margin-top: 25px;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          grid-gap: 30px;

          .optional-item {
            font-size: 30px;
            font-weight: 400;
          }

          ::v-deep(.el-tag) {
            height: unset;
            padding: 15px 0;
          }
        }
      }
    }

    .model-box {
      margin-top: 60px;

      .tilte {
        font-size: 32px;
        font-weight: 400;
        color: #333333;
      }

      .model-item {
        font-size: 26px;
        margin-left: 30px;
      }
      ::v-deep(.el-tag) {
        height: unset;
        padding: 9px 18px;
      }
    }

    .bottom-box {
      margin-top: 36px;
      display: flex;
      justify-content: space-between;
      .bottom-item {
        font-size: 32px;
        padding: 36px 0;
        flex: 1;
      }
    }
  }
}
</style>
