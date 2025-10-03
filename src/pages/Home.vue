<template>
    <div>
        <q-img src="bg2.jpg" class="fit absolute"></q-img>

        <q-card class="my-card text-white" style="background: radial-gradient(circle, #35a2ff 0%, #014a88 100%)">
            <q-card-section>
                <div class="text-h6">माळी कुटुंब अ‍ॅपमध्ये आपले स्वागत आहे</div>
                <div class="text-subtitle2">अक्षय गजानन शेलकर यांच्या द्वारे</div>
            </q-card-section>
            <q-card-section class="q-pt-none">
                {{ lorem }}
            </q-card-section>
        </q-card>

        <div style="height: 7px;">

        </div>
        <div class="q-gutter-md">
            <q-carousel animated v-model="slide" arrows navigation infinite autoplay>
                <q-carousel-slide :name="1" img-src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQeKsmF9pT3Q_-Pe1F5zjR7Qi6j_PdSxtrfSTdPZF9tpargro2Nz0gI44t7z-O3mjQJC-E&usqp=CAU" />
                <q-carousel-slide :name="2" img-src="https://akm-img-a-in.tosshub.com/indiatoday/images/story/202503/jyotiba-phule-savitribai-phule-24433990-16x9_0.jpeg?VersionId=mPVLv1PUoh4LCqXAThtH82rokQk1Byme" />
                <q-carousel-slide :name="3" img-src="https://img.theweek.in/content/dam/week/week/news/entertainment/images/2025/4/24/pa-1.jpg" />
                <!-- <q-carousel-slide :name="4" img-src="https://cdn.quasar.dev/img/quasar.jpg" /> -->
            </q-carousel>

            <!-- <div>
                <q-img src="savta.jpg" fit="contain" ></q-img>
            </div> -->

            <!-- <q-carousel v-model="slide" transition-prev="jump-right" transition-next="jump-left" swipeable animated
                control-type="outline" control-color="white" prev-icon="arrow_left" next-icon="arrow_right" autoplay
                navigation-icon="radio_button_unchecked" padding arrows height="200px"
                class="bg-purple text-white shadow-1 rounded-borders">
                <q-carousel-slide name="style" class="column no-wrap flex-center">
                    <q-icon name="style" size="56px" />
                    <div class="q-mt-md text-center">
                        {{ lorem }}
                    </div>
                </q-carousel-slide>
                <q-carousel-slide name="tv" class="column no-wrap flex-center">
                    <q-icon name="live_tv" size="56px" />
                    <div class="q-mt-md text-center">
                        {{ lorem }}
                    </div>
                </q-carousel-slide>
                <q-carousel-slide name="layers" class="column no-wrap flex-center">
                    <q-icon name="layers" size="56px" />
                    <div class="q-mt-md text-center">
                        {{ lorem }}
                    </div>
                </q-carousel-slide>
                <q-carousel-slide name="map" class="column no-wrap flex-center">
                    <q-icon name="terrain" size="56px" />
                    <div class="q-mt-md text-center">
                        {{ lorem }}
                    </div>
                </q-carousel-slide>
            </q-carousel> -->
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue'


const slide = ref(1)
const lorem = 'एक आधुनिक कम्युनिटी अ‍ॅप जे लोक, व्यवसाय आणि सेवा यांना एका ठिकाणी जोडते. माहितीपूर्ण रहा, सहकार्य करा आणि आपल्या स्थानिक नेटवर्कसोबत एकत्र वाढा.'


</script>

<style lang="sass" scoped>
.my-card
  width: 100%
  max-width: 100%  
</style>
