<template>
  <q-layout view="lHh lpr lFf">
    <q-header elevated class="bg-primary text-white">
      <q-toolbar>
        <q-toolbar-title class="text-h5 text-weight-bold">
          <q-icon name="storefront" class="q-mr-sm" />
          Community Businesses
        </q-toolbar-title>

        <q-btn v-if="!showSearchInput" round dense flat icon="search" @click="showSearchInput = true"
          aria-label="Open Search" />
      </q-toolbar>

      <q-toolbar v-if="showSearchInput" class="bg-white q-py-sm">
        <q-input v-model="search" dark standout="bg-blue-grey-1 text-black" class="full-width rounded-borders"
          debounce="300" placeholder="Search for a business, owner, or category..." clearable autofocus>
          <template v-slot:prepend>
            <q-icon name="search" color="grey-7" />
          </template>
          <template v-slot:append>
            <q-btn flat round dense icon="close" color="grey-7" @click="hideSearch" aria-label="Close Search" />
          </template>
        </q-input>
      </q-toolbar>
    </q-header>

    <q-page-container>
      <q-page class="q-pa-md">
        <div v-if="filteredBusinesses.length === 0" class="text-center q-pt-xl">
          <q-icon name="sentiment_dissatisfied" size="lg" color="grey-6" />
          <div class="text-h6 text-grey-7 q-mt-md">
            No businesses found matching "{{ search }}".
          </div>
        </div>

        <div v-else class="row q-col-gutter-lg">
          <q-card v-for="(business, index) in filteredBusinesses" :key="index"
            class="col-12 col-sm-6 col-md-4 col-lg-3 shadow-6 business-card">
            <q-img :src="business.image" :alt="business.name" ratio="16/9" class="business-img">
              <div class="absolute-bottom text-subtitle2 text-weight-bold">
                {{ business.category }}
              </div>
            </q-img>

            <q-card-section>
              <div class="text-h6 text-primary q-mb-xs">
                {{ business.name }}
              </div>
              <div class="text-caption text-weight-medium">
                <q-icon name="person" class="q-mr-xs" color="blue-grey-6" />
                {{ business.owner }}
              </div>
            </q-card-section>

            <q-separator inset />

            <q-card-section class="q-pt-sm">
              <div class="text-body2 text-grey-8 q-mb-xs">
                <q-icon name="place" class="q-mr-xs" color="red-6" />
                {{ business.address }}
              </div>
              <div class="text-body2 text-grey-8">
                <q-icon name="call" class="q-mr-xs" color="teal-6" />
                {{ business.phone }}
              </div>
            </q-card-section>

            <q-card-actions align="right" class="q-pa-md">
              <q-btn round dense color="primary" icon="phone" :href="'tel:' + business.phone" title="Call" />
              <q-btn round dense color="green-7" icon="mdi-whatsapp" @click="openWhatsApp(business.phone)"
                title="WhatsApp" />
              <q-btn round dense color="red-5" icon="map" :href="business.mapUrl" target="_blank" title="View on Map" />
            </q-card-actions>
          </q-card>
        </div>
      </q-page>
    </q-page-container>
  </q-layout>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import { useQuasar } from 'quasar';
import '@quasar/extras/mdi-v6/mdi-v6.css';

const $q = useQuasar();

// 1. New state to control search visibility
const showSearchInput = ref(false);

const search = ref('');




// Function to hide the search bar and clear the search term
const hideSearch = () => {
  showSearchInput.value = false;
  search.value = ''; // Clear search term when hiding
};

// --- Business Data (Kept the same for completeness) ---

const businesses = ref([
  {
    name: 'Shelkar Finances',
    owner: 'Mr. Chetan Gajanan Shelkar',
    category: 'Financial Services',
    address: 'Amleshwar Nagar, Amalner',
    phone: '8208662806',
    image:
      'https://picsum.photos/500/300?random=1',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=Shelkar+Finances+Amleshwar+Nagar+Amalner',
  },
  {
    name: 'Mahajan Printing Press',
    owner: 'Mr. Naresh Mahajan',
    category: 'Printing & Media',
    address: 'Amleshwar Nagar, Amalner',
    phone: '9876543210',
    image:
      'https://picsum.photos/500/300?random=2',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=Mahajan+Printing+Press+Amleshwar+Nagar+Amalner',
  },
  {
    name: 'Mali Bhushan News Paper',
    owner: 'Mr. Bhimrao Mahajan',
    category: 'Publishing',
    address: 'Amleshwar Nagar, Amalner',
    phone: '9876543211',
    image:
      'https://picsum.photos/500/300?random=3',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=Mali+Bhushan+News+Paper+Amleshwar+Nagar+Amalner',
  },
  {
    name: 'Sai Dj',
    owner: 'Mr. Shailesh Mahajan',
    category: 'Event Services',
    address: 'Amleshwar Nagar, Amalner',
    phone: '9876543212',
    image:
      'https://picsum.photos/500/300?random=4',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=Sai+Dj+Amleshwar+Nagar+Amalner',
  },
  {
    name: 'Pre Wedding Shoot',
    owner: 'Mr. Mahajan Photographers',
    category: 'Photography',
    address: 'Mali Wada, Amalner',
    phone: '9123456780',
    image:
      'https://picsum.photos/500/300?random=5',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=Pre+Wedding+Shoot+Mali+Wada+Amalner',
  },
  {
    name: 'Langa Mandap',
    owner: 'Mr. Mahajan Madapwale',
    category: 'Event Decor/Rental',
    address: 'Shree Ram Colony, Amalner',
    phone: '9988776655',
    image:
      'https://picsum.photos/500/300?random=6',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=Langa+Mandap+Shree+Ram+Colony+Amalner',
  },
]);

// Improved filtering logic
const filteredBusinesses = computed(() => {
  const searchTerm = search.value.toLowerCase().trim();
  if (!searchTerm) {
    return businesses.value;
  }
  return businesses.value.filter(
    (b) =>
      b.name.toLowerCase().includes(searchTerm) ||
      b.owner.toLowerCase().includes(searchTerm) ||
      b.category.toLowerCase().includes(searchTerm) ||
      b.address.toLowerCase().includes(searchTerm)
  );
});

const openWhatsApp = (phone) => {
  const cleanNumber = phone.replace(/[^0-9]/g, '');
  let formattedNumber = cleanNumber;
  if (!cleanNumber.startsWith('91')) {
    formattedNumber = `91${cleanNumber}`;
  }

  const url = `https://wa.me/${formattedNumber}`;
  window.open(url, '_blank');
};
</script>