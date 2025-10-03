<template>
  <h1>Menu</h1>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useQuasar } from 'quasar'

const $q = useQuasar()

onMounted(() => {
    showNotif()
})

function showNotif() {
    $q.notify({
        message: 'Menu Comming Soon..',
        color: 'green',
        position: 'top-right'
    })
}
</script>

<style>

</style>