<template>
  <q-layout view="lHh lpr lFf">
    <!-- Header -->
    <q-header elevated class="bg-primary text-white">
      <q-toolbar>

        <!-- Normal Header -->
        <template v-if="!showSearchInput">
          <q-toolbar-title class="text-h6 text-weight-bold flex items-center">
            <q-icon name="storefront" class="q-mr-sm" :color="$q.dark.isActive ? 'white' : 'white'" size="24px" />
            Businesses
          </q-toolbar-title>

          <q-btn round dense flat icon="search" @click="showSearchInput = true" aria-label="Open Search"
            :color="$q.dark.isActive ? 'white' : 'white'" />
        </template>

        <!-- Search Header -->
        <template v-else>
          <q-btn flat round dense icon="arrow_back" color="white" @click="hideSearch" aria-label="Back" />

          <q-input v-model="search" outlined dense debounce="300" bg-color="white" color="black"
            class="q-ml-sm full-width rounded-borders text-black" input-class="text-black"
            placeholder="Search for a business, owner, or category..." clearable autofocus>
            <template v-slot:prepend>
              <q-icon name="search" color="grey-7" />
            </template>
          </q-input>
        </template>
      </q-toolbar>
    </q-header>

    <q-page-container>
      <q-page class="q-pa-md" :class="$q.dark.isActive ? 'bg-grey-9' : 'bg-grey-1'">

        <div v-if="filteredBusinesses.length === 0" class="text-center q-pt-xl">
          <q-icon name="sentiment_dissatisfied" size="lg" color="grey-6" />
          <div :class="$q.dark.isActive ? 'text-grey-4' : 'text-grey-7'" class="text-h6 q-mt-md">
            No businesses found matching "{{ search }}".
          </div>
        </div>

        <q-list v-else bordered class="rounded-borders" :class="$q.dark.isActive ? 'bg-grey-10' : 'bg-grey-2'">
          <q-item v-for="(business, index) in filteredBusinesses" :key="index"
            class="q-my-sm rounded-borders shadow-2 transition-all"
            :class="$q.dark.isActive ? 'bg-grey-8 text-white' : 'bg-white text-dark'">
            <q-item-section avatar top>
              <q-avatar size="56px">
                <img :src="business.image" :alt="business.name" />
              </q-avatar>
            </q-item-section>

            <q-item-section>
              <q-item-label
                :class="$q.dark.isActive ? 'text-blue-3 text-h6 text-weight-medium' : 'text-primary text-h6 text-weight-medium'">
                {{ business.name }}
              </q-item-label>
              <q-item-label caption :class="$q.dark.isActive ? 'text-grey-4' : 'text-grey-8'">
                <q-icon name="person" size="xs" :color="$q.dark.isActive ? 'blue-3' : 'blue-grey-6'" class="q-mr-xs" />
                {{ business.owner }}
              </q-item-label>
              <q-item-label caption :class="$q.dark.isActive ? 'text-grey-4' : 'text-grey-8'">
                <q-icon name="category" size="xs" :color="$q.dark.isActive ? 'orange-3' : 'orange-6'" class="q-mr-xs" />
                {{ business.category }}
              </q-item-label>
              <q-item-label caption :class="$q.dark.isActive ? 'text-grey-4' : 'text-grey-8'">
                <q-icon name="place" size="xs" :color="$q.dark.isActive ? 'red-3' : 'red-6'" class="q-mr-xs" />
                {{ business.address }}
              </q-item-label>
              <q-item-label caption :class="$q.dark.isActive ? 'text-grey-4' : 'text-grey-8'">
                <q-icon name="call" size="xs" :color="$q.dark.isActive ? 'teal-3' : 'teal-6'" class="q-mr-xs" />
                {{ business.phone }}
              </q-item-label>
            </q-item-section>

            <q-item-section side top>
              <div class="column items-end">
                <q-btn flat dense round icon="phone" :color="$q.dark.isActive ? 'blue-3' : 'primary'"
                  :href="'tel:' + business.phone" />
                <q-btn flat dense round icon="mdi-whatsapp" :color="$q.dark.isActive ? 'green-4' : 'green-7'"
                  @click="openWhatsApp(business.phone)" />
                <q-btn flat dense round icon="map" :color="$q.dark.isActive ? 'red-4' : 'red-5'" :href="business.mapUrl"
                  target="_blank" />
              </div>
            </q-item-section>
          </q-item>
        </q-list>
      </q-page>
    </q-page-container>
  </q-layout>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useQuasar } from 'quasar'
import '@quasar/extras/mdi-v6/mdi-v6.css'

const $q = useQuasar()

const showSearchInput = ref(false)
const search = ref('')

function hideSearch() {
  search.value = ''
  showSearchInput.value = false
}

