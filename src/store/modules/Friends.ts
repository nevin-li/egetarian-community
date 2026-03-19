export interface IFriend {
  id: number;
  nickName: string;
  sex: 0 | 1;
  age: number;
  vAge: number;
  job: string;
  placeOfResidence: string;
  say: string;
  personality: string[];
  personalInfo: string;
}

interface FriendListState {
  friendList: IFriend[];
}

const state: FriendListState = {
  friendList: [
    {
      id: 1,
      nickName: '阿峰',
      sex: 0,
      age: 27,
      vAge: 1,
      job: '程序员',
      placeOfResidence: '成都',
      say: '希望在这里遇见素食好友',
      personality: ['温和', '友善', '聪明'],
      personalInfo: '素食让身心更轻松',
    },
    {
      id: 2,
      nickName: '素食帅哥',
      sex: 0,
      age: 30,
      vAge: 10,
      job: '厨师',
      placeOfResidence: '深圳',
      say: '希望在这里遇见素食好友',
      personality: ['温和', '友善', '聪明'],
      personalInfo:
        '本人吃素有10年了，一直从事素食厨房工作，为人正直善良，性格开朗活泼，希望在这里……',
    },
    {
      id: 3,
      nickName: '白芷',
      sex: 1,
      age: 26,
      vAge: 10,
      job: '财务',
      placeOfResidence: '深圳',
      say: '希望在这儿找到知己',
      personality: ['温和', '自强', '聪明'],
      personalInfo: '本人一直坚持素食，保护地球，低碳生活。',
    },
    {
      id: 4,
      nickName: '阿峰',
      sex: 0,
      age: 27,
      vAge: 1,
      job: '程序员',
      placeOfResidence: '成都',
      say: '希望在这里遇见素食好友',
      personality: ['温和', '友善', '聪明'],
      personalInfo: '素食让身心更轻松',
    },
    {
      id: 5,
      nickName: '素食帅哥',
      sex: 0,
      age: 30,
      vAge: 10,
      job: '厨师',
      placeOfResidence: '深圳',
      say: '希望在这里遇见素食好友',
      personality: ['温和', '友善', '聪明'],
      personalInfo:
        '本人吃素有10年了，一直从事素食厨房工作，为人正直善良，性格开朗活泼，希望在这里……',
    },
    {
      id: 6,
      nickName: '白芷',
      sex: 1,
      age: 26,
      vAge: 10,
      job: '财务',
      placeOfResidence: '深圳',
      say: '希望在这儿找到知己',
      personality: ['温和', '自强', '聪明'],
      personalInfo: '本人一直坚持素食，保护地球，低碳生活。',
    },
    {
      id: 7,
      nickName: '阿峰',
      sex: 0,
      age: 27,
      vAge: 1,
      job: '程序员',
      placeOfResidence: '成都',
      say: '希望在这里遇见素食好友',
      personality: ['温和', '友善', '聪明'],
      personalInfo: '素食让身心更轻松',
    },
    {
      id: 8,
      nickName: '素食帅哥',
      sex: 0,
      age: 30,
      vAge: 10,
      job: '厨师',
      placeOfResidence: '深圳',
      say: '希望在这里遇见素食好友',
      personality: ['温和', '友善', '聪明'],
      personalInfo:
        '本人吃素有10年了，一直从事素食厨房工作，为人正直善良，性格开朗活泼，希望在这里……',
    },
    {
      id: 9,
      nickName: '白芷',
      sex: 1,
      age: 26,
      vAge: 10,
      job: '财务',
      placeOfResidence: '深圳',
      say: '希望在这儿找到知己',
      personality: ['温和', '自强', '聪明'],
      personalInfo: '本人一直坚持素食，保护地球，低碳生活。',
    },
    {
      id: 10,
      nickName: '阿峰',
      sex: 0,
      age: 27,
      vAge: 1,
      job: '程序员',
      placeOfResidence: '成都',
      say: '希望在这里遇见素食好友',
      personality: ['温和', '友善', '聪明'],
      personalInfo: '素食让身心更轻松',
    },
    {
      id: 11,
      nickName: '素食帅哥',
      sex: 0,
      age: 30,
      vAge: 10,
      job: '厨师',
      placeOfResidence: '深圳',
      say: '希望在这里遇见素食好友',
      personality: ['温和', '友善', '聪明'],
      personalInfo:
        '本人吃素有10年了，一直从事素食厨房工作，为人正直善良，性格开朗活泼，希望在这里……',
    },
    {
      id: 12,
      nickName: '白芷',
      sex: 1,
      age: 26,
      vAge: 10,
      job: '财务',
      placeOfResidence: '深圳',
      say: '希望在这儿找到知己',
      personality: ['温和', '自强', '聪明'],
      personalInfo: '本人一直坚持素食，保护地球，低碳生活。',
    },
  ],
};

const getters = {
  friendList(state: FriendListState) {
    return state.friendList;
  },
};

const actions = {
  // getMvListRequest(
  //   context: any,
  //   payload: { limit: number; loadMoreCount: number }
  // ) {
  //   return getMvListRequest(
  //     payload.limit,
  //     payload.limit * payload.loadMoreCount
  //   ).then((result) => {
  //     context.commit('getMvListRequest', result.data);
  //   });
  // },
};

const mutations = {
  // getMvListRequest(state: HomeMvState, payload: any) {
  //   state.mvList.push(...payload);
  // },
};

export default {
  namespaced: true,
  state,
  getters,
  actions,
  mutations,
};
