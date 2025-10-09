<template>
  <q-page :class="$q.dark.isActive ? 'bg-dark text-white' : 'bg-grey-2 text-dark'">
    <!-- 🧑 Profile Header -->
    <div class="q-pa-md text-center q-mb-md">
      <q-avatar size="72px" color="primary" text-color="white" icon="person" />
      <div class="text-h6 text-weight-bold q-mt-sm">माळी कुटुंब</div>
      <div class="text-caption text-grey">आपले स्वागत आहे!</div>
    </div>

    <!-- 🏠 Menu Grid -->
    <div class="row q-col-gutter-md justify-center q-px-md">
      <transition-group name="fade" tag="div" class="row q-col-gutter-md justify-center">
        <q-card v-for="item in menuItems" :key="item.label"
          :class="['col-6 col-sm-4 col-md-3 menu-card text-center', $q.dark.isActive ? 'bg-grey-10 text-white' : 'bg-white text-dark']"
          @click="goTo(item.route)">
          <div class="menu-card-inner q-pa-md flex flex-center column">
            <q-icon :name="item.icon" size="48px" :color="item.color" />
            <div class="text-subtitle1 q-mt-sm text-weight-bold">{{ item.label }}</div>
            <div class="text-caption q-mt-xs text-grey">{{ item.desc }}</div>
          </div>
        </q-card>
      </transition-group>
    </div>

    <!-- 🌙 Stylish Theme Switch -->
    <div class="q-mt-sm q-px-md">
      <q-card flat bordered
        :class="['theme-card flex justify-between items-center q-pa-md', $q.dark.isActive ? 'bg-grey-9 text-white' : 'bg-white text-dark']">
        <div class="flex items-center">
          <q-icon :name="isDarkMode ? 'dark_mode' : 'light_mode'" size="32px" color="primary" />
          <div class="q-ml-md">
            <div class="text-subtitle1 text-weight-bold">
              {{ isDarkMode ? 'Dark Mode' : 'Light Mode' }}
            </div>
            <div class="text-caption text-grey">
              {{ isDarkMode ? 'रात्रीसाठी सोयीस्कर थीम' : 'दिवसासाठी स्वच्छ दृश्य' }}
            </div>
          </div>
        </div>
        <q-toggle v-model="isDarkMode" color="primary" keep-color @update:model-value="toggleTheme" size="lg"
          class="theme-toggle" />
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

const isDarkMode = ref($q.dark.isActive)

const toggleTheme = (val) => {
  $q.dark.set(val)
  localStorage.setItem('theme', val ? 'dark' : 'light')
}

// Restore saved theme on load
if (localStorage.getItem('theme') === 'dark') {
  $q.dark.set(true)
  isDarkMode.value = true
}

const menuItems = ref([
  { label: 'सदस्य', icon: 'groups', color: 'blue', desc: 'समुदायातील सदस्यांची यादी', route: '/community' },
  { label: 'व्यवसाय', icon: 'storefront', color: 'orange', desc: 'स्थानिक व्यवसायांची माहिती', route: '/businesses' },
  { label: 'कार्यक्रम', icon: 'event', color: 'purple', desc: 'समुदायातील कार्यक्रम पहा', route: '/events' },
  { label: 'गॅलरी', icon: 'photo_library', color: 'pink', desc: 'फोटो व आठवणी पहा', route: '/gallery' },
  { label: 'बातम्या', icon: 'newspaper', color: 'teal', desc: 'नवीन घडामोडी जाणून घ्या', route: '/news' },
  { label: 'संपर्क', icon: 'support_agent', color: 'red', desc: 'प्रश्न? आम्हाला संपर्क करा', route: '/contact' }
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
