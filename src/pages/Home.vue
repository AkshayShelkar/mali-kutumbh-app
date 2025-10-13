<template>
    <q-page>
        <!-- Welcome Card -->
        <div class="q-pa-md">
            <q-card flat bordered class="welcome-card shadow-6 text-white"
                style="background: linear-gradient(135deg, #35a2ff 0%, #014a88 100%)">
                <q-card-section>
                    <div class="text-h5 text-weight-bold">माळी कुटुंब अ‍ॅपमध्ये आपले स्वागत आहे</div>
                </q-card-section>
                <q-card-section class="q-pt-none">
                    {{ lorem }}
                </q-card-section>
            </q-card>
        </div>

        <div class="q-pa-sm">
            <q-carousel v-model="aboutSlide" arrows animated swipeable infinite autoplay transition-prev="scale"
                transition-next="scale" height="160px" class="rounded-borders shadow-3 bg-white overflow-hidden">
                <q-carousel-slide name="1" class="flex flex-center column text-center text-white q-pa-sm"
                    style="background: linear-gradient(135deg, #42a5f5, #478ed1)">
                    <q-icon name="groups" color="white" size="48px" class="q-mb-xs animate-bounce" />
                    <div class="text-subtitle1 text-weight-bold">Connect People</div>
                    <div class="text-caption text-white q-mt-xs">
                        सर्व सदस्यांना एकाच ठिकाणी जोडण्याचा आमचा प्रयत्न.
                    </div>
                </q-carousel-slide>

                <q-carousel-slide name="2" class="flex flex-center column text-center text-white q-pa-sm"
                    style="background: linear-gradient(135deg, #43cea2, #185a9d)">
                    <q-icon name="business_center" color="white" size="48px" class="q-mb-xs animate-bounce" />
                    <div class="text-subtitle1 text-weight-bold">Support Local Business</div>
                    <div class="text-caption text-white q-mt-xs">
                        समुदायातील व्यवसायांना प्रोत्साहन व वाढीस मदत.
                    </div>
                </q-carousel-slide>

                <q-carousel-slide name="3" class="flex flex-center column text-center text-white q-pa-sm"
                    style="background: linear-gradient(135deg, #ff9966, #ff5e62)">
                    <q-icon name="event_available" color="white" size="48px" class="q-mb-xs animate-bounce" />
                    <div class="text-subtitle1 text-weight-bold">Community Events</div>
                    <div class="text-caption text-white q-mt-xs">
                        समाजातील कार्यक्रम, सण व उपक्रमांची माहिती एका क्लिकवर.
                    </div>
                </q-carousel-slide>
            </q-carousel>
        </div>


        <!-- 🌿 Suvichar Section -->
        <div class="q-pa-md">
            <div class="text-h6 text-weight-bold q-mb-sm flex items-center">
                <q-icon name="format_quote" color="primary" size="sm" class="q-mr-sm" />
                Suvichar (Thought of the Day)
            </div>

            <q-carousel v-model="suvicharSlide" animated swipeable arrows infinite height="140px"
                transition-prev="jump-left" transition-next="jump-right" class="rounded-borders shadow-3"
                :class="$q.dark.isActive ? 'bg-grey-10 text-white' : 'bg-white text-dark'">
                <q-carousel-slide v-for="(quote, index) in suvicharList" :key="index" :name="index"
                    class="flex flex-center column text-center q-pa-md">
                    <q-icon name="format_quote" size="28px" color="primary" class="q-mb-sm" />
                    <div class="text-body1 text-italic q-mb-xs">{{ quote.text }}</div>
                    <div class="text-caption text-grey">{{ quote.author }}</div>
                </q-carousel-slide>
            </q-carousel>
        </div>


        <!-- Upcoming Events Section -->
        <div class="q-pa-md">
            <div class="text-h6 text-weight-bold q-mb-md flex items-center">
                <q-icon name="event_available" color="primary" size="sm" class="q-mr-sm" />
                Upcoming Events
            </div>

            <q-list bordered class="rounded-borders shadow-1">
                <q-item v-for="(event, index) in eventList" :key="index" clickable v-ripple class="event-item q-mb-sm"
                    @click="openEvent(event.link)">
                    <q-item-section avatar top>
                        <q-img :src="event.image" class="event-thumb" spinner-color="primary" />
                    </q-item-section>

                    <q-item-section>
                        <q-item-label class="text-weight-bold text-primary text-subtitle1">{{ event.name
                            }}</q-item-label>
                        <q-item-label caption class="text-grey-7">
                            <q-icon name="schedule" size="14px" class="q-mr-xs" />
                            {{ event.date }} | {{ event.time }}
                        </q-item-label>
                        <q-item-label caption class="text-grey-7 q-mt-xs">
                            <q-icon name="place" size="14px" class="q-mr-xs" />
                            {{ event.location }}
                        </q-item-label>
                        <q-item-label class="q-mt-sm text-body2">
                            {{ event.description }}
                        </q-item-label>
                    </q-item-section>

                    <q-item-section side top>
                        <q-btn flat icon="arrow_forward_ios" color="primary" size="sm" />
                    </q-item-section>
                </q-item>
            </q-list>
        </div>


        <!-- Footer Image -->
        <div class="q-pa-md">
            <q-img
                src="https://akm-img-a-in.tosshub.com/indiatoday/images/story/202503/jyotiba-phule-savitribai-phule-24433990-16x9_0.jpeg?VersionId=mPVLv1PUoh4LCqXAThtH82rokQk1Byme">
                <div class="absolute-bottom text-subtitle1 text-center">
                    महात्मा फुले यांच्या चरणी समर्पित
                </div>
            </q-img>
        </div>
    </q-page>
