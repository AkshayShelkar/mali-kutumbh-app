const routes = [
  {
    path: '/',
    component: () => import('layouts/MainLayout.vue'),
    children: [
      { path: '', component: () => import('pages/Home.vue') },
      {path: '/namelist', component: () => import('pages/Namecard.vue')},
      {path: '/help', component: () => import('pages/Help.vue')},
      {path: '/bisness', component: () => import('pages/Bisness.vue')},
      {path: '/addtocommunity', component: () => import('pages/AddToCommunity.vue')},
      {path: '/menu', component: () => import('pages/Menu.vue')},
    ]
  },

  // Always leave this as last one,
  // but you can also remove it

  {
    path: '/:catchAll(.*)*',
    component: () => import('pages/ErrorNotFound.vue')
  }
]

export default routes
