<template>
    <div>
        <q-img src="bg2.jpg" class="fit absolute"></q-img>
        <q-header elevated  bordered>
                    <h4 class="q-ma-sm q-pa-sm-6">Community</h4>
            <q-input v-model="search" bg-color="blue" standout debounce="300" placeholder="Search by name or phone..."
                clearable>
                <template v-slot:append>
                    <q-icon name="search" />
                </template>
            </q-input>
        </q-header>
        <div class="row justify-center q-gutter-sm">
            <q-intersection v-for="n in filteredPeople" :key="n.id"  class="example-item">
                <q-card class="q-ma-sm">
                    <q-card-section>
                        <div class="row">
                            <!-- <div class="col-3">
                                <q-avatar color="primary" text-color="white" class="pa-0">{{
                                    n.EnglishName.charAt(0).toUpperCase()
                                }}</q-avatar>
                            </div> -->
                            <div class="col">
                                <div class="text-h6"> {{ n.Name }}</div>
                                <div class="text-subtitle2">{{ n.Phone }}</div>
                            </div>
                            <div class="col-3" >
                                <q-btn round size="sm" icon="call" color="primary" :href="'tel:' + n.EnglishPhone" ></q-btn>
                                
                                <q-btn round size="sm" @click="openWhatsApp(n.EnglishPhone)"> <q-img src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/2062095_application_chat_communication_logo_whatsapp_icon.svg/2048px-2062095_application_chat_communication_logo_whatsapp_icon.svg.png"></q-img> </q-btn>

                            </div>
                        </div>
                    </q-card-section>
                </q-card>
            </q-intersection>
        </div>
    </div>
</template>
<script setup>
import { ref, computed, onMounted } from 'vue';
import { useQuasar } from 'quasar'

const $q = useQuasar()

onMounted(() => {
    showNotif()
})

function showNotif() {
    $q.notify({
        message: 'Welcome To Community Page',
        color: 'green',
        position: 'top-right'
    })
}