</template>

<script setup>
import { ref } from 'vue'

const slide = ref(1)
const aboutSlide = ref('1')

const lorem =
    'एक आधुनिक कम्युनिटी अ‍ॅप जे लोक, व्यवसाय आणि सेवा यांना एका ठिकाणी जोडते. माहितीपूर्ण रहा, सहकार्य करा आणि आपल्या स्थानिक नेटवर्कसोबत एकत्र वाढा.'

// Dummy Current Affairs
const newsList = ref([
    { title: 'देशातील नवीन आर्थिक धोरणाची घोषणा', date: '09 Oct 2025', link: '#' },
    { title: 'महत्त्वाचे राजकीय निर्णय आज', date: '08 Oct 2025', link: '#' },
    { title: 'स्थानिक समुदायासाठी नवीन योजना', date: '07 Oct 2025', link: '#' },
    { title: 'शालेय अभ्यासक्रमात सुधारणा', date: '06 Oct 2025', link: '#' },
])

const suvicharSlide = ref(0)

const suvicharList = ref([
    { text: 'ज्ञान हीच खरी शक्ती आहे.', author: 'म. फुले' },
    { text: 'यश म्हणजे तयारी आणि संधी यांचा संगम आहे.', author: 'Zig Ziglar' },
    { text: 'आपले स्वप्न मोठे ठेवा आणि त्यावर विश्वास ठेवा.', author: 'Dr. A.P.J. Abdul Kalam' },
    { text: 'परिश्रमाशिवाय यश मिळत नाही.', author: 'लोकमान्य टिळक' },
    { text: 'जीवनात नेहमी सकारात्मक विचार ठेवा.', author: 'Swami Vivekananda' }
])

// Dummy Events
const eventList = ref([
    {
        name: 'समुदाय एकता मेळावा',
        date: '20 ऑक्टोबर 2025',
        time: 'संध्याकाळी ५:०० वाजता',
        location: 'माळी समाज हॉल, अमळनेर',
        description: 'सर्व समाजबंधूंना एकत्र आणण्यासाठी आयोजित एकता मेळावा.',
        image: 'https://picsum.photos/500/300?random=15',
        link: '#'
    },
    {
        name: 'दसरा उत्सव 2025',
        date: '23 ऑक्टोबर 2025',
        time: 'संध्याकाळी ७:३० वाजता',
        location: 'श्रीराम चौक, अमळनेर',
        description: 'दसरा साजरा सोहळा – संगीत, नृत्य आणि सांस्कृतिक कार्यक्रमांसह.',
        image: 'https://picsum.photos/500/300?random=16',
        link: '#'
    },
    {
        name: 'महात्मा फुले जयंती सोहळा',
        date: '11 एप्रिल 2025',
        time: 'सकाळी १०:०० वाजता',
        location: 'नगर परिषद मैदान, अमळनेर',
        description: 'महात्मा फुले यांच्या स्मृतिप्रीत्यर्थ व्याख्यान व सांस्कृतिक कार्यक्रम.',
        image: 'https://picsum.photos/500/300?random=17',
        link: '#'
    }
])

const openNews = (link) => {
    window.open(link, '_blank')
}

const openEvent = (link) => {
    window.open(link, '_blank')
}
</script>

<style lang="sass" scoped>
.welcome-card
  width: 100%
  max-width: 100%
  border-radius: 12px
</style>

<style scoped>
.animate-bounce {
    animation: bounce 1.5s infinite;
}

@keyframes bounce {

    0%,
    100% {
        transform: translateY(0);
    }

    50% {
        transform: translateY(-6px);
    }
}
</style>
