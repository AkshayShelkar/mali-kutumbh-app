<template>
  <div>
    <!-- Header -->
    <q-header elevated class="bg-primary text-white">
      <q-toolbar>

        <template v-if="!showSearchInput">
          <q-toolbar-title class="text-h5 text-weight-bold">
            <q-icon name="diversity_1" class="q-mr-sm" />
            Community
          </q-toolbar-title>
          <q-btn round dense flat icon="search" @click="showSearchInput = true" aria-label="Open Search" />
        </template>

        <template v-else>
          <q-btn flat round dense icon="arrow_back" color="white" @click="hideSearch" aria-label="Back" />
          <q-input v-model="search" outlined dense debounce="300" bg-color="white" color="black"
            class="q-ml-sm full-width rounded-borders text-black" input-class="text-black"
            placeholder="Search by name or phone..." clearable autofocus>
            <template v-slot:prepend>
              <q-icon name="search" color="grey-7" />
            </template>
          </q-input>
        </template>

      </q-toolbar>
    </q-header>


    <q-list bordered separator class="full-width">
      <q-inner-loading :showing="loading">
        <template v-slot:default>
          <q-spinner-dots color="primary" size="59px" />
        </template>
      </q-inner-loading>

      <div v-if="!loading && filteredPeople.length === 0" class="text-center q-pa-md">
        <q-icon name="sentiment_dissatisfied" size="lg" color="grey-6" />
        <div class="text-h6 text-grey-7 q-mt-md">
          No people found matching "{{ search }}".
        </div>
      </div>

      <q-item v-for="n in filteredPeople" :key="n.id" class="q-mb-sm" clickable v-ripple :href="'tel:' + n.EnglishPhone">
        <q-item-section avatar>
          <q-avatar color="primary" text-color="white" class="pa-0">
            {{ n.EnglishName.charAt(0).toUpperCase() }}
          </q-avatar>
        </q-item-section>

        <q-item-section>
          <q-item-label>{{ n.Name }}</q-item-label>
          <q-item-label caption lines="1">{{ n.EnglishPhone }}</q-item-label>
        </q-item-section>

        <q-item-section side>
          <q-icon name="call" color="primary"></q-icon>
        </q-item-section>

        <q-item-section side>
          <q-icon name="chat_bubble" color="primary" @click.prevent="openWhatsApp(n.EnglishPhone)"></q-icon>
        </q-item-section>
      </q-item>
    </q-list>

    <q-page-sticky position="bottom-right" :offset="[18, 18]">
      <q-btn fab icon="person_add" to="addtocommunity" color="orange" />
    </q-page-sticky>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useQuasar } from 'quasar'
import axios from 'axios'

const $q = useQuasar()

const showSearchInput = ref(false)
const search = ref('')
const people = ref([])
const loading = ref(false)

function hideSearch() {
  search.value = ''
  showSearchInput.value = false
}

const getAllContactList = () => {
  loading.value = true
  axios.get('http://192.168.1.4:8000/getFullList').then(res => {
    people.value = res.data
    loading.value = false
  }).catch(err =>{
        $q.notify({ message: `${err}`, color: 'red', position: 'top' })
    loading.value = false
  })
}

const openWhatsApp = EnglishPhone => {
  const cleanNumber = EnglishPhone.toString().replace(/[^0-9]/g, '')
  const formattedNumber = cleanNumber.startsWith('91') ? `+${cleanNumber}` : `+91${cleanNumber}`
  window.open(`https://wa.me/${formattedNumber}`, '_blank')
}

const filteredPeople = computed(() => {
  if (!search.value) return people.value
  const term = search.value.toLowerCase()
  return people.value.filter(
    p =>
      p.EnglishName.toLowerCase().includes(term) ||
      p.EnglishPhone.toString().includes(term)
  )
})

onMounted(() => {
  //$q.notify({ message: 'Welcome To Community Page', color: 'green', position: 'top-right' })
  getAllContactList()
})
</script>