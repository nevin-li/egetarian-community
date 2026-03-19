import { createRouter, createWebHistory } from '@ionic/vue-router';
import { RouteRecordRaw } from 'vue-router';
import TabsPage from '../views/TabsPage.vue';

const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    redirect: '/tabs/home',
  },
  {
    path: '/tabs/',
    component: TabsPage,
    children: [
      {
        path: '',
        redirect: '/tabs/home',
      },
      {
        path: 'home',
        component: () => import('@/views/Home.vue'),
      },
      {
        path: 'msg',
        component: () => import('@/views/Msg.vue'),
      },
      {
        path: 'find',
        component: () => import('@/views/Find.vue'),
      },
      {
        path: 'my',
        component: () => import('@/views/My.vue'),
      },
    ],
  },
  {
    path: '/personal-details',
    component: () => import('@/views/PersonalDetails.vue'),
  },
  {
    path: '/my-details',
    component: () => import('@/views/PersonalDetails.vue'),
    props: { myDetails: true },
  },
  {
    path: '/filter',
    component: () => import('@/views/Filter.vue'),
  },
  {
    path: '/search',
    component: () => import('@/views/Search.vue'),
  },
  {
    path: '/people-nearby',
    component: () => import('@/views/PeopleNearby.vue'),
  },
  {
    path: '/friend-circle',
    component: () => import('@/views/FriendCircle.vue'),
  },
  {
    path: '/add-friend',
    component: () => import('@/views/AddFriend.vue'),
  },
  {
    path: '/publish',
    component: () => import('@/views/Publish.vue'),
  },
  {
    path: '/publish-job',
    component: () => import('@/views/PublishJob.vue'),
  },
  {
    path: '/setting',
    component: () => import('@/views/Setting.vue'),
  },
  {
    path: '/chat-room',
    component: () => import('@/views/ChatRoom.vue'),
  },
  {
    path: '/my-qr-code',
    component: () => import('@/views/MyQrCode.vue'),
  },
  {
    path: '/collection',
    component: () => import('@/views/Collection.vue'),
  },
  {
    path: '/charitable',
    component: () => import('@/views/Charitable.vue'),
  },
  {
    path: '/invitation',
    component: () => import('@/views/Invitation.vue'),
  },
  {
    path: '/shake',
    component: () => import('@/views/Shake.vue'),
  },
  {
    path: '/explore',
    component: () => import('@/views/Explore.vue'),
  },
];

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes,
});

export default router;
