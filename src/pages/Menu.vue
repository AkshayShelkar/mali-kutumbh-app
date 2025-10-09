<template>
  <q-header elevated class="bg-white text-black">
    <q-toolbar>

      <template v-if="!showSearchInput">
        <q-toolbar-title class="text-h5 text-weight-bold">
          <q-icon name="storefront" class="q-mr-sm" />
          Businesses
        </q-toolbar-title>

        <q-btn round dense flat icon="search" @click="showSearchInput = true" aria-label="Open Search" />
      </template>

      <template v-else>
        <q-btn flat round dense icon="arrow_back" color="black" @click="hideSearch" aria-label="Back" />

        <q-input v-model="search" outlined dense debounce="300" bg-color="white" color="white" rounded
          class="q-ml-sm full-width rounded-borders text-black" input-class="text-black"
          placeholder="Search..." autofocus>
          <template v-slot:prepend>
            <q-icon name="search" color="grey-7" />
          </template>
        </q-input>
      </template>

    </q-toolbar>
  </q-header>
</template>

<script setup>
import { ref } from 'vue'

const showSearchInput = ref(false)
const search = ref('')

// ✅ Hide search and clear input
function hideSearch() {
  search.value = ''          // clear text
  showSearchInput.value = false  // hide search bar
}
</script>

<style>
.body--light {
  /* ... */
}

.body--dark {
  /* ... */
}
</style>