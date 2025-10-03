<template>
  <div class="q-pa-md">
    <q-btn color="green" @click="showNotif" label="Show Notification" />
  </div>
</template>

<script>
import { useQuasar } from 'quasar'

export default {
  setup () {
    const $q = useQuasar()

    return {
      showNotif () {
        $q.notify({
          message: 'Jim pinged you.',
          color: 'green'
        })
      }
    }
  }
}
</script>
