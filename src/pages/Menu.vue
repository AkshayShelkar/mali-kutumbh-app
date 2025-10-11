<template>
  <q-page :class="$q.dark.isActive ? 'bg-dark text-white' : 'bg-grey-2 text-dark'">

    <!-- 🧑 Profile Header -->
    <div class="q-pa-md text-center q-mb-md">
      <q-avatar size="72px" color="primary" text-color="white" icon="menu_book" rounded />
      <div class="text-h6 text-weight-bold q-mt-sm">Main Menu</div>
    </div>

    <!-- 🏠 Menu Grid -->
    <div class="row q-col-gutter-md justify-center">
      <transition-group name="fade" tag="div" class="row q-col-gutter-md justify-center">
        <q-card
          v-for="item in menuItems"
          :key="item.label"
          :class="[
            'col-6 col-sm-4 col-md-3 menu-card text-center',
            $q.dark.isActive ? 'bg-grey-10 text-white' : 'bg-white text-dark'
          ]"
          @click="goTo(item.route)"
        >
          <div class="menu-card-inner q-pa-md flex flex-center column">
            <q-icon :name="item.icon" size="48px" :color="item.color" />
            <div class="text-subtitle1 q-mt-sm text-weight-bold">{{ item.label }}</div>
            <div class="text-caption q-mt-xs text-grey">{{ item.desc }}</div>
          </div>
        </q-card>
      </transition-group>
    </div>

    <!-- 🌙 Theme Section -->
    <div class="q-mt-sm q-px-sm">
      <q-card
        flat
        bordered
        :class="[
          'theme-card flex justify-between items-center q-pa-md',
          $q.dark.isActive ? 'bg-grey-9 text-white' : 'bg-white text-dark'
        ]"
      >
        <div class="flex items-center">
          <q-icon :name="isDarkMode ? 'dark_mode' : 'light_mode'" size="32px" color="primary" />
          <div class="q-ml-md">
            <div class="text-subtitle1 text-weight-bold">
              {{ isDarkMode ? 'Dark Mode' : 'Light Mode' }}
            </div>
            <div class="text-caption text-grey">
              {{ isDarkMode ? 'Comfortable for night' : 'Clear view for day' }}
            </div>
          </div>
        </div>
        <q-toggle
          v-model="isDarkMode"
          color="primary"
          keep-color
          @update:model-value="toggleTheme"
          size="lg"
        />
      </q-card>
    </div>

    <!-- 🔻 Footer -->
    <div class="text-center q-mt-sm text-grey-7 text-caption">
      © 2025 Mali Kutumbh | Created with ❤️ by Akshay Shelkar
    </div>

  </q-page>
</template>

<script setup>
import { ref } from 'vue'
import { useQuasar } from 'quasar'
import { useRouter } from 'vue-router'

const $q = useQuasar()
const router = useRouter()

// Dark mode handling
const isDarkMode = ref($q.dark.isActive)
const toggleTheme = (val) => {
  $q.dark.set(val)
  localStorage.setItem('theme', val ? 'dark' : 'light')
}
if (localStorage.getItem('theme') === 'dark') {
  $q.dark.set(true)
  isDarkMode.value = true
}

// Menu items
const menuItems = ref([
  { label: 'Panch Mandal', icon: 'groups_3', color: 'blue', desc: 'View all community members', route: '/community' },
  { label: 'Business', icon: 'storefront', color: 'orange', desc: 'Explore local businesses', route: '/businesses' },
  { label: 'Hall Bookings', icon: 'event', color: 'purple', desc: 'Upcoming community events', route: '/events' },
  { label: 'History', icon: 'history_edu', color: 'pink', desc: 'Know about Mali Samaj', route: '/history' },
  { label: 'About', icon: 'info', color: 'teal', desc: 'About this app', route: '/about' },
  { label: 'Contact', icon: 'support_agent', color: 'red', desc: 'Get in touch with us', route: '/contact' }
])

const goTo = (route) => router.push(route)
</script>

<style lang="sass" scoped>
.menu-card
  border-radius: 18px
  transition: all 0.3s ease
  cursor: pointer
  box-shadow: 0 3px 8px rgba(0,0,0,0.1)
  height: 170px
  display: flex
  align-items: center
  justify-content: center
  &:hover
    transform: translateY(-5px)
    box-shadow: 0 6px 16px rgba(0,0,0,0.15)

.theme-card
  border-radius: 16px
  box-shadow: 0 3px 10px rgba(0,0,0,0.1)
  transition: background 0.3s ease, color 0.3s ease

.fade-enter-active, .fade-leave-active
  transition: opacity 0.4s
.fade-enter-from, .fade-leave-to
  opacity: 0
</style>
