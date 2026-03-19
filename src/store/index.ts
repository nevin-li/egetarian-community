import { createStore } from 'vuex';
import Friends from './modules/Friends';
import Job from './modules/Job';
import Restaurant from './modules/Restaurant';
import PeopleNearby from './modules/PeopleNearby';

export default createStore({
  modules: {
    Friends,
    Job,
    Restaurant,
    PeopleNearby,
  },
});
