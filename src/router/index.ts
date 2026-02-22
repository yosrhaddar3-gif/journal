import { createRouter, createWebHistory } from 'vue-router'
import MainLayout from '../layouts/MainLayout.vue'
import JournalHome from '../pages/JournalHome.vue'
import JournalWizard from '../pages/JournalWizard.vue'
import JournalHistory from '../pages/JournalHistory.vue'
import JournalEdit from '../pages/JournalEdit.vue'
import Placeholder from '../pages/Placeholder.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      component: MainLayout,
      children: [
        {
          path: '',
          name: 'dashboard',
          component: Placeholder,
          props: { title: 'Dashboard' }
        },
        {
          path: 'journal',
          name: 'journal-home',
          component: JournalHome
        },
        {
          path: 'journal/new',
          name: 'journal-wizard',
          component: JournalWizard
        },
        {
          path: 'journal/history',
          name: 'journal-history',
          component: JournalHistory
        },
        {
          path: 'journal/edit/:id',
          name: 'journal-edit',
          component: JournalEdit
        },
        {
          path: 'health',
          name: 'health',
          component: Placeholder,
          props: { title: 'Données de santé' }
        },
        {
          path: 'ai',
          name: 'ai',
          component: Placeholder,
          props: { title: 'Recommandations IA' }
        },
        {
          path: 'doctor',
          name: 'doctor',
          component: Placeholder,
          props: { title: 'Vue médecin' }
        }
      ]
    }
  ]
})

export default router