// 🏢 Dummy Data
const businesses = ref([
  { name: 'Shelkar Finances', owner: 'Mr. Chetan Gajanan Shelkar', category: 'Financial Services', address: 'Amleshwar Nagar, Amalner', phone: '8208662806', image: 'https://picsum.photos/500/300?random=1', mapUrl: 'https://www.google.com/maps/search/?api=1&query=Shelkar+Finances+Amleshwar+Nagar+Amalner' },
  { name: 'Mahajan Printing Press', owner: 'Mr. Naresh Mahajan', category: 'Printing & Media', address: 'Amleshwar Nagar, Amalner', phone: '9876543210', image: 'https://picsum.photos/500/300?random=2', mapUrl: 'https://www.google.com/maps/search/?api=1&query=Mahajan+Printing+Press+Amleshwar+Nagar+Amalner' },
  { name: 'Mali Bhushan', owner: 'Mr. Bhimrao Mahajan', category: 'Publishing', address: 'Amleshwar Nagar, Amalner', phone: '9876543211', image: 'https://picsum.photos/500/300?random=3', mapUrl: 'https://www.google.com/maps/search/?api=1&query=Mali+Bhushan+News+Paper+Amleshwar+Nagar+Amalner' },
  { name: 'Sai DJ', owner: 'Mr. Shailesh Mahajan', category: 'Event Services', address: 'Amleshwar Nagar, Amalner', phone: '9876543212', image: 'https://picsum.photos/500/300?random=4', mapUrl: 'https://www.google.com/maps/search/?api=1&query=Sai+Dj+Amleshwar+Nagar+Amalner' },
  {name: 'Pre Wedding Shoot',owner: 'Mr. Mahajan Photographers',category: 'Photography',address: 'Mali Wada, Amalner',phone: '9123456780',image: 'https://picsum.photos/500/300?random=5',mapUrl: 'https://www.google.com/maps/search/?api=1&query=Pre+Wedding+Shoot+Mali+Wada+Amalner'},
  {name: 'Langa Mandap',owner: 'Mr. Mahajan Madapwale',category: 'Event Decor/Rental',address: 'Shree Ram Colony, Amalner',phone: '9988776655',image: 'https://picsum.photos/500/300?random=6',mapUrl: 'https://www.google.com/maps/search/?api=1&query=Langa+Mandap+Shree+Ram+Colony+Amalner'},
  {name: 'Sakshi Beauty Parlour',owner: 'Mrs. Neha Patil',category: 'Beauty & Salon',address: 'Main Road, Amalner',phone: '9876543210',image: 'https://picsum.photos/500/300?random=7',mapUrl: 'https://www.google.com/maps/search/?api=1&query=Sakshi+Beauty+Parlour+Main+Road+Amalner'},
  {name: 'Tulsi Mobile Shop',owner: 'Mr. Rahul Mali',category: 'Electronics & Accessories',address: 'Station Road, Amalner',phone: '9612345678',image: 'https://picsum.photos/500/300?random=8',mapUrl: 'https://www.google.com/maps/search/?api=1&query=Tulsi+Mobile+Shop+Station+Road+Amalner'},
  {name: 'Green Leaf Caterers',owner: 'Mr. Ramesh Deshmukh',category: 'Catering Services',address: 'Ganesh Nagar, Amalner',phone: '9090909090',image: 'https://picsum.photos/500/300?random=9',mapUrl: 'https://www.google.com/maps/search/?api=1&query=Green+Leaf+Caterers+Ganesh+Nagar+Amalner'},
  {name: 'Om Sai Electricals',owner: 'Mr. Ajay Pawar',category: 'Electrical Works',address: 'Near Bus Stand, Amalner',phone: '9822334455',image: 'https://picsum.photos/500/300?random=10',mapUrl: 'https://www.google.com/maps/search/?api=1&query=Om+Sai+Electricals+Bus+Stand+Amalner'},
  {name: 'Mali Dairy Farm',owner: 'Mr. Santosh Mali',category: 'Dairy Products',address: 'Bhaskar Nagar, Amalner',phone: '9765123488',image: 'https://picsum.photos/500/300?random=11',mapUrl: 'https://www.google.com/maps/search/?api=1&query=Mali+Dairy+Farm+Bhaskar+Nagar+Amalner'},
  {name: 'Sai Krupa Tent House',owner: 'Mr. Nitin Shinde',category: 'Event Rental',address: 'Near Hanuman Temple, Amalner',phone: '9786543210',image: 'https://picsum.photos/500/300?random=12',mapUrl: 'https://www.google.com/maps/search/?api=1&query=Sai+Krupa+Tent+House+Hanuman+Temple+Amalner'},
  {name: 'Omkar Kirana Stores',owner: 'Mrs. Pooja Jadhav',category: 'Grocery & Essentials',address: 'New Market Road, Amalner',phone: '9867452310',image: 'https://picsum.photos/500/300?random=13',mapUrl: 'https://www.google.com/maps/search/?api=1&query=Omkar+Kirana+Stores+New+Market+Road+Amalner'},
  {name: 'Smart Tech Computer Services',owner: 'Mr. Pravin Patil',category: 'IT & Computer Repair',address: 'Ambedkar Chowk, Amalner',phone: '9977554433',image: 'https://picsum.photos/500/300?random=14',mapUrl: 'https://www.google.com/maps/search/?api=1&query=Smart+Tech+Computer+Services+Ambedkar+Chowk+Amalner' }
])

const filteredBusinesses = computed(() => {
  const term = search.value.toLowerCase().trim()
  if (!term) return businesses.value
  return businesses.value.filter(b =>
    [b.name, b.owner, b.category, b.address].some(field =>
      field.toLowerCase().includes(term)
    )
  )
})

const openWhatsApp = (phone) => {
  const clean = phone.replace(/[^0-9]/g, '')
  const formatted = clean.startsWith('91') ? clean : `91${clean}`
  window.open(`https://wa.me/${formatted}`, '_blank')
}
</script>

<style lang="sass" scoped>
.q-item
  transition: all 0.3s ease
  &:hover
    transform: scale(1.01)
    box-shadow: 0 6px 16px rgba(0, 0, 0, 0.15)
</style>
