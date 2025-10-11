<!-- <template>
    <div>
        <q-footer class="bg-white">
            <q-btn-group spread flat>
                <q-btn flat no-caps stack icon="home" label="Home" :text-color="isActive('/') ? 'primary' : 'black'" to="/" />
                <q-btn flat no-caps stack icon="groups" label="Community" :text-color="isActive('/namelist') ? 'primary' : 'black'" to="/namelist" />
                <q-btn flat no-caps stack icon="business_center" label="Business" :text-color="isActive('/bisness') ? 'primary' : 'black'" to="/bisness" />
                <q-btn flat no-caps stack icon="apps" label="Menu" :text-color="isActive('/menu') ? 'primary' : 'black'" to="/menu" />
            </q-btn-group>
        </q-footer>
    </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const isActive = (path) => route.path === path

</script> -->

<template>
    <div>
        <q-footer :class="$q.dark.isActive ? 'bg-grey-10' : 'bg-white'" bordered>
            <q-btn-group spread flat>
                <q-btn flat no-caps stack icon="home" label="Home"
                    :text-color="isActive('/') ? 'primary' : ($q.dark.isActive ? 'white' : 'black')"
                    :icon-color="isActive('/') ? 'primary' : ($q.dark.isActive ? 'white' : 'black')" to="/" />
                <q-btn flat no-caps stack icon="groups" label="Community"
                    :text-color="isActive('/namelist') ? 'primary' : ($q.dark.isActive ? 'white' : 'black')"
                    :icon-color="isActive('/namelist') ? 'primary' : ($q.dark.isActive ? 'white' : 'black')"
                    to="/namelist" />
                <q-btn flat no-caps stack icon="business_center" label="Business"
                    :text-color="isActive('/bisness') ? 'primary' : ($q.dark.isActive ? 'white' : 'black')"
                    :icon-color="isActive('/bisness') ? 'primary' : ($q.dark.isActive ? 'white' : 'black')"
                    to="/bisness" />
                <q-btn flat no-caps stack icon="apps" label="Menu"
                    :text-color="isActive('/menu') ? 'primary' : ($q.dark.isActive ? 'white' : 'black')"
                    :icon-color="isActive('/menu') ? 'primary' : ($q.dark.isActive ? 'white' : 'black')" to="/menu" />
            </q-btn-group>
        </q-footer>
    </div>
</template>

<script setup>
import { useRoute } from 'vue-router'
import { useQuasar } from 'quasar'

const $q = useQuasar()
const route = useRoute()

const isActive = (path) => route.path === path
</script>
