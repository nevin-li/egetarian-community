export interface IJob {
  id: number;
  name: string;
  num: number;
  place: string;
  maxSalary: number;
  minSalary: number;
  needYears: number;
  restaurantName: string;
  welfare: string[];
  jobInfo: string;
}

interface JobListState {
  jobList: IJob[];
}

const state: JobListState = {
  jobList: [
    {
      id: 0,
      name: '行政总厨',
      num: 1,
      place: '成都',
      maxSalary: 20,
      minSalary: 10,
      needYears: 3,
      restaurantName: '美味素食餐厅',
      welfare: ['专车接送', '包吃包住', '社保'],
      jobInfo: '本餐厅为高级素食餐厅，需要一位顶级的行政总厨。',
    },
    {
      id: 1,
      name: '前台',
      num: 2,
      place: '成都',
      maxSalary: 10,
      minSalary: 5,
      needYears: 1,
      restaurantName: '美味素食餐厅',
      welfare: ['专车接送', '包吃包住', '社保'],
      jobInfo:
        '本餐厅需要一位前台，要求形象气质好，服务意识强，性格温和。最好有一定的工作经验。',
    },
  ],
};

const getters = {
  jobList(state: JobListState) {
    return state.jobList;
  },
};

const actions = {};

const mutations = {};

export default {
  namespaced: true,
  state,
  getters,
  actions,
  mutations,
};
