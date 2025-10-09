<template>
  <div>
    <q-header elevated bordered>
      <h4 class="q-ma-sm q-pa-sm-6">Community</h4>
      <!-- <q-input v-model="search" bg-color="blue" standout debounce="300" placeholder="Search by name or phone..."
        clearable>
        <template v-slot:append>
          <q-icon name="search" />
        </template>
      </q-input> -->
    </q-header>
    <q-list bordered separator>
      <q-item-label header>Offline</q-item-label>

      <q-item v-for="n in filteredPeople" :key="n.id" class="q-mb-sm" clickable v-ripple :href="'tel:' + n.Phone">
        <q-item-section avatar>
          <q-avatar color="primary" text-color="white" class="pa-0">{{
            n.EnglishName.charAt(4).toUpperCase()
          }}</q-avatar>
        </q-item-section>

        <q-item-section>
          <q-item-label>{{ n.Name }}</q-item-label>
          <q-item-label caption lines="1">{{ n.Phone }}</q-item-label>
        </q-item-section>

        <q-item-section side>
              <q-icon name="call" color="primary" ></q-icon>
        </q-item-section>
             <q-item-section side>
          <q-icon name="chat_bubble" color="primary" @click.prevent="openWhatsApp(n.Phone)"></q-icon>
        </q-item-section>
      </q-item>
    </q-list>
    <q-page-sticky position="bottom-right" :offset="[18, 18]">
      <q-btn fab icon="person_add" to="addtocommunity" color="orange" />
    </q-page-sticky>
  </div>
  <!-- </div> -->
</template>
<script setup>
import { ref, computed, onMounted } from 'vue';
import { useQuasar } from 'quasar'
import axios from 'axios';

const $q = useQuasar()

onMounted(() => {
  showNotif()
  getAllContactList()
})

function showNotif() {
  $q.notify({
    message: 'Welcome To Community Page',
    color: 'green',
    position: 'top-right'
  })
}

const search = ref('')
const people = ref([])

const getAllContactList = () => {
  axios.get('http://192.168.1.8:8000/getFullList').then(res => {
    console.log(res.data);
    people.value = res.data
  })
}

const openWhatsApp = (Phone) => {
  const cleanNumber = Phone.toString().replace(/[^0-9]/g, '')

  const formattedNumber = cleanNumber.startsWith('91')
    ? `+${cleanNumber}`
    : `+91${cleanNumber}`

  const url = `https://wa.me/${formattedNumber}`
  window.open(url, '_blank')
}

const filteredPeople = computed(() => {
  if (!search.value) return people.value
  const term = search.value.toLowerCase()
  return people.value.filter(p =>
    p.EnglishName.toLowerCase().includes(term) ||
    p.Phone.toString().includes(term)
  )
})
</script>

<style lang="sass" scoped>
.example-item
  height: 70px
  width: 350px
</style>