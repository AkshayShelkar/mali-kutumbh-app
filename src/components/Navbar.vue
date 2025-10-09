<template>
    <div>
        <!-- <q-header elevated :class="$q.dark.isActive ? 'bg-secondary' : 'bg-blue'" bordered>
            <q-toolbar>
                <q-btn flat @click="navdrawer = !navdrawer" round icon="menu" />
                <q-toolbar-title @click="$router.push('/')">Mali Kutumbha</q-toolbar-title>
            </q-toolbar>
        </q-header> -->

        <!-- <q-drawer v-model="navdrawer" elevated :class="$q.dark.isActive ? 'bg-grey-9' : 'bg-grey-3'">
            <q-scroll-area class="fit">
                <q-list>
                    <template v-for="(menuItem, index) in menuList" :key="index">
                        <q-item clickable v-ripple :active="$route.path === menuItem.path" class="pa-0"
                            @click="$router.push(menuItem.path)">
                            <q-item-section avatar>
                                <q-icon :name="menuItem.icon" />
                            </q-item-section>
                            <q-item-section>
                                {{ menuItem.label }}
                            </q-item-section>
                        </q-item>
                        <q-separator :key="'sep' + index" v-if="menuItem.separator" />
                    </template>
</q-list>
</q-scroll-area>
</q-drawer> -->
        <!-- <q-footer>
            <q-btn-group spread>
                 <q-btn color="white" text-color="black" size="md" no-caps stack icon="home" push label="Home" to="/" />
                <q-btn color="white" text-color="black" size="md" no-caps stack push label="Community" icon="groups" to="namelist" />
                <q-btn color="white" text-color="black" size="md" no-caps stack icon="business_center" push label="Bissness" to="bisness" />
                <q-btn color="white" text-color="black" size="md" no-caps stack icon="apps" push label="Menu" to="menu" />
            </q-btn-group>
        </q-footer> -->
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

// const menuList = [
//     {
//         icon: 'home',
//         path: '/',
//         label: 'Home',
//         separator: true
//     },
//     {
//         icon: 'list',
//         path: 'namelist',
//         label: 'All Contacts',
//         separator: false
//     },
//     {
//         icon: 'help',
//         iconColor: 'primary',
//         path: 'help',
//         label: 'Help',
//         separator: false
//     }
// ]


// const navdrawer = ref(false)

</script>