const search = ref('')
const people = ref([
  {
    "id": 1,
    "Name": "श्री. सतिश मनोहर महाजन",
    "Phone": "९४२२४८१३१५",
    "EnglishName": "Mr. Satish Manohar Mahajan",
    "EnglishPhone": "9422481315"
  },
  {
    "id": 2,
    "Name": "श्री. गणेश महाजन",
    "Phone": "९७६६३८५८३४",
    "EnglishName": "Mr. Ganesh Mahajan",
    "EnglishPhone": "9766385834"
  },
  {
    "id": 3,
    "Name": "श्री. सतिश दगडू महाजन",
    "Phone": "९८९०५८१३७३",
    "EnglishName": "Mr. Satish Dagdu Mahajan",
    "EnglishPhone": "9890581373"
  },
  {
    "id": 4,
    "Name": "श्री. अरुण तुकाराम महाजन",
    "Phone": "९४०३६८४१४०",
    "EnglishName": "Mr. Arun Tukaram Mahajan",
    "EnglishPhone": "9403684140"
  },
  {
    "id": 5,
    "Name": "श्री. निलेश वासुदेव महाजन",
    "Phone": "९८२२२६४३७७",
    "EnglishName": "Mr. Nilesh Vasudev Mahajan",
    "EnglishPhone": "9822264377"
  },
  {
    "id": 6,
    "Name": "श्री. अरुण शांताराम महाजन",
    "Phone": "९४०४८१२८२५",
    "EnglishName": "Mr. Arun Shantaram Mahajan",
    "EnglishPhone": "9404812825"
  },
  {
    "id": 7,
    "Name": "श्री. भटू रघुनाथ महाजन",
    "Phone": "९०४९२१६२३३",
    "EnglishName": "Mr. Bhatu Raghunath Mahajan",
    "EnglishPhone": "9049216233"
  },
  {
    "id": 8,
    "Name": "श्री. हितेश राजेंद्र महाजन",
    "Phone": "९९७०७७५८८४",
    "EnglishName": "Mr. Hitesh Rajendra Mahajan",
    "EnglishPhone": "9970775884"
  },
  {
    "id": 9,
    "Name": "श्री. प्रविण महाजन",
    "Phone": "९७३०७६२५१४",
    "EnglishName": "Mr. Pravin Mahajan",
    "EnglishPhone": "9730762514"
  },
  {
    "id": 10,
    "Name": "श्री. संजय वशिष्ठ महाजन",
    "Phone": "९४०४८०४२२६",
    "EnglishName": "Mr. Sanjay Vashishtha Mahajan",
    "EnglishPhone": "9404804226"
  },
  {
    "id": 11,
    "Name": "श्री. शांताराम वाघ महाजन",
    "Phone": "९४०३०१७४८७",
    "EnglishName": "Mr. Shantaram Wagh Mahajan",
    "EnglishPhone": "9403017487"
  },
  {
    "id": 12,
    "Name": "श्री. शांताराम रघुनाथ महाजन",
    "Phone": "९९२२७८०६०३",
    "EnglishName": "Mr. Shantaram Raghunath Mahajan",
    "EnglishPhone": "9922780603"
  },
  {
    "id": 13,
    "Name": "श्री. रविंद्र गुलाब महाजन",
    "Phone": "९८५०८६७०२७",
    "EnglishName": "Mr. Ravindra Gulab Mahajan",
    "EnglishPhone": "9850867027"
  },
  {
    "id": 14,
    "Name": "श्री. अनिल वासुदेव महाजन",
    "Phone": "८८८८१६९६०३",
    "EnglishName": "Mr. Anil Vasudev Mahajan",
    "EnglishPhone": "8888169603"
  },
  {
    "id": 15,
    "Name": "श्री. सुरेश बाबुराव महाजन",
    "Phone": "९०११०७१६५०",
    "EnglishName": "Mr. Suresh Baburao Mahajan",
    "EnglishPhone": "9011071650"
  },
  {
    "id": 16,
    "Name": "श्री. प्रविण गोपाळ महाजन",
    "Phone": "९९६०१३१६०९",
    "EnglishName": "Mr. Pravin Gopal Mahajan",
    "EnglishPhone": "9960131609"
  },
  {
    "id": 17,
    "Name": "श्री. सुरेश बाबुराव महाजन (दादी वाडा)",
    "Phone": "८८८८६८८८३७",
    "EnglishName": "Mr. Suresh Baburao Mahajan (Dadi Wada)",
    "EnglishPhone": "8888688837"
  },
  {
    "id": 18,
    "Name": "श्री. रमेश रघुनाथ महाजन",
    "Phone": "९४०५५५०१७७",
    "EnglishName": "Mr. Ramesh Raghunath Mahajan",
    "EnglishPhone": "9405550177"
  },
  {
    "id": 19,
    "Name": "श्री. अशोक पुंडलिक महाजन",
    "Phone": "९८९०५६४६९९",
    "EnglishName": "Mr. Ashok Pundlik Mahajan",
    "EnglishPhone": "9890564699"
  },
  {
    "id": 20,
    "Name": "श्री. लक्ष्मण श्रीराम महाजन",
    "Phone": "९८९०३५०४६९",
    "EnglishName": "Mr. Laxman Shriram Mahajan",
    "EnglishPhone": "9890350469"
  },
  {
    "id": 21,
    "Name": "श्री. प्रकाश श्रीराम महाजन",
    "Phone": "९६१६८३५१७०",
    "EnglishName": "Mr. Prakash Shriram Mahajan",
    "EnglishPhone": "9616835170"
  },
  {
    "id": 22,
    "Name": "श्री. राजू श्रीराम महाजन",
    "Phone": "८८८८३४२३८९",
    "EnglishName": "Mr. Raju Shriram Mahajan",
    "EnglishPhone": "8888342389"
  },
  {
    "id": 23,
    "Name": "श्री. शोमा दादा महाजन",
    "Phone": "९०४९२३२२४७",
    "EnglishName": "Mr. Shoma Dada Mahajan",
    "EnglishPhone": "9049232247"
  },
  {
    "id": 24,
    "Name": "श्री. रवींद्र पुंडलिक महाजन",
    "Phone": "८०८७३२३०६६",
    "EnglishName": "Mr. Ravindra Pundlik Mahajan",
    "EnglishPhone": "8087323066"
  },
  {
    "id": 25,
    "Name": "श्री. मुकेश हरीराम महाजन",
    "Phone": "८९९९०३७८७८",
    "EnglishName": "Mr. Mukesh Hariram Mahajan",
    "EnglishPhone": "8999037878"
  },
  {
    "id": 26,
    "Name": "श्री. गुलाब दौला महाजन",
    "Phone": "८६५७४३२०३०",
    "EnglishName": "Mr. Gulab Daula Mahajan",
    "EnglishPhone": "8657432030"
  },
  {
    "id": 27,
    "Name": "श्री. राजेंद्र पुंडलिक महाजन (आबाजी)",
    "Phone": "८०८७०९२४८९",
    "EnglishName": "Mr. Rajendra Pundlik Mahajan (Abaji)",
    "EnglishPhone": "8087092489"
  },
  {
    "id": 28,
    "Name": "श्री. सुरेश सुखदेव महाजन",
    "Phone": "९६६५४२४०९३",
    "EnglishName": "Mr. Suresh Sukhdev Mahajan",
    "EnglishPhone": "9665424093"
  },
  {
    "id": 29,
    "Name": "श्री. रामचंद्र श्रीराम महाजन",
    "Phone": "९६७३६९६१७८",
    "EnglishName": "Mr. Ramchandra Shriram Mahajan",
    "EnglishPhone": "9673696178"
  },
  {
    "id": 30,
    "Name": "श्री. भास्कर काशीनाथ महाजन",
    "Phone": "९९७०७०३६७४",
    "EnglishName": "Mr. Bhaskar Kashinath Mahajan",
    "EnglishPhone": "9970703674"
  },
  {
    "id": 31,
    "Name": "श्री. सुहास रामलाल चौधरी",
    "Phone": "८८०५९३९९१६",
    "EnglishName": "Mr. Suhas Ramlal Chaudhari",
    "EnglishPhone": "8805939916"
  },
  {
    "id": 32,
    "Name": "श्री. राहुल गुलाब महाजन (वकील)",
    "Phone": "९३७०५३१५११",
    "EnglishName": "Mr. Rahul Gulab Mahajan (Advocate)",
    "EnglishPhone": "9370531511"
  },
  {
    "id": 33,
    "Name": "श्री. नारायण गुलाब महाजन",
    "Phone": "९३७०५०२५०८",
    "EnglishName": "Mr. Narayan Gulab Mahajan",
    "EnglishPhone": "9370502508"
  },
  {
    "id": 34,
    "Name": "श्री. प्रविण सुभाष महाजन",
    "Phone": "९८८१०९८२६८",
    "EnglishName": "Mr. Pravin Subhash Mahajan",
    "EnglishPhone": "9881098268"
  },
  {
    "id": 35,
    "Name": "श्री. गणेश लक्ष्मण महाजन",
    "Phone": "९६७३९०२७४६",
    "EnglishName": "Mr. Ganesh Laxman Mahajan",
    "EnglishPhone": "9673902746"
  },
  {
    "id": 36,
    "Name": "श्री. नारायण सुखदेव महाजन",
    "Phone": "९०२१८४४३२०",
    "EnglishName": "Mr. Narayan Sukhdev Mahajan",
    "EnglishPhone": "9021844320"
  },
  {
    "id": 37,
    "Name": "श्री. मयूर दगडू महाजन",
    "Phone": "७७५७९७७२८८",
    "EnglishName": "Mr. Mayur Dagdu Mahajan",
    "EnglishPhone": "7757977288"
  },
  {
    "id": 38,
    "Name": "श्री. बापू गुलाबराव महाजन",
    "Phone": "९४०३३३७८२७",
    "EnglishName": "Mr. Bapu Gulabrao Mahajan",
    "EnglishPhone": "9403337827"
  },
  {
    "id": 39,
    "Name": "श्री. योगेश किसन महाजन",
    "Phone": "९८६०७०८५४२",
    "EnglishName": "Mr. Yogesh Kisan Mahajan",
    "EnglishPhone": "9860708542"
  },
  {
    "id": 40,
    "Name": "श्री. धनुष बापू महाजन",
    "Phone": "९८२३३५५४४७",
    "EnglishName": "Mr. Dhanush Bapu Mahajan",
    "EnglishPhone": "9823355447"
  },
  {
    "id": 41,
    "Name": "श्री. शामराव साबाजी महाजन",
    "Phone": "९७६४८०२३७८",
    "EnglishName": "Mr. Shamrao Sabaji Mahajan",
    "EnglishPhone": "9764802378"
  },
  {
    "id": 42,
    "Name": "श्री. भगवान गणेशराम महाजन",
    "Phone": "९७६४७०६६९०",
    "EnglishName": "Mr. Bhagwan Ganeshram Mahajan",
    "EnglishPhone": "9764706690"
  },
  {
    "id": 43,
    "Name": "श्री. अनिल साबाजी महाजन",
    "Phone": "९६६५३९२०५७",
    "EnglishName": "Mr. Anil Sabaji Mahajan",
    "EnglishPhone": "9665392057"
  },
  {
    "id": 44,
    "Name": "श्री. गोकुळ दगडू महाजन",
    "Phone": "९४२२२९२९३१",
    "EnglishName": "Mr. Gokul Dagdu Mahajan",
    "EnglishPhone": "9422292931"
  },
  {
    "id": 45,
    "Name": "श्री. विनोद रामचंद्र महाजन",
    "Phone": "९०६७४९९६६९",
    "EnglishName": "Mr. Vinod Ramchandra Mahajan",
    "EnglishPhone": "9067499669"
  },
  {
    "id": 46,
    "Name": "श्री. भिकानाथ शिवराम महाजन",
    "Phone": "९६०४९६६८६४",
    "EnglishName": "Mr. Bhikanath Shivram Mahajan",
    "EnglishPhone": "9604966864"
  },
  {
    "id": 47,
    "Name": "श्री. वासुदेव सुदाम महाजन",
    "Phone": "९८६०४८४६३४",
    "EnglishName": "Mr. Vasudev Sudam Mahajan",
    "EnglishPhone": "9860484634"
  },
  {
    "id": 48,
    "Name": "श्री. संदीप किसन महाजन",
    "Phone": "७०६६३७७५२७",
    "EnglishName": "Mr. Sandeep Kisan Mahajan",
    "EnglishPhone": "7066377527"
  },
  {
    "id": 49,
    "Name": "श्री. महेंद्र किसनराव महाजन",
    "Phone": "९४२३०६४८८६",
    "EnglishName": "Mr. Mahendra Kisanrao Mahajan",
    "EnglishPhone": "9423064886"
  },
  {
    "id": 50,
    "Name": "ग. भा. प्रमिलाबाई वगन महाजन",
    "Phone": "९७६७६१७५८८",
    "EnglishName": "G. Bha. Pramilabai Vagan Mahajan",
    "EnglishPhone": "9767617588"
  },
  {
    "id": 51,
    "Name": "श्री. रमेश सुखदेव महाजन",
    "Phone": "९८२२८०९७६८",
    "EnglishName": "Mr. Ramesh Sukhdev Mahajan",
    "EnglishPhone": "9822809768"
  },
  {
    "id": 52,
    "Name": "श्री. सुरेश दौला महाजन",
    "Phone": "८७८८२७१३६९",
    "EnglishName": "Mr. Suresh Daula Mahajan",
    "EnglishPhone": "8788271369"
  },
  {
    "id": 53,
    "Name": "श्री. रविंद्र साहेबराव महाजन",
    "Phone": "८०९७७३७७८८",
    "EnglishName": "Mr. Ravindra Sahebrao Mahajan",
    "EnglishPhone": "8097737788"
  },
  {
    "id": 54,
    "Name": "श्री. धनराज बापू महाजन",
    "Phone": "९८२३५७०९०२",
    "EnglishName": "Mr. Dhanraj Bapu Mahajan",
    "EnglishPhone": "9823570902"
  },
  {
    "id": 55,
    "Name": "श्री. चंद्रभान रामचंद्र महाजन",
    "Phone": "९६०४३५९३६९",
    "EnglishName": "Mr. Chandrabhan Ramchandra Mahajan",
    "EnglishPhone": "9604359369"
  },
  {
    "id": 56,
    "Name": "श्री. कैलास रामराव महाजन",
    "Phone": "९२७०६७७४०७",
    "EnglishName": "Mr. Kailas Ramrao Mahajan",
    "EnglishPhone": "9270677407"
  },
  {
    "id": 57,
    "Name": "श्री. अरुण तुकाराम महाजन",
    "Phone": "९३७३६८३०५७",
    "EnglishName": "Mr. Arun Tukaram Mahajan",
    "EnglishPhone": "9373683057"
  },
  {
    "id": 58,
    "Name": "श्री. अशोक रामा महाजन",
    "Phone": "८८८८३४६७७८",
    "EnglishName": "Mr. Ashok Rama Mahajan",
    "EnglishPhone": "8888346778"
  },
  {
    "id": 59,
    "Name": "श्री. रामदास शामराव महाजन",
    "Phone": "८७९७८०७६५५",
    "EnglishName": "Mr. Ramdas Shamrao Mahajan",
    "EnglishPhone": "8797807655"
  },
  {
    "id": 60,
    "Name": "श्री. भिकानाथ तुळशिराम महाजन",
    "Phone": "९४०४७०२६१५",
    "EnglishName": "Mr. Bhikanath Tulshiram Mahajan",
    "EnglishPhone": "9404702615"
  },
  {
    "id": 61,
    "Name": "श्री. अशोक राधा महाजन",
    "Phone": "९४२३५९९४०७",
    "EnglishName": "Mr. Ashok Radha Mahajan",
    "EnglishPhone": "9423599407"
  },
  {
    "id": 62,
    "Name": "श्री. भिकन आधार महाजन",
    "Phone": "८३९०३९६२८३",
    "EnglishName": "Mr. Bhikan Adhar Mahajan",
    "EnglishPhone": "8390396283"
  },
  {
    "id": 63,
    "Name": "श्री. गणेश तुळशिराम महाजन",
    "Phone": "९४०४३०५३२८",
    "EnglishName": "Mr. Ganesh Tulshiram Mahajan",
    "EnglishPhone": "9404305328"
  },
  {
    "id": 64,
    "Name": "श्री. गुलाब श्रावण महाजन",
    "Phone": "फोन नाही",
    "EnglishName": "Mr. Gulab Shravan Mahajan",
    "EnglishPhone": "Phone Not Available"
  },
  {
    "id": 65,
    "Name": "श्री. सुनील दयाराम महाजन",
    "Phone": "९९७५३२१२२८",
    "EnglishName": "Mr. Sunil Dayaram Mahajan",
    "EnglishPhone": "9975321228"
  },
  {
    "id": 66,
    "Name": "श्री. गणपत लोटन महाजन",
    "Phone": "९८२३३८७०४०",
    "EnglishName": "Mr. Ganpat Lotan Mahajan",
    "EnglishPhone": "9823387040"
  },
  {
    "id": 67,
    "Name": "श्री. युनूस लोटन महाजन",
    "Phone": "८३२९६०६०७५",
    "EnglishName": "Mr. Yunus Lotan Mahajan",
    "EnglishPhone": "8329606075"
  },
  {
    "id": 68,
    "Name": "श्री. संजय एकनाथ महाजन",
    "Phone": "९०९७३५२६४३",
    "EnglishName": "Mr. Sanjay Eknath Mahajan",
    "EnglishPhone": "9097352643"
  },
  {
    "id": 69,
    "Name": "श्री. नथु किसन महाजन",
    "Phone": "८७९७८६९७४५",
    "EnglishName": "Mr. Nathu Kisan Mahajan",
    "EnglishPhone": "8797869745"
  },
  {
    "id": 70,
    "Name": "श्री. सुनिल भास्कर महाजन",
    "Phone": "९९२२०५५७७४",
    "EnglishName": "Mr. Sunil Bhaskar Mahajan",
    "EnglishPhone": "9922055774"
  },
  {
    "id": 71,
    "Name": "श्री. सुधाकर वासुदेव महाजन",
    "Phone": "९४२२२९४६४८",
    "EnglishName": "Mr. Sudhakar Vasudev Mahajan",
    "EnglishPhone": "9422294648"
  },
  {
    "id": 72,
    "Name": "श्री. योगेश वासुदेव महाजन",
    "Phone": "८७८८६७५८७५",
    "EnglishName": "Mr. Yogesh Vasudev Mahajan",
    "EnglishPhone": "8788675875"
  },
  {
    "id": 73,
    "Name": "श्री. प्रमोद बाबुराव महाजन",
    "Phone": "९९२२३४६०७६",
    "EnglishName": "Mr. Pramod Baburao Mahajan",
    "EnglishPhone": "9922346076"
  },
  {
    "id": 74,
    "Name": "श्री. अमित जगन्नाथ महाजन",
    "Phone": "९४०५७७०४५७",
    "EnglishName": "Mr. Amit Jagannath Mahajan",
    "EnglishPhone": "9405770457"
  },
  {
    "id": 75,
    "Name": "श्री. दिपक वासुदेव महाजन",
    "Phone": "९९२1५१५६८९",
    "EnglishName": "Mr. Deepak Vasudev Mahajan",
    "EnglishPhone": "9921515689"
  },
  {
    "id": 76,
    "Name": "श्री. युवराज देवराम महाजन, पाडोळा",
    "Phone": "९४२२७९७२८८",
    "EnglishName": "Mr. Yuvraj Devram Mahajan, Padola",
    "EnglishPhone": "9422797288"
  },
  {
    "id": 77,
    "Name": "श्री. राजेंद्र रामदास महाजन",
    "Phone": "८००७२६६८६८",
    "EnglishName": "Mr. Rajendra Ramdas Mahajan",
    "EnglishPhone": "8007266868"
  },
  {
    "id": 78,
    "Name": "श्री. श्रीराम धोंडू महाजन",
    "Phone": "८४८४९५७८९०",
    "EnglishName": "Mr. Shriram Dhondu Mahajan",
    "EnglishPhone": "8484957890"
  },
  {
    "id": 79,
    "Name": "श्री. संतोष हिरामण महाजन",
    "Phone": "९६०४५२१३२४",
    "EnglishName": "Mr. Santosh Hiraman Mahajan",
    "EnglishPhone": "9604521324"
  },
  {
    "id": 80,
    "Name": "श्री. रविंद्र विठोबा महाजन",
    "Phone": "९८२२९९२६२२",
    "EnglishName": "Mr. Ravindra Vithoba Mahajan",
    "EnglishPhone": "9822992622"
  },
  {
    "id": 81,
    "Name": "श्री. प्रविण बाबुराव महाजन",
    "Phone": "९८२३८३०९८०",
    "EnglishName": "Mr. Pravin Baburao Mahajan",
    "EnglishPhone": "9823830980"
  },
  {
    "id": 82,
    "Name": "श्री. गणेश दगडू महाजन",
    "Phone": "९४२३७५३३२९",
    "EnglishName": "Mr. Ganesh Dagdu Mahajan",
    "EnglishPhone": "9423753329"
  },
  {
    "id": 83,
    "Name": "श्री. शिवाजी दगडू महाजन",
    "Phone": "९९७००५३४९८",
    "EnglishName": "Mr. Shivaji Dagdu Mahajan",
    "EnglishPhone": "9970053498"
  },
  {
    "id": 84,
    "Name": "श्री. रमेश गुलाबराव महाजन",
    "Phone": "९६०४५५८२१७",
    "EnglishName": "Mr. Ramesh Gulabrao Mahajan",
    "EnglishPhone": "9604558217"
  },
  {
    "id": 85,
    "Name": "श्री. शांताराम दगडू महाजन",
    "Phone": "९५५२८५८०७९",
    "EnglishName": "Mr. Shantaram Dagdu Mahajan",
    "EnglishPhone": "9552858079"
  },
  {
    "id": 86,
    "Name": "श्री. विशाल महाजन",
    "Phone": "९६६५०१४०६६",
    "EnglishName": "Mr. Vishal Mahajan",
    "EnglishPhone": "9665014066"
  },
  {
    "id": 87,
    "Name": "श्री. शांताराम रघुनाथ महाजन",
    "Phone": "९७६७९४४१३०",
    "EnglishName": "Mr. Shantaram Raghunath Mahajan",
    "EnglishPhone": "9767944130"
  },
  {
    "id": 88,
    "Name": "श्री. अभिलेख रामदास महाजन",
    "Phone": "९४२२७५७८७२",
    "EnglishName": "Mr. Abhilekh Ramdas Mahajan",
    "EnglishPhone": "9422757872"
  },
  {
    "id": 89,
    "Name": "श्री. प्रविण संतोष महाजन",
    "Phone": "९४२२७८२५७४",
    "EnglishName": "Mr. Pravin Santosh Mahajan",
    "EnglishPhone": "9422782574"
  },
  {
    "id": 90,
    "Name": "श्री. अनिल वासुदेव महाजन",
    "Phone": "९९२२९३७६९६",
    "EnglishName": "Mr. Anil Vasudev Mahajan",
    "EnglishPhone": "9922937696"
  },
  {
    "id": 91,
    "Name": "श्री. योगेश रमेश महाजन",
    "Phone": "९८२३८७१४५८",
    "EnglishName": "Mr. Yogesh Ramesh Mahajan",
    "EnglishPhone": "9823871458"
  },
  {
    "id": 92,
    "Name": "श्री. उमेश रमेश महाजन",
    "Phone": "९९७००१६४८४",
    "EnglishName": "Mr. Umesh Ramesh Mahajan",
    "EnglishPhone": "9970016484"
  },
  {
    "id": 93,
    "Name": "श्री. संजय वसंत महाजन",
    "Phone": "९४२३९८९८७८",
    "EnglishName": "Mr. Sanjay Vasant Mahajan",
    "EnglishPhone": "9423989878"
  },
  {
    "id": 94,
    "Name": "श्री. योगेश रविंद्र महाजन",
    "Phone": "८७६७९९२३२४",
    "EnglishName": "Mr. Yogesh Ravindra Mahajan",
    "EnglishPhone": "8767992324"
  },
  {
    "id": 95,
    "Name": "श्री. गोपाळ नथू महाजन",
    "Phone": "८८८८३३२२८९",
    "EnglishName": "Mr. Gopal Nathu Mahajan",
    "EnglishPhone": "8888332289"
  },
  {
    "id": 96,
    "Name": "श्री. रविंद्र नथु महाजन",
    "Phone": "९४०४७६८२७१",
    "EnglishName": "Mr. Ravindra Nathu Mahajan",
    "EnglishPhone": "9404768271"
  },
  {
    "id": 97,
    "Name": "श्री. सुहास नथु महाजन",
    "Phone": "८८८८०७०४५०",
    "EnglishName": "Mr. Suhas Nathu Mahajan",
    "EnglishPhone": "8888070450"
  },
  {
    "id": 98,
    "Name": "श्री. दिनकर रमेश महाजन",
    "Phone": "९९७०७७५८८४",
    "EnglishName": "Mr. Dinkar Ramesh Mahajan",
    "EnglishPhone": "9970775884"
  },
  {
    "id": 99,
    "Name": "श्री. रविंद्र राजाराम महाजन",
    "Phone": "९४२२००२४८४",
    "EnglishName": "Mr. Ravindra Rajaram Mahajan",
    "EnglishPhone": "9422002484"
  },
  {
    "id": 100,
    "Name": "श्री. विनोद रमेश महाजन",
    "Phone": "८३२९८७०६४६",
    "EnglishName": "Mr. Vinod Ramesh Mahajan",
    "EnglishPhone": "8329870646"
  },
  {
    "id": 101,
    "Name": "श्री. किरण रमेश महाजन",
    "Phone": "९४२२७९७२८८",
    "EnglishName": "Mr. Kiran Ramesh Mahajan",
    "EnglishPhone": "9422797288"
  },
  {
    "id": 102,
    "Name": "श्री. विनोद नथू महाजन",
    "Phone": "९८२२४९१७७०",
    "EnglishName": "Mr. Vinod Nathu Mahajan",
    "EnglishPhone": "9822491770"
  },
  {
    "id": 103,
    "Name": "श्री. संजय ईश्वर महाजन, पाडोळा",
    "Phone": "९७६४९९०४१२",
    "EnglishName": "Mr. Sanjay Ishwar Mahajan, Padola",
    "EnglishPhone": "9764990412"
  },
  {
    "id": 104,
    "Name": "श्री. भरत नथू महाजन",
    "Phone": "८०५५४८८५१२",
    "EnglishName": "Mr. Bharat Nathu Mahajan",
    "EnglishPhone": "8055488512"
  },
  {
    "id": 105,
    "Name": "श्री. रामदास शंकर महाजन",
    "Phone": "८८०५०१२४८८",
    "EnglishName": "Mr. Ramdas Shankar Mahajan",
    "EnglishPhone": "8805012488"
  },
  {
    "id": 106,
    "Name": "श्री. उमेश नथू महाजन",
    "Phone": "८०५५४८८५१२",
    "EnglishName": "Mr. Umesh Nathu Mahajan",
    "EnglishPhone": "8055488512"
  },
  {
    "id": 107,
    "Name": "श्री. नरेंद्र रघुनाथ महाजन",
    "Phone": "८४४६७०३३३४",
    "EnglishName": "Mr. Narendra Raghunath Mahajan",
    "EnglishPhone": "8446703334"
  },
  {
    "id": 108,
    "Name": "श्री. योगेश रघुनाथ महाजन",
    "Phone": "९८२३८३०९८०",
    "EnglishName": "Mr. Yogesh Raghunath Mahajan",
    "EnglishPhone": "9823830980"
  },
  {
    "id": 109,
    "Name": "श्री. संतोष रामदास महाजन",
    "Phone": "९९२२७८०६०३",
    "EnglishName": "Mr. Santosh Ramdas Mahajan",
    "EnglishPhone": "9922780603"
  },
  {
    "id": 110,
    "Name": "श्री. रमेश गुलाब महाजन",
    "Phone": "९४२२००२४८४",
    "EnglishName": "Mr. Ramesh Gulab Mahajan",
    "EnglishPhone": "9422002484"
  },
  {
    "id": 111,
    "Name": "श्री. अनिल अमृत महाजन",
    "Phone": "९७६७९४४१३०",
    "EnglishName": "Mr. Anil Amrut Mahajan",
    "EnglishPhone": "9767944130"
  },
  {
    "id": 112,
    "Name": "श्री. अतुल महाजन",
    "Phone": "८८८८१६९६०३",
    "EnglishName": "Mr. Atul Mahajan",
    "EnglishPhone": "8888169603"
  },
  {
    "id": 113,
    "Name": "श्री. गोपाळ महाजन",
    "Phone": "९४२३७५३३२९",
    "EnglishName": "Mr. Gopal Mahajan",
    "EnglishPhone": "9423753329"
  },
  {
    "id": 114,
    "Name": "श्री. बाबुराव महाजन",
    "Phone": "९९७००५३४९८",
    "EnglishName": "Mr. Baburao Mahajan",
    "EnglishPhone": "9970053498"
  },
  {
    "id": 115,
    "Name": "श्री. हिरामण वाघ महाजन",
    "Phone": "९४०३०१७४८७",
    "EnglishName": "Mr. Hiraman Wagh Mahajan",
    "EnglishPhone": "9403017487"
  },
  {
    "id": 116,
    "Name": "श्री. योगेश किसन महाजन",
    "Phone": "९०११०७१६५०",
    "EnglishName": "Mr. Yogesh Kisan Mahajan",
    "EnglishPhone": "9011071650"
  },
  {
    "id": 117,
    "Name": "श्री. अनिल वासुदेव महाजन",
    "Phone": "८८८८१६९६०३",
    "EnglishName": "Mr. Anil Vasudev Mahajan",
    "EnglishPhone": "8888169603"
  },
  {
    "id": 118,
    "Name": "श्री. रमेश वासुदेव महाजन",
    "Phone": "९९२२९३७६९६",
    "EnglishName": "Mr. Ramesh Vasudev Mahajan",
    "EnglishPhone": "9922937696"
  },
  {
    "id": 119,
    "Name": "श्री. रविंद्र रघुनाथ महाजन",
    "Phone": "९४२३९८९८७८",
    "EnglishName": "Mr. Ravindra Raghunath Mahajan",
    "EnglishPhone": "9423989878"
  },
  {
    "id": 120,
    "Name": "श्री. योगेश रघुनाथ महाजन",
    "Phone": "९९७०७७५८८४",
    "EnglishName": "Mr. Yogesh Raghunath Mahajan",
    "EnglishPhone": "9970775884"
  },
  {
    "id": 121,
    "Name": "श्री. विनोद नथु महाजन",
    "Phone": "८७६७९९२३२४",
    "EnglishName": "Mr. Vinod Nathu Mahajan",
    "EnglishPhone": "8767992324"
  },
  {
    "id": 122,
    "Name": "श्री. गणेश नथु महाजन",
    "Phone": "८८८८३३२२८९",
    "EnglishName": "Mr. Ganesh Nathu Mahajan",
    "EnglishPhone": "8888332289"
  },
  {
    "id": 123,
    "Name": "श्री. मंगाराम दत्तू महाजन",
    "Phone": "९८२२४९१७७०",
    "EnglishName": "Mr. Mangaram Dattu Mahajan",
    "EnglishPhone": "9822491770"
  },
  {
    "id": 124,
    "Name": "श्री. गणेश नथु महाजन",
    "Phone": "८८८८३३२२८९",
    "EnglishName": "Mr. Ganesh Nathu Mahajan",
    "EnglishPhone": "8888332289"
  },
  {
    "id": 125,
    "Name": "श्री. आनंद रमेश महाजन",
    "Phone": "९८२२०७२८९५",
    "EnglishName": "Mr. Anand Ramesh Mahajan",
    "EnglishPhone": "9822072895"
  },
  {
    "id": 126,
    "Name": "श्री. गणेश रामचंद्र महाजन",
    "Phone": "९८२३८७१४५८",
    "EnglishName": "Mr. Ganesh Ramchandra Mahajan",
    "EnglishPhone": "9823871458"
  },
  {
    "id": 127,
    "Name": "श्री. रमेश रामचंद्र महाजन",
    "Phone": "९४२२००२४८४",
    "EnglishName": "Mr. Ramesh Ramchandra Mahajan",
    "EnglishPhone": "9422002484"
  },
  {
    "id": 128,
    "Name": "श्री. रविंद्र गुलाब महाजन, साखर",
    "Phone": "९६६५०१४०६६",
    "EnglishName": "Mr. Ravindra Gulab Mahajan, Sakhar",
    "EnglishPhone": "9665014066"
  },
  {
    "id": 129,
    "Name": "श्री. सुरेश सदाशिव महाजन",
    "Phone": "९८२३९३६८२५",
    "EnglishName": "Mr. Suresh Sadashiv Mahajan",
    "EnglishPhone": "9823936825"
  },
  {
    "id": 130,
    "Name": "श्री. सुरेश वासुदेव महाजन",
    "Phone": "९८२३८३०९८०",
    "EnglishName": "Mr. Suresh Vasudev Mahajan",
    "EnglishPhone": "9823830980"
  },
  {
    "id": 131,
    "Name": "श्री. रामदास दौला महाजन",
    "Phone": "९०४९४२४६९०",
    "EnglishName": "Mr. Ramdas Daula Mahajan",
    "EnglishPhone": "9049424690"
  },
  {
    "id": 132,
    "Name": "श्री. रामदास दौला महाजन",
    "Phone": "९७६६३८५८३४",
    "EnglishName": "Mr. Ramdas Daula Mahajan",
    "EnglishPhone": "9766385834"
  },
  {
    "id": 133,
    "Name": "श्री. ज्ञानेश्वर गुलाब महाजन",
    "Phone": "९८२२३७९८०७",
    "EnglishName": "Mr. Dnyaneshwar Gulab Mahajan",
    "EnglishPhone": "9822379807"
  },
  {
    "id": 134,
    "Name": "श्री. गुलाब आधार महाजन",
    "Phone": "८८८८१६९६०३",
    "EnglishName": "Mr. Gulab Adhar Mahajan",
    "EnglishPhone": "8888169603"
  },
  {
    "id": 135,
    "Name": "श्री. प्रकाश बाबुराव महाजन",
    "Phone": "९९७००५३४९८",
    "EnglishName": "Mr. Prakash Baburao Mahajan",
    "EnglishPhone": "9970053498"
  },
  {
    "id": 136,
    "Name": "श्री. तुळशिराम हिरामण महाजन",
    "Phone": "८२७५६३६४५७",
    "EnglishName": "Mr. Tulshiram Hiraman Mahajan",
    "EnglishPhone": "8275636457"
  },
  {
    "id": 137,
    "Name": "श्री. सुरेश हिरामण महाजन",
    "Phone": "९७३०७६२५१४",
    "EnglishName": "Mr. Suresh Hiraman Mahajan",
    "EnglishPhone": "9730762514"
  },
  {
    "id": 138,
    "Name": "श्री. भरत गुलाब महाजन",
    "Phone": "९४०४८०४२२६",
    "EnglishName": "Mr. Bharat Gulab Mahajan",
    "EnglishPhone": "9404804226"
  },
  {
    "id": 139,
    "Name": "श्री. हिंमत वाघ महाजन",
    "Phone": "९९२२७८०६०३",
    "EnglishName": "Mr. Himmat Wagh Mahajan",
    "EnglishPhone": "9922780603"
  },
  {
    "id": 140,
    "Name": "श्री. सुरेश किसन महाजन",
    "Phone": "९९७०७७५८८४",
    "EnglishName": "Mr. Suresh Kisan Mahajan",
    "EnglishPhone": "9970775884"
  },
  {
    "id": 141,
    "Name": "श्री. विनोद हिरामण महाजन",
    "Phone": "९४०३०१७४८७",
    "EnglishName": "Mr. Vinod Hiraman Mahajan",
    "EnglishPhone": "9403017487"
  },
  {
    "id": 142,
    "Name": "श्री. किसनराव गणपत महाजन",
    "Phone": "९८२२०७२८९५",
    "EnglishName": "Mr. Kisanrao Ganpat Mahajan",
    "EnglishPhone": "9822072895"
  },
  {
    "id": 143,
    "Name": "श्री. तुळशिराम आधार महाजन",
    "Phone": "८४८४९५७८९०",
    "EnglishName": "Mr. Tulshiram Adhar Mahajan",
    "EnglishPhone": "8484957890"
  },
  {
    "id": 144,
    "Name": "श्री. राजेंद्र गणपत महाजन",
    "Phone": "९८२३८७१४५८",
    "EnglishName": "Mr. Rajendra Ganpat Mahajan",
    "EnglishPhone": "9823871458"
  },
  {
    "id": 145,
    "Name": "श्री. ललित रमेश महाजन",
    "Phone": "९८२२९९२६२२",
    "EnglishName": "Mr. Lalit Ramesh Mahajan",
    "EnglishPhone": "9822992622"
  },
  {
    "id": 146,
    "Name": "श्री. शांताराम रघुनाथ महाजन",
    "Phone": "९७६७९४४१३०",
    "EnglishName": "Mr. Shantaram Raghunath Mahajan",
    "EnglishPhone": "9767944130"
  },
  {
    "id": 147,
    "Name": "श्री. भटू बाबुराव महाजन",
    "Phone": "९४०५७७०४५७",
    "EnglishName": "Mr. Bhatu Baburao Mahajan",
    "EnglishPhone": "9405770457"
  },
  {
    "id": 148,
    "Name": "श्री. किसन वसंत महाजन",
    "Phone": "८००७२६६८६८",
    "EnglishName": "Mr. Kisan Vasant Mahajan",
    "EnglishPhone": "8007266868"
  },
  {
    "id": 149,
    "Name": "श्री. किसन वसंत महाजन",
    "Phone": "८०५५४८८५१२",
    "EnglishName": "Mr. Kisan Vasant Mahajan",
    "EnglishPhone": "8055488512"
  },
  {
    "id": 150,
    "Name": "श्री. सुरेश वसंत महाजन",
    "Phone": "९८२३८३०९८०",
    "EnglishName": "Mr. Suresh Vasant Mahajan",
    "EnglishPhone": "9823830980"
  },
  {
    "id": 151,
    "Name": "श्री. अविनाश भास्कर महाजन",
    "Phone": "९४२२७९७२८८",
    "EnglishName": "Mr. Avinash Bhaskar Mahajan",
    "EnglishPhone": "9422797288"
  },
  {
    "id": 152,
    "Name": "श्री. संजय मनोहर महाजन",
    "Phone": "९४२२७५७८७२",
    "EnglishName": "Mr. Sanjay Manohar Mahajan",
    "EnglishPhone": "9422757872"
  },
  {
    "id": 153,
    "Name": "श्री. सतिश गुलाब महाजन",
    "Phone": "९८६०५०८५५८",
    "EnglishName": "Mr. Satish Gulab Mahajan",
    "EnglishPhone": "9860508558"
  },
  {
    "id": 154,
    "Name": "श्री. गोपाळ नथू महाजन",
    "Phone": "९४२२७८२५७४",
    "EnglishName": "Mr. Gopal Nathu Mahajan",
    "EnglishPhone": "9422782574"
  },
  {
    "id": 155,
    "Name": "श्री. प्रकाश बाबुराव महाजन",
    "Phone": "९४२३९८९८७८",
    "EnglishName": "Mr. Prakash Baburao Mahajan",
    "EnglishPhone": "9423989878"
  },
  {
    "id": 156,
    "Name": "श्री. गुलाब बाबुराव महाजन",
    "Phone": "८०५५४८८५१२",
    "EnglishName": "Mr. Gulab Baburao Mahajan",
    "EnglishPhone": "8055488512"
  },
  {
    "id": 157,
    "Name": "श्री. दिलीप रामलाल महाजन, अमळनेर",
    "Phone": "८८८८१६९६०३",
    "EnglishName": "Mr. Dilip Ramlal Mahajan, Amalner",
    "EnglishPhone": "8888169603"
  },
  {
    "id": 158,
    "Name": "श्री. संजय वासुदेव महाजन",
    "Phone": "९९२२९३७६९६",
    "EnglishName": "Mr. Sanjay Vasudev Mahajan",
    "EnglishPhone": "9922937696"
  },
  {
    "id": 159,
    "Name": "श्री. अमृत गुलाब महाजन",
    "Phone": "९९७००५३४९८",
    "EnglishName": "Mr. Amrut Gulab Mahajan",
    "EnglishPhone": "9970053498"
  },
  {
    "id": 160,
    "Name": "श्री. अनिल वासुदेव महाजन",
    "Phone": "९८२२०७२८९५",
    "EnglishName": "Mr. Anil Vasudev Mahajan",
    "EnglishPhone": "9822072895"
  },
  {
    "id": 161,
    "Name": "श्री. ईश्वर वासुदेव महाजन",
    "Phone": "८७६७९९२३२४",
    "EnglishName": "Mr. Ishwar Vasudev Mahajan",
    "EnglishPhone": "8767992324"
  },
  {
    "id": 162,
    "Name": "श्री. तुळशिराम हिरामण महाजन",
    "Phone": "९४२३०६४८८६",
    "EnglishName": "Mr. Tulshiram Hiraman Mahajan",
    "EnglishPhone": "9423064886"
  },
  {
    "id": 163,
    "Name": "श्री. अमृत आधार महाजन",
    "Phone": "८४८४९५७८९०",
    "EnglishName": "Mr. Amrut Adhar Mahajan",
    "EnglishPhone": "8484957890"
  },
  {
    "id": 164,
    "Name": "श्री. आधार दगडू महाजन",
    "Phone": "९६०४५२१३२४",
    "EnglishName": "Mr. Adhar Dagdu Mahajan",
    "EnglishPhone": "9604521324"
  },
  {
    "id": 165,
    "Name": "श्री. गुलाब बापु महाजन",
    "Phone": "९४२२००२४८४",
    "EnglishName": "Mr. Gulab Bapu Mahajan",
    "EnglishPhone": "9422002484"
  },
  {
    "id": 166,
    "Name": "श्री. प्रकाश दत्तू महाजन",
    "Phone": "९८२३८७१४५८",
    "EnglishName": "Mr. Prakash Dattu Mahajan",
    "EnglishPhone": "9823871458"
  },
  {
    "id": 167,
    "Name": "श्री. प्रकाश आधार महाजन",
    "Phone": "९८२२९९२६२२",
    "EnglishName": "Mr. Prakash Adhar Mahajan",
    "EnglishPhone": "9822992622"
  },
  {
    "id": 168,
    "Name": "श्री. बाबु नथु महाजन",
    "Phone": "९७६७९४४१३०",
    "EnglishName": "Mr. Babu Nathu Mahajan",
    "EnglishPhone": "9767944130"
  },
  {
    "id": 169,
    "Name": "श्री. योगेश वासुदेव महाजन",
    "Phone": "८००७२६६८६८",
    "EnglishName": "Mr. Yogesh Vasudev Mahajan",
    "EnglishPhone": "8007266868"
  },
  {
    "id": 170,
    "Name": "श्री. जितेंद्र दत्तू महाजन",
    "Phone": "९७६६३८५८३४",
    "EnglishName": "Mr. Jitendra Dattu Mahajan",
    "EnglishPhone": "9766385834"
  },
  {
    "id": 171,
    "Name": "श्री. प्रविण दत्तू महाजन",
    "Phone": "९८२३८३०९८०",
    "EnglishName": "Mr. Pravin Dattu Mahajan",
    "EnglishPhone": "9823830980"
  },
  {
    "id": 172,
    "Name": "श्री. विलास दत्तू महाजन",
    "Phone": "८८८८१६९६०३",
    "EnglishName": "Mr. Vilas Dattu Mahajan",
    "EnglishPhone": "8888169603"
  },
  {
    "id": 173,
    "Name": "श्री. दिलीप दत्तू महाजन",
    "Phone": "९९२२९३७६९६",
    "EnglishName": "Mr. Dilip Dattu Mahajan",
    "EnglishPhone": "9922937696"
  },
  {
    "id": 174,
    "Name": "श्री. बाबुराव दगडू महाजन",
    "Phone": "९९७००५३४९८",
    "EnglishName": "Mr. Baburao Dagdu Mahajan",
    "EnglishPhone": "9970053498"
  },
  {
    "id": 175,
    "Name": "श्री. नथू कृष्णा महाजन",
    "Phone": "८८८८०७०४५०",
    "EnglishName": "Mr. Nathu Krishna Mahajan",
    "EnglishPhone": "8888070450"
  },
  {
    "id": 176,
    "Name": "श्री. संतोष किसन महाजन",
    "Phone": "९४०४७६८२७१",
    "EnglishName": "Mr. Santosh Kisan Mahajan",
    "EnglishPhone": "9404768271"
  },
  {
    "id": 177,
    "Name": "श्री. रमेश लोटन महाजन",
    "Phone": "८०५५४८८५१२",
    "EnglishName": "Mr. Ramesh Lotan Mahajan",
    "EnglishPhone": "8055488512"
  },
  {
    "id": 178,
    "Name": "श्री. अनिल लोटन महाजन",
    "Phone": "९७६४९९०४१२",
    "EnglishName": "Mr. Anil Lotan Mahajan",
    "EnglishPhone": "9764990412"
  },
  {
    "id": 179,
    "Name": "श्री. दिपक लोटन महाजन",
    "Phone": "९०११०७१६५०",
    "EnglishName": "Mr. Deepak Lotan Mahajan",
    "EnglishPhone": "9011071650"
  },
  {
    "id": 180,
    "Name": "श्री. विनोद दत्तू महाजन",
    "Phone": "९८२२४९१७७०",
    "EnglishName": "Mr. Vinod Dattu Mahajan",
    "EnglishPhone": "9822491770"
  },
  {
    "id": 181,
    "Name": "श्री. ईश्वर आधार महाजन",
    "Phone": "८८८८३३२२८९",
    "EnglishName": "Mr. Ishwar Adhar Mahajan",
    "EnglishPhone": "8888332289"
  },
  {
    "id": 182,
    "Name": "श्री. हिंमत दत्तू महाजन",
    "Phone": "९८२२०७२८९५",
    "EnglishName": "Mr. Himmat Dattu Mahajan",
    "EnglishPhone": "9822072895"
  },
  {
    "id": 183,
    "Name": "श्री. मंगाराम दत्तू महाजन",
    "Phone": "९८२३८७१४५८",
    "EnglishName": "Mr. Mangaram Dattu Mahajan",
    "EnglishPhone": "9823871458"
  },
  {
    "id": 184,
    "Name": "श्री. दिपक बापु महाजन",
    "Phone": "९४२२००२४८४",
    "EnglishName": "Mr. Deepak Bapu Mahajan",
    "EnglishPhone": "9422002484"
  },
  {
    "id": 185,
    "Name": "श्री. वासुदेव लोटन महाजन",
    "Phone": "९९७०७७५८८४",
    "EnglishName": "Mr. Vasudev Lotan Mahajan",
    "EnglishPhone": "9970775884"
  },
  {
    "id": 186,
    "Name": "श्री. किसन गंगाराम महाजन",
    "Phone": "८७६७९९२३२४",
    "EnglishName": "Mr. Kisan Gangaram Mahajan",
    "EnglishPhone": "8767992324"
  },
  {
    "id": 187,
    "Name": "श्री. रमेश गंगाराम महाजन",
    "Phone": "९९६०१३१६०९",
    "EnglishName": "Mr. Ramesh Gangaram Mahajan",
    "EnglishPhone": "9960131609"
  },
  {
    "id": 188,
    "Name": "श्री. ईश्वर रमेश महाजन",
    "Phone": "९४२३०६४८८६",
    "EnglishName": "Mr. Ishwar Ramesh Mahajan",
    "EnglishPhone": "9423064886"
  },
  {
    "id": 189,
    "Name": "श्री. सुरेश दत्तू महाजन",
    "Phone": "९८२३९३६८२५",
    "EnglishName": "Mr. Suresh Dattu Mahajan",
    "EnglishPhone": "9823936825"
  },
  {
    "id": 190,
    "Name": "श्री. दिलीप परशुराम महाजन",
    "Phone": "९८२२०७२८९५",
    "EnglishName": "Mr. Dilip Parashuram Mahajan",
    "EnglishPhone": "9822072895"
  },
  {
    "id": 191,
    "Name": "श्री. दिनेश परशुराम महाजन",
    "Phone": "८००७२६६८६८",
    "EnglishName": "Mr. Dinesh Parashuram Mahajan",
    "EnglishPhone": "8007266868"
  },
  {
    "id": 192,
    "Name": "श्री. तुळशिराम शांताराम महाजन, वैरा",
    "Phone": "९७६७९४४१३०",
    "EnglishName": "Mr. Tulshiram Shantaram Mahajan, Vaira",
    "EnglishPhone": "9767944130"
  },
  {
    "id": 193,
    "Name": "श्री. हनुमान दौला महाजन",
    "Phone": "८४८४९५७८९०",
    "EnglishName": "Mr. Hanuman Daula Mahajan",
    "EnglishPhone": "8484957890"
  },
  {
    "id": 194,
    "Name": "श्री. प्रकाश बाबुराव महाजन",
    "Phone": "९८२३८७१४५८",
    "EnglishName": "Mr. Prakash Baburao Mahajan",
    "EnglishPhone": "9823871458"
  },
  {
    "id": 195,
    "Name": "श्री. अशोक शांताराम महाजन",
    "Phone": "९४२२००२४८४",
    "EnglishName": "Mr. Ashok Shantaram Mahajan",
    "EnglishPhone": "9422002484"
  },
  {
    "id": 196,
    "Name": "श्री. आधार वसंत महाजन",
    "Phone": "९८२२९९२६२२",
    "EnglishName": "Mr. Adhar Vasant Mahajan",
    "EnglishPhone": "9822992622"
  },
  {
    "id": 197,
    "Name": "श्री. प्रकाश अमृत महाजन",
    "Phone": "९९७००५३४९८",
    "EnglishName": "Mr. Prakash Amrut Mahajan",
    "EnglishPhone": "9970053498"
  },
  {
    "id": 198,
    "Name": "श्री. भरत अमृत महाजन",
    "Phone": "९४०४८०४२२६",
    "EnglishName": "Mr. Bharat Amrut Mahajan",
    "EnglishPhone": "9404804226"
  },
  {
    "id": 199,
    "Name": "श्री. शांताराम गुलाब महाजन, चोपडाईकर",
    "Phone": "९८२२०७२८९५",
    "EnglishName": "Mr. Shantaram Gulab Mahajan, Chopdaikar",
    "EnglishPhone": "9822072895"
  },
  {
    "id": 200,
    "Name": "श्री. आधार दत्तू महाजन",
    "Phone": "८८८८१६९६०३",
    "EnglishName": "Mr. Adhar Dattu Mahajan",
    "EnglishPhone": "8888169603"
  },
  {
    "id": 201,
    "Name": "श्री. सागर राजेंद्र महाजन",
    "Phone": "९४२२७९७२८८",
    "EnglishName": "Mr. Sagar Rajendra Mahajan",
    "EnglishPhone": "9422797288"
  },
  {
    "id": 202,
    "Name": "श्री. विशाल राजेंद्र महाजन",
    "Phone": "९७६६३८५८३४",
    "EnglishName": "Mr. Vishal Rajendra Mahajan",
    "EnglishPhone": "9766385834"
  },
  {
    "id": 203,
    "Name": "श्री. शंकर दगडूराम महाजन",
    "Phone": "९८२३८३०९८०",
    "EnglishName": "Mr. Shankar Dagduram Mahajan",
    "EnglishPhone": "9823830980"
  },
  {
    "id": 204,
    "Name": "श्री. निलेश रमेश महाजन",
    "Phone": "९४०५७७०४५७",
    "EnglishName": "Mr. Nilesh Ramesh Mahajan",
    "EnglishPhone": "9405770457"
  },
  {
    "id": 205,
    "Name": "श्री. बापु नथु महाजन",
    "Phone": "९७६७९४४१३०",
    "EnglishName": "Mr. Bapu Nathu Mahajan",
    "EnglishPhone": "9767944130"
  },
  {
    "id": 206,
    "Name": "श्री. संतोष सुरेश महाजन",
    "Phone": "८०५५४८८५१२",
    "EnglishName": "Mr. Santosh Suresh Mahajan",
    "EnglishPhone": "8055488512"
  },
    {
    "id": 207,
    "Name": "श्री. अक्षय गजानन शेलकर",
    "Phone": "७३८७३०१७५७",
    "EnglishName": "Mr. Akshay Gajanan Shelkar",
    "EnglishPhone": "7387301757"
  },
  {
    "id": 208,
    "Name": "श्री. गजानन गंगाराम शेलकर",
    "Phone": "९८९०५०७८५७",
    "EnglishName": "Mr. Gajanan Gangaram Shelkar",
    "EnglishPhone": "9890507857"
  },
  {
    "id": 209,
    "Name": "श्री. चेतन गजानन शेलकर",
    "Phone": "८२०८६६२८०६",
    "EnglishName": "Mr. Chetan Gajanan Shelkar",
    "EnglishPhone": "81493 47657"
  }
])

const openWhatsApp = (phone) => {
  const cleanNumber = phone.replace(/[^0-9]/g, '') // remove spaces, dashes, etc.
  
  // Ensure the number starts with +91
  const formattedNumber = cleanNumber.startsWith('91')
    ? `+${cleanNumber}`
    : `+91${cleanNumber}`

  const url = `https://wa.me/${formattedNumber}`
  window.open(url, '_blank')
}

const filteredPeople = computed(() => {
    if (!search.value) return people.value
    const term = search.value.toLowerCase()
    return people.value.filter(p =>
        p.EnglishName.toLowerCase().includes(term) ||
        p.EnglishPhone.includes(term) 
        // ||
        // p.address.toLowerCase().includes(term)
    )
})
</script>

<style lang="sass" scoped>
.example-item
  height: 70px
  width: 350px
</style>