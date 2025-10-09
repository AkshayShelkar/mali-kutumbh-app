<template>
  <q-page :class="$q.dark.isActive ? 'bg-dark text-white' : 'bg-grey-2 text-dark'">

    <!-- 🧑 Profile Header -->
    <div class="q-pa-md text-center q-mb-md">
      <q-avatar size="72px" color="primary" text-color="white" icon="person" />
      <div class="text-h6 text-weight-bold q-mt-sm">माळी कुटुंब</div>
      <div class="text-caption text-grey">आपले स्वागत आहे!</div>
    </div>

    <!-- 🏠 Menu Grid -->
    <div class="row q-col-gutter-md justify-center">
      <transition-group name="fade" tag="div" class="row q-col-gutter-md justify-center">
        <q-card v-for="item in menuItems" :key="item.label"
          :class="['col-6 col-sm-4 col-md-3 menu-card text-center', $q.dark.isActive ? 'bg-grey-10 text-white' : 'bg-white text-dark']"
          @click="goTo(item.route)">
          <div class="menu-card-inner q-pa-md flex flex-center column">
            <q-icon :name="item.icon" size="48px" :color="item.color" />
            <div class="text-subtitle1 q-mt-sm text-weight-bold">{{ isHindi ? item.label_hi : item.label }}</div>
            <div class="text-caption q-mt-xs text-grey">{{ isHindi ? item.desc_hi : item.desc }}</div>
          </div>
        </q-card>
      </transition-group>
    </div>

    <!-- 🌙 & 🌐 Stylish Theme & Language Switch -->
    <div class="q-mt-sm q-px-md">
      <q-card flat bordered
        :class="['theme-card flex flex-column q-pa-md', $q.dark.isActive ? 'bg-grey-9 text-white' : 'bg-white text-dark']">

        <!-- Dark Mode -->
        <div class="flex items-center justify-between q-mb-md">
          <div class="flex items-center">
            <q-icon :name="isDarkMode ? 'dark_mode' : 'light_mode'" size="32px" color="primary" />
            <div class="q-ml-md">
              <div class="text-subtitle1 text-weight-bold">{{ isDarkMode ? (isHindi ? 'डार्क मोड' : 'Dark Mode') : (isHindi ? 'लाइट मोड' : 'Light Mode') }}</div>
              <div class="text-caption text-grey">{{ isDarkMode ? (isHindi ? 'रात्रीसाठी सोयीस्कर थीम' : 'Suitable for night') : (isHindi ? 'दिवसासाठी स्वच्छ दृश्य' : 'Clear view for day') }}</div>
            </div>
          </div>
          <q-toggle v-model="isDarkMode" color="primary" keep-color @update:model-value="toggleTheme" size="lg" />
        </div>

        <!-- Language -->
        <div class="flex items-center justify-between">
          <div class="flex items-center">
            <q-icon name="translate" size="32px" color="primary" />
            <div class="q-ml-md">
              <div class="text-subtitle1 text-weight-bold">{{ isHindi ? 'मराठी' : 'English' }}</div>
              <div class="text-caption text-grey">{{ isHindi ? 'मराठी मध्ये बदला' : 'Switch to English' }}</div>
            </div>
          </div>
          <q-toggle v-model="isHindi" color="primary" keep-color @update:model-value="toggleLanguage" size="lg" />
        </div>
      </q-card>
    </div>

    <!-- 🔻 Footer -->
    <div class="text-center q-mt-xl text-grey-7 text-caption">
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

// Dark mode
const isDarkMode = ref($q.dark.isActive)
const toggleTheme = (val) => {
  $q.dark.set(val)
  localStorage.setItem('theme', val ? 'dark' : 'light')
}
if (localStorage.getItem('theme') === 'dark') {
  $q.dark.set(true)
  isDarkMode.value = true
}

// Language toggle
const isHindi = ref(localStorage.getItem('lang') === 'hi' ? true : false)
const toggleLanguage = (val) => {
  isHindi.value = val
  localStorage.setItem('lang', val ? 'hi' : 'en')
}

// Menu Items with English & Hindi labels
const menuItems = ref([
  { label: 'Members', label_hi: 'सदस्य', icon: 'groups', color: 'blue', desc: 'View all community members', desc_hi: 'समुदायातील सदस्यांची यादी', route: '/community' },
  { label: 'Business', label_hi: 'व्यवसाय', icon: 'storefront', color: 'orange', desc: 'Local businesses info', desc_hi: 'स्थानिक व्यवसायांची माहिती', route: '/businesses' },
  { label: 'Events', label_hi: 'कार्यक्रम', icon: 'event', color: 'purple', desc: 'Check community events', desc_hi: 'समुदायातील कार्यक्रम पहा', route: '/events' },
  { label: 'History', label_hi: 'इतिहास', icon: 'history_edu', color: 'pink', desc: 'About Mali Samaj', desc_hi: 'माळी समाजाबद्दल माहिती', route: '/history' },
  { label: 'About', label_hi: 'हमारे बारे में', icon: 'info', color: 'teal', desc: 'About this app', desc_hi: 'या अ‍ॅपबद्दल माहिती', route: '/about' },
  { label: 'Contact', label_hi: 'संपर्क', icon: 'support_agent', color: 'red', desc: 'Reach us for queries', desc_hi: 'प्रश्न? आम्हाला संपर्क करा', route: '/contact' }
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

.theme-toggle
  transform: scale(1.2)

.fade-enter-active, .fade-leave-active
  transition: opacity 0.4s
.fade-enter-from, .fade-leave-to
  opacity: 0
</style>
