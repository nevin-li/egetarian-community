export interface IPeopleNearby {
  id: number;
  name: string;
  sex: 0 | 1;
  talk: string;
  distance: number;
}

interface PeopleNearbyListState {
  peopleNearbyList: IPeopleNearby[];
}

const state: PeopleNearbyListState = {
  peopleNearbyList: [
    {
      id: 0,
      name: '蜡笔小新',
      sex: 0,
      talk: '业精于勤，荒于嬉，行成于思，毁于随。',
      distance: 400,
    },
    {
      id: 1,
      name: '米兰桥',
      sex: 1,
      talk: '宝剑锋从磨砺出，梅花香自苦寒来。',
      distance: 680,
    },
    {
      id: 2,
      name: '杜甫',
      sex: 0,
      talk: '别裁伪体亲风雅，转益多师是汝师。',
      distance: 3990,
    },
  ],
};

const getters = {
  peopleNearbyList(state: PeopleNearbyListState) {
    return state.peopleNearbyList;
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
