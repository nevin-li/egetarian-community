export interface IRestaurant {
  id: number;
  name: string;
  vegetarianType: string; // 素食类型
  place: string;
  perCapita: number; // 人均价格
  age: number; // 经营几年
  cookStyle: string; // 餐厅类型
  specialityList: string[]; // 招牌菜
  restaurantInfo: string;
}

interface RestaurantListState {
  restaurantList: IRestaurant[];
}

const state: RestaurantListState = {
  restaurantList: [
    {
      id: 0,
      name: '若兰慈餐厅',
      vegetarianType: '蛋奶素',
      place: '深圳',
      perCapita: 150,
      age: 8,
      cookStyle: '粤式炒菜',
      specialityList: ['咖喱时蔬', '兰瓜汤', '岩烧黑鸡枞'],
      restaurantInfo:
        '本餐厅为高端艺术素食餐厅，主要经营粤式炒菜，也有一些西餐。欢迎大家前来品尝。',
    },
    {
      id: 1,
      name: '江浪一素',
      vegetarianType: '纯素',
      place: '深圳',
      perCapita: 15,
      age: 3,
      cookStyle: '素食自助',
      specialityList: ['酸辣土豆丝', '清炒大白菜', '糕点'],
      restaurantInfo: '本餐厅提供15元一份的素食自助餐，菜品丰富。',
    },
    {
      id: 2,
      name: '福田林',
      vegetarianType: '纯素',
      place: '深圳',
      perCapita: 50,
      age: 10,
      cookStyle: '中式炒菜',
      specialityList: ['一统江山', '豉汁菜心', '仿荤菜品'],
      restaurantInfo:
        '本餐厅为传统中式素食餐厅，尤其擅长仿荤菜品的制作，欢迎大家前来品尝。',
    },
    {
      id: 3,
      name: '福田林',
      vegetarianType: '纯素',
      place: '深圳',
      perCapita: 50,
      age: 10,
      cookStyle: '中式炒菜',
      specialityList: ['一统江山', '豉汁菜心', '仿荤菜品'],
      restaurantInfo:
        '本餐厅为传统中式素食餐厅，尤其擅长仿荤菜品的制作，欢迎大家前来品尝。',
    },
    {
      id: 4,
      name: '福田林',
      vegetarianType: '纯素',
      place: '深圳',
      perCapita: 50,
      age: 10,
      cookStyle: '中式炒菜',
      specialityList: ['一统江山', '豉汁菜心', '仿荤菜品'],
      restaurantInfo:
        '本餐厅为传统中式素食餐厅，尤其擅长仿荤菜品的制作，欢迎大家前来品尝。',
    },
  ],
};

const getters = {
  restaurantList(state: RestaurantListState) {
    return state.restaurantList;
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
