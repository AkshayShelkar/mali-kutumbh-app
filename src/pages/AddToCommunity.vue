<template>
    <div class="q-pa-md" style="max-width: 400px">
        <q-form @submit="onSubmit" @reset="onReset" class="q-gutter-md">

            <q-input filled v-model="name" label="Your Name (English) *" hint="First and Last Name" lazy-rules hide-hint
                :rules="[val => val && val.length > 0 || 'Please type your English name']" />

            <q-input filled v-model="marathiName" label="तुमचे नाव (Marathi) *" hint="मराठीत नाव" lazy-rules hide-hint
                :rules="[val => val && val.length > 0 || 'कृपया तुमचे मराठीत नाव लिहा']" />

            <q-input filled type="tel" v-model="phoneNumber" label="Phone Number *" hint="e.g., 9876543210"
                mask="##########" lazy-rules hide-hint :rules="[
                    val => val && val.length === 10 || 'Please enter a 10-digit phone number'
                ]" />

            <q-input filled type="tel" v-model="marathiPhoneNumber" label="फोन नंबर (Marathi) *"
                hint="उदा. ९८७६५४३२१०" mask="##########" lazy-rules hide-hint :rules="[
                    val => val && val.length === 10 || 'कृपया १० अंकी फोन नंबर प्रविष्ट करा'
                ]" />

            <q-select filled v-model="gender" :options="genderOptions" label="Gender *" lazy-rules hide-hint
                :rules="[val => val || 'Please select your gender']" />

            <q-input filled type="number" v-model="pincode" label="Pincode *" mask="######"
                hint="6-digit postal code" lazy-rules hide-hint :rules="[
                    val => val !== null && val !== '' || 'Please type your Pincode',
                    val => /^\d{6}$/.test(val) || 'Please enter a valid 6-digit Pincode'
                ]" />

            <q-input filled v-model="taluka" label="Taluka *" hint="e.g., Amalner, Pune" lazy-rules hide-hint
                :rules="[val => val && val.length > 0 || 'Please type your Taluka']" />

            <div>
                <q-btn label="Submit" type="submit" color="primary" />
                <q-btn label="Reset" type="reset" color="primary" flat class="q-ml-sm" />
            </div>
        </q-form>

    </div>
</template>

<script setup>
import { useQuasar } from 'quasar'
import { ref } from 'vue'

const $q = useQuasar()

const name = ref(null)
const age = ref(null)
const accept = ref(false)
const marathiName = ref(null)
const phoneNumber = ref(null)
const marathiPhoneNumber = ref(null)
const gender = ref(null)
const pincode = ref(null)
const taluka = ref(null)

// Select options for Gender
const genderOptions = [
    'Male', 'Female', 'Other'
]

// --- Methods ---

const onSubmit = () => {
    // Check for acceptance first (as per your original logic)
    if (accept.value !== true) {
        $q.notify({
            color: 'red-5',
            textColor: 'white',
            icon: 'warning',
            message: 'You need to accept the license and terms first'
        })
    }
    else {
        // Form passed validation and acceptance check
        $q.notify({
            color: 'green-4',
            textColor: 'white',
            icon: 'cloud_done',
            message: `Submitted! Name: ${name.value}, Taluka: ${taluka.value}`
        })
    }
}

const onReset = () => {
    // Reset all ref variables
    name.value = null
    age.value = null
    accept.value = false
    marathiName.value = null
    phoneNumber.value = null
    marathiPhoneNumber.value = null
    gender.value = null
    pincode.value = null
    taluka.value = null
}

// In <script setup>, everything declared above is automatically exposed to the template.
// The problematic 'return {}' block is removed.
</script>