<template>
    <div>
        <q-img src="bg2.jpg" class="fit absolute"></q-img>
        <q-header elevated  bordered>
                    <h4 class="q-ma-sm q-pa-sm-6">Community</h4>
            <q-input v-model="search" bg-color="blue" standout debounce="300" placeholder="Search by name or phone..."
                clearable>
                <template v-slot:append>
                    <q-icon name="search" />
                </template>
            </q-input>
        </q-header>
        <div class="row justify-center q-gutter-sm">
            <q-intersection v-for="n in filteredPeople" :key="n.id"  class="example-item">
                <q-card class="q-ma-sm">
                    <q-card-section>
                        <div class="row">
                            <!-- <div class="col-3">
                                <q-avatar color="primary" text-color="white" class="pa-0">{{
                                    n.EnglishName.charAt(0).toUpperCase()
                                }}</q-avatar>
                            </div> -->
                            <div class="col">
                                <div class="text-h6"> {{ n.Name }}</div>
                                <div class="text-subtitle2">{{ n.Phone }}</div>
                            </div>
                            <div class="col-3" >
                                <q-btn round size="sm" icon="call" color="primary" :href="'tel:' + n.EnglishPhone" ></q-btn>
                                
                                <q-btn round size="sm" @click="openWhatsApp(n.EnglishPhone)"> <q-img src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/2062095_application_chat_communication_logo_whatsapp_icon.svg/2048px-2062095_application_chat_communication_logo_whatsapp_icon.svg.png"></q-img> </q-btn>

                            </div>
                        </div>
                    </q-card-section>
                </q-card>
            </q-intersection>
        </div>
    </div>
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

const getAllContactList = () =>{
  axios.get('http://127.0.0.1:8000/getFullList').then(res =>{
    console.log(res.data);
    people.value = res.data
  })
}

const openWhatsApp = (phone) => {
  const cleanNumber = phone.replace(/[^0-9]/g, '')
  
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
        p.EnglishPhone.includes(term) 
    )
})
</script>

<style lang="sass" scoped>
.example-item
  height: 70px
  width: 350px
</style>