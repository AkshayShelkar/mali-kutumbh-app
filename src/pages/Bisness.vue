<!-- <template>
    <q-header elevated bordered>
        <h4 class="q-ma-sm q-pa-sm-6">Bissness</h4>
        <q-input v-model="search" bg-color="blue" standout debounce="300" placeholder="Search Bissness.." clearable>
            <template v-slot:append>
                <q-icon name="search" />
            </template>
        </q-input>
    </q-header>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useQuasar } from 'quasar'

const $q = useQuasar()

const bisnesslist = ref ()

onMounted(() => {
    showNotif()
})

function showNotif() {
    $q.notify({
        message: 'Bisness Comming Soon..',
        color: 'orange',
        position: 'top-right'
    })
}

</script>

<style></style> -->

<template>
    <q-header elevated bordered>
        <h4 class="q-ma-sm q-pa-sm-6">Bissness</h4>
        <q-input v-model="search" bg-color="blue" standout debounce="300" placeholder="Search Bissness.." clearable>
            <template v-slot:append>
                <q-icon name="search" />
            </template>
        </q-input>
    </q-header>
    <div class="q-pa-md">
        <div class="row q-col-gutter-md">
            <q-card v-for="(business, index) in filteredBusinesses" :key="index"
                class="col-12 col-sm-6 col-md-4 shadow-3 rounded-borders">
                
                <q-img :src="business.image" :alt="business.name" ratio="16/9" />
                <q-card-section>
                    <div class="text-h6">{{ business.name }}</div>
                    <div class="text-subtitle2 text-grey-7">{{ business.category }}</div>
                    <div class="text-caption q-mt-xs">
                    👨‍💻  {{ business.owner }}
                    </div>
                              <div class="text-caption q-mt-xs">
                        📍 {{ business.address }}
                    </div>
                    <div class="text-caption">
                        📞 {{ business.phone }}
                    </div>
                </q-card-section>

 
                <q-card-actions align="right">
                    <q-btn flat dense color="primary" icon="phone" :href="'tel:' + business.phone" />
                   <q-btn round size="sm" @click="openWhatsApp(business.phone)"> <q-img src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/2062095_application_chat_communication_logo_whatsapp_icon.svg/2048px-2062095_application_chat_communication_logo_whatsapp_icon.svg.png"></q-img> </q-btn>
                    <q-btn flat dense color="secondary" icon="map" :href="business.mapUrl" target="_blank" />
                </q-card-actions>
            </q-card>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import { useQuasar } from 'quasar'

const $q = useQuasar()

const bisnesslist = ref ()

onMounted(() => {
    showNotif()
})

const search = ref('')

function showNotif() {
    $q.notify({
        message: 'Community Bisness',
        color: 'orange',
        position: 'top-right'
    })
}

const businesses = ref([
        {
        name: "Shelkar Finances",
        owner:'Mr. Chetan Gajanan Shelkar',
        address: "Amleshwar Nagar, Amalner",
        phone: "82086 62806",
        image: "https://fiverr-res.cloudinary.com/images/q_auto,f_auto/gigs/276362153/original/95117bbc9889cd5859561be12c189e95ad4e413b/design-amazing-creative-professional-bissness-card.jpg",
        mapUrl: "https://maps.google.com/?q=123+Market+Street+Pune"
    },
        {
        name: "Mahajan Printing Press",
        owner:'Mr. Naresh Mahajan',
        address: "Amleshwar Nagar, Amalner",
        phone: "9876543210",
        image: "https://fiverr-res.cloudinary.com/images/q_auto,f_auto/gigs/276362153/original/95117bbc9889cd5859561be12c189e95ad4e413b/design-amazing-creative-professional-bissness-card.jpg",
        mapUrl: "https://maps.google.com/?q=123+Market+Street+Pune"
    },
           {
        name: "Mali Bhushan News Paper",
        owner:'Mr. Bhimrao Mahajan',
        address: "Amleshwar Nagar, Amalner",
        phone: "9876543210",
        image: "https://fiverr-res.cloudinary.com/images/q_auto,f_auto/gigs/276362153/original/95117bbc9889cd5859561be12c189e95ad4e413b/design-amazing-creative-professional-bissness-card.jpg",
        mapUrl: "https://maps.google.com/?q=123+Market+Street+Pune"
    },
    {
        name: "Sai Dj",
        owner:'Mr. Shailesh Mahajan',
        address: "Amleshwar Nagar, Amalner",
        phone: "9876543210",
        image: "https://fiverr-res.cloudinary.com/images/q_auto,f_auto/gigs/276362153/original/95117bbc9889cd5859561be12c189e95ad4e413b/design-amazing-creative-professional-bissness-card.jpg",
        mapUrl: "https://maps.google.com/?q=123+Market+Street+Pune"
    },
    {
        name: "Pre Wedding Shoot",
        
        owner:'Mr. Mahajan Photograpgers',
        address: "Mali Wada , Amalner",
        phone: "9123456780",
        image: "https://fiverr-res.cloudinary.com/images/q_auto,f_auto/gigs/276362153/original/95117bbc9889cd5859561be12c189e95ad4e413b/design-amazing-creative-professional-bissness-card.jpg",
        mapUrl: "https://maps.google.com/?q=45+MG+Road+Mumbai"
    },
    {
        name: "Langa Mandap",
        owner:'Mr. Mahajan Madapwale',
        address: "Shree Ram Colony, Amalner",
        phone: "9988776655",
        image: "https://fiverr-res.cloudinary.com/images/q_auto,f_auto/gigs/276362153/original/95117bbc9889cd5859561be12c189e95ad4e413b/design-amazing-creative-professional-bissness-card.jpg",
        mapUrl: "https://maps.google.com/?q=78+FC+Road+Pune"
    }
]);

const filteredBusinesses = computed(() =>
  businesses.value.filter(
    (b) =>
      b.name.toLowerCase().includes(search.value.toLowerCase())
  )
);
const openWhatsApp = (phone) => {
  const cleanNumber = phone.replace(/[^0-9]/g, '') // remove spaces, dashes, etc.
  
  // Ensure the number starts with +91
  const formattedNumber = cleanNumber.startsWith('91')
    ? `+${cleanNumber}`
    : `+91${cleanNumber}`

  const url = `https://wa.me/${formattedNumber}`
  window.open(url, '_blank')
}
</script>
