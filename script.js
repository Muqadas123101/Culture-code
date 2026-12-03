/* =========================================================
CULTURE CODE — Complete JavaScript
========================================================= */
const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const U=(id,w=900)=>`https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;
/* ✅ NEW: agar koi image load na ho to khali dabba nahi, ek placeholder dikhe */
const IMG_FALLBACK='data:image/svg+xml;utf8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="900" height="600"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8b5e3c"/><stop offset="1" stop-color="#d4a24c"/></linearGradient></defs><rect width="900" height="600" fill="url(#g)"/><text x="450" y="310" font-family="sans-serif" font-size="34" fill="#fff" text-anchor="middle">Culture Code</text></svg>');
document.addEventListener('error',e=>{const i=e.target;if(i&&i.tagName==='IMG'&&!i.dataset.fb){i.dataset.fb='1';i.src=IMG_FALLBACK;}},true);
function toast(msg){const t=$('#toast');$('#toastMsg').textContent=msg;t.classList.add('show');clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove('show'),2800);}
/* =========================================================
COUNTRIES DATA (8 cultures × 8 sections)
========================================================= */
const COUNTRIES=[ 
{id:'pakistan',name:'Pakistan',flag:'🇵🇰',region:'Asia',tagline:'Land of mountains, Mughals  & unmatched hospitality',capital:'Islamabad',language:'Urdu',langCode:'ur-PK',currency:'Pakistani Rupee',population:'240M+',best:'Oct – Mar',hero:'1587474260584-136574528ed5',heroLabel:'Badshahi Mosque, Lahore',gallery:[['1587474260584-136574528ed5','Badshahi Mosque'],['1631515243349-e0cb75fb8d3a','Chicken Biryani'],['1558199141-391d935676f0','Grilled Kebabs']],history:'From the Indus Valley Civilization to Gandhara Buddhist art, magnificent Mughal architecture and the colonial era — Pakistan is built on 5,000 years of history.',timeline:[['c. 2600 BCE','Mohenjo-daro — one of the first planned cities'],['1st–5th c.','Golden age of Gandhara art'],['1673','Construction  of Badshahi Mosque'],['1947','Independence — a new nation']],food:'Lahore is known as the food capital. Dum biryani, slow-cooked nihari and Peshawari chapli kebab — every city has  its own flavour.',dishes:[['1631515243349-e0cb75fb8d3a','Sindhi Biryani','Rice layered with potatoes, plums and spices'],['1747008624832-e068ee496908','Samosa','Crispy pastry with spiced potato filling'],['1558199141-391d935676f0','Grilled Kebabs','Charcoal-grilled meat, a street-food favourite']],fashion:'Shalwar kameez is the national dress. Sindhi Ajrak, Multani blue pottery je wellery, Peshawari chappal and bridal lehenga — every region has its own identity.',fashionImgs:[['1610030469983-98e550d6193c','Embroidered Fabric'],['1737888828607-aa0a22d7828d','Block Print Craft']],festivals:[['Eid-ul-Fitr','After Ramadan — sheer khurma, mehndi, Eidi'],['Basant','Spring kite festival on the rooftops of Lahore'],['Shandur Polo','The highest polo gro und in the world (3,700m)']],festImgs:[['1514222134-b57cbb8ce073','Festival Lights'],['1533106497176-45ae19e68ba2','Kite Sky']],landmarks:'Badshahi Mosque, Faisal Mosque, Hunza  & Skardu valleys, K2 and the ruins of Mohenjo-daro.',landImgs:[['1587474260584-136574528ed5','Badshahi Mosque'],['1605649487212-47bdab064df7','Northern Valleys']],phrases:[['Hello' ,'Assalam-o-Alaikum','as-sa-laam-o-a-lai-kum'],['Thank you','Shukriya','shuk-ri-ya'],['How are you?','Aap kaise hain?','aap kai-se hain'],['Delicious!','Bohat mazedaar!','bo-hat ma -ze-daar']],dos:['Greet with  "Assalam-o-Alaikum "','Accept hospitality — always have the chai offered','Remove shoes before entering homes'],donts:[ "Don't take photos without permission ",'Avoid public displays of affection', "Don't serve food with the left hand "],facts:['The Karakoram Highway is the highest paved international road in the world.','Sialkot produces most of the world\'s footballs.','Pakistan has 100+ peaks above 7,000m.']}, 
{id:'japan',name:'Japan',flag:'🇯🇵',region:'Asia',tagline:'Where ancient calm meets neon modernity',capital:'Tokyo',language:'Japanese',langCode:'ja-JP',currency:'Japanese Yen',population:'125M',best:'Mar – May',hero:'1493976040374-85c8e12f0c0e',heroLabel:'Kyoto Streets',gallery:[['1493976040374-85c8e12f0c0e','Kyoto Alley'],['1579871494447-9811cf80d66c','S ushi Platter'],['1522383225653-ed111181a951','Cherry Blossom'],['1545569341-9eb8b30979d9','Torii Gates']],history:'From the era of samurai and shoguns to the Meiji restoration and  post-war technology boom — Japan has always kept tradition and innovation side by side.',timeline:[['794','Heian-kyō (Kyoto) becomes capital'],['1603','Tokugawa shogunate'],['1868' ,'Meiji Restoration'],['1964','Tokyo Olympics  & bullet train']],food:'Washoku is a UNESCO heritage. Sushi, ramen, tempura and kaiseki — presentation is as important as flavour.',dishes:[['1579871494447-9811cf80d66c','Sushi','V inegared rice with fresh seasonal fish'],['1569718212165-3a8278d5f624','Ramen','Rich broth, noodles, chashu pork'],['1607301405390-d831c242f59b','Tempura','Light, crisp battered ve getables']],fashion:'Kimono and yukata are still worn at festivals, while Harajuku street style sets trends worldwide.',fashionImgs:[['1528360983277-13d401cdc186','Kimono Elegance' ],['1545569341-9eb8b30979d9','Traditional Style']],festivals:[['Hanami','Picnics under cherry blossoms (Mar–Apr)'],['Gion Matsuri','Kyoto\'s 1,100-year-old float festival'],['Obon', 'Lantern festival to honour ancestors']],festImgs:[['1522383225653-ed111181a951','Hanami Season'],['1490806843957-31f4c9a91c65','Lantern Night']],landmarks:'Mount Fuji, the 10,000  torii gates of Fushimi Inari, Kyoto\'s temples and Tokyo\'s Shibuya crossing.',landImgs:[['1545569341-9eb8b30979d9','Fushimi Inari'],['1490806843957-31f4c9a91c65','Mount Fuji']],phrases:[['Hello','Konnichiwa','kon-nee-chee-wah'],['Thank you','Arigatō','a-ree-ga-toh'],['Excuse me','Sumimasen','soo-mee-ma-sen'],['Delicious!','Oishii!','oy-shee']],dos:['Greet wit h a bow','Keep phones silent on trains', "Don't leave chopsticks standing in a bowl "],donts:[ "Don't tip — it's considered rude ", "Don't eat while walking ", "Don't step on tatami with shoes "],facts:['Japan has over 5 million vending machines.','The world\'s oldest company (Kongō Gumi, 578 AD) is Japanese.','The average Shinkansen delay is under 1 minute.']},
{id:'italy',name:'Italy',flag:'🇮🇹',region:'Europe',tagline:'Renaissance art, Roman ruins  & slow food',capital:'Rome',language:'Italian',langCode:'it-IT',currency:'Euro',population:'59M',best:'Apr – Jun',hero:'1552832230-c0197dd311b5',heroLabel:'Colosseum, Rome',gallery:[['1552832230-c0197dd311b5','Colosseum'],['1574071318508-1cdbab80d002','Pizza Napoletana'],['1523906834658-6e24ef2386f9','Venice Canals'],['1516483638261-f4dbaf036963','Cinque Ter re']],history:'Heart of the Roman Empire and birthplace of the Renaissance — Italy transformed the world of art, law, architecture and science.',timeline:[['753 BCE','Founding of R ome (legend)'],['80 AD','Colosseum completed'],['1400s','Renaissance — Da Vinci, Michelangelo'],['1861','Unification of Italy']],food:'Every region has its own rule: Neapolitan pizza, Roman carbonara, Bolognese ragù. Simple ingredients, treated with respect.',dishes:[['1574071318508-1cdbab80d002','Pizza Margherita','San Marzano tomato, mozzarella, basil'],['1621996346565-e3dbc646d9a9','Pasta Carbonara','Guanciale, egg, pecorino — no cream!'],['1567206563064-6f60f40a2b57','Gelato','Dense, slow-churned, artisan']],fashion:'Milan is one  of the world\'s fashion capitals. Tailoring, leather craft and  "sprezzatura " — effortless elegance.',fashionImgs:[['1441984904996-e0b6ba687e04','Milan Style'],['1445205170230-053b83016050','Tailored Craft']],festivals:[['Carnevale di Venezia','Masked ball s and gondola parades (Feb)'],['Palio di Siena','Historic bareback horse race (Jul  & Aug)'],['Infiorata','Flower carpets in the streets']],festImgs:[['1516483638261-f4dbaf036963','Coastal Celebration'],['1688350399290-c22f2b5371b8','Carnival Masks']],landmarks:'Colosseum, Vatican, Venice canals, Florence Duomo and the Amalfi Coast.',landImgs:[['1523906834658-6e24ef2386f9','Venice'],['1516483638261-f4dbaf036963','Amalfi Coast']],phrases:[['Hello','Ciao','chow'],['Thank you','Grazie','gra-tsee-eh'],['Please','Per favore','per fa-vo-re'],['Delicious!','Buonissimo!','bwo-nee-see-mo']],dos:['Cover shoulders and knees i n churches','Drink coffee standing at the bar (it\'s cheaper!)','Say  "Buongiorno " when entering a shop'],donts:[ "Don't order cappuccino after 11am ", "Don't ask for ketchup on pasta ", "Don't rush through a meal "],facts:['Italy has the most UNESCO World Heritage Sites of any country.','Vatican City is the smallest country in the world.','The espresso machine was invented in Turin in 1884.']},
{id:'morocco',name:'Morocco',flag:'🇲🇦',region:'Africa  & Middle East',tagline:'Souks, Sahara dunes  & mint tea rituals',capital:'Rabat',language:'Arabic  & Amazigh',langCode:'ar-MA',currency:'Dirham',population:'37M',best:'Mar – May',hero:'1539020140153-e479b8c22e70',heroLabel:'Moroccan Architecture',gallery:[['1539020140153-e479b8c22e70','Blue Doors'],['1547592180-85f173990554','Tagine'],['1548013146-72479768bada','Chefchaouen'],['1489749798305-4fea3ae63d43','Sahara Dunes']],history:'Berber (Amazigh) roots,  Arab influence, Andalusian refugees and the French era — Morocco is a layered cultural mosaic.',timeline:[['788','Idrisid dynasty'],['1062','Founding of Marrakech'],['1400s','Arriv al of Andalusian artisans'],['1956','Independence']],food:'The cone-shaped tagine pot returns steam to the dish — slow heat, deep flavour. Couscous is a Friday tradition.',dishes:[['1547592180-85f173990554','Chicken Tagine','Preserved lemon, olives, saffron'],['1512058564366-18510be2db19','Couscous','Semolina with seven vegetables'],['1571934811356-5cc061b6821f','Mint Tea','Poured from height for the foam']],fashion:'Djellaba and kaftan, Fez leather babouche slippers, and Amazigh silver jewellery.',fashionImgs:[['1539020140153-e479b8c22e70','Kaftan Craft'],['1548013146-72479768bada','Blue City Style']],festivals:[['Rose Festival','Rose harvest in Kelaat M\'Gouna (May)'],['Marrakech Arts Festival','Gnaoua music a nd street performers'],['Eid al-Adha','Family, feasting and charity']],festImgs:[['1518709268805-4e9042af9f23','Rose Harvest'],['1489749798305-4fea3ae63d43','Desert Nights']],landmarks:'Jemaa el-Fnaa square, Chefchaouen blue city, Sahara dunes and Al Quaraouiyine university.',landImgs:[['1548013146-72479768bada','Chefchaouen'],['1489749798305-4fea3ae63d43','Sahara']],phrases:[['Hello','Salam Alaykum','sa-lam a-lai-kum'],['Thank you','Shukran','shook-ran'],['Please','Afak','a-fak'],['Delicious!','Bnin bezaf!','b-neen be-zaf']],dos:['Accept mint tea when offered','Enjoy bargaining in the souks','Eat with your right hand'],donts:[ "Don't photograph people without asking ", "Don't enter non-Muslim areas inside mosques ", "Don't show anger in public "],facts:['Al Quaraouiyine (859 AD) is the oldest continuously operating university in the world.','Argan oil is only found in Morocco.','The blue colour of Chefchaouen started in  the 1930s.']},
{id:'france',name:'France',flag:'🇫🇷',region:'Europe',tagline:'Haute cuisine, couture  & café philosophy',capital:'Paris',language:'French',langCode:'fr-FR',currency:'Euro',population:'68M',best:'May – Sep',hero:'1502602898657-3e91760cbb34',heroLabel:'Paris Skyline',gallery:[['1502602898657-3e91760cbb34','Eiffel Tower'],['1555507036-ab1f4038808a','Fresh Croissants'],['1499856871958-5b9627545d1a','Louvre'],['1464822759023-fed622ff2c3b','Provenc e']],history:'From Gaul to the Revolution (1789), from the Enlightenment to the modern republic — France exported the ideas of liberty and art.',timeline:[['52 BCE','Roman Gaul'],['1789','French Revolution'],['1804','Napoleonic era'],['1958','Fifth Republic']],food:'French gastronomy is on the UNESCO list. From the baguette at the boulangerie to Michelin tas ting menus.',dishes:[['1555507036-ab1f4038808a','Croissant','27 layers of butter laminated dough'],['1414235077428-338989a2e8c0','Coq au Vin','Burgundy wine braised chicken'],['1569864358642-9d1684040f43','Macarons','Crisp shell, ganache centre']],fashion:'Paris is the home of haute couture — Chanel, Dior, and the global influence of  "effortless chic ".',fashionImgs:[['1490481651871-ab68de25d43d','Parisian Chic'],['1445205170230-053b83016050','Couture Detail']],festivals:[['Bastille Day','14 July — fireworks and military parade'],['Fête de la Musique','21 June — live music in every street'],['Cannes Festival','Red carpet, the biggest cinema fair']],festImgs:[['1499856871958-5b9627545d1a','Paris Celebrati on'],['1464822759023-fed622ff2c3b','Lavender Fields']],landmarks:'Eiffel Tower, Louvre, Mont Saint-Michel, Versailles and the Loire Valley châteaux.',landImgs:[['1499856871958-5b9627545d1a','Louvre'],['1464822759023-fed622ff2c3b','Provence']],phrases:[['Hello','Bonjour','bon-zhoor'],['Thank you','Merci','mer-see'],['Please','S\'il vous plaît','seel voo pleh'],['Delicious!','C\'est délicieux!','say day-lee-see-uh']],dos:['Always say  "Bonjour " in a shop','Put bread on the plate','Enjoy the meal slowly'],donts:[ "Don't talk loudly on the metro ", "Don't fill a wine glass to the top ", "Don't go to fine dining without a reservation "],facts:['France is the most visited country in the world.','The Louvre displays over 35,000 artworks.','10 billion baguettes are baked every year.']},
{id:'india',name:'India',flag:'🇮🇳',region:'Asia',tagline:'A continent of colour, faith  & flavour',capital:'New Delhi',language:'Hindi  & English',langCode:'hi-IN',currency:'Indian Rupee',population:'1.4B',best:'Nov – Feb',hero:'1524492412937-b28074a5d7da',heroLabel:'Taj Mahal, Agra',gallery:[['1524492412937-b28074a5d7da','Taj Mahal'],['1585937421612-70a008356fbe','Butter Chicken'],['1514222134-b57cbb8ce073','Diwali Lamps'],['1602216056096-3b40cc0c9944','Kerala Backwaters']],history:'From the Indus Valley to the Maurya, Mughal and British Raj — India gave the world zero, yoga and several major religions.',timeline:[['c. 2500 BCE','Harappa civilization'],['322 BCE','Maurya  Empire'],['1632','Construction of Taj Mahal begins'],['1947','Independence']],food:'Every 100 km the flavour changes — northern tandoor, southern dosa, Bengali fish, Gujarati thali.',dishes:[['1585937421612-70a008356fbe','Butter Chicken','Tomato-cream gravy, tandoori chicken'],['1630383249896-424e482df921','Masala Dosa','Crisp rice crepe with spiced potato'],['1747008624832-e068ee496908','Samosa','Flaky pastry with spiced filling, served with chutney']],fashion:'Saree, sherwani, lehenga and Banarasi silk — 29 states, 29 textile tradit ions.',fashionImgs:[['1610030469983-98e550d6193c','Silk  & Embroidery'],['1737888828607-aa0a22d7828d','Block Print Textile']],festivals:[['Diwali','Festival of lights — lamps, sweets, fireworks'],['Holi','Festival of colours, celebration of  spring'],['Durga Puja','Bengal\'s art-installation festival']],festImgs:[['1514222134-b57cbb8ce073','Diwali'],['1514222134-b57cbb8ce073','Festival of Lights']],landmarks:'Taj Mahal, Jaipur pa laces, Kerala backwaters, Varanasi ghats and Ladakh.',landImgs:[['1524492412937-b28074a5d7da','Taj Mahal'],['1602216056096-3b40cc0c9944','Kerala Backwaters']],phrases:[['Hello','Namaste','nuh-mus-stay'],['Thank you','Dhanyavaad','dhun-ya-vaad'],['How are you?','Aap kaise hain?','aap kai-se hain'],['Delicious!','Bahut swadisht!','ba-hut swa-disht']],dos:['Greet with Namaste and folded hands','Remove shoes at temples','Eat with your right hand'],donts:[ "Don't bring leather items into temples ", "Don't point your feet at people or altars "],facts:['Chess and the number zero were invented in India.','India has 22 officially scheduled languages.','Kumbh Mela is the largest gathering on Earth.']},
{id:'turkey',name:'Türkiye',flag:'🇹🇷',region:'Europe',tagline:'Two continents, one unforgettable table',capital:'Ankara',language:'Turkish',langCode:'tr-TR',currency:'Turkish Lira',population:'85M',best:'Apr – Jun',hero:'1524231757912-21f4fe3a7200',heroLabel:'Istanbul',gallery:[['1524231757912-21f4fe3a7200','Istanbul Bosphorus'],['1603360946369-dc9bb6258143','Kebab'],['1570939274717-7eda259b50ed','Cappadocia Balloons'],['1541432901042-2d8bd64b4a9b','Blue Mosque']],history:'Hittites, Byzantium, the Ottoman Empire and the modern republic — Istanbul is th e only city in the world built on two continents.',timeline:[['330 AD','Constantinople becomes capital'],['1453','Ottoman conquest'],['1923','Republic of Türkiye'],['1934','Full vo ting rights for women']],food:'A Turkish breakfast (kahvaltı) is an event. Kebab, mezze, baklava and tea — everything is meant to be shared.',dishes:[['1603360946369-dc9bb6258143','Adana Kebab','Hand-minced, charcoal grilled'],['1571091718767-18b5b1457add','Baklava','40 layers of filo, pistachio, syrup'],['1517248135467-4c7edcad34c4','Turkish Breakfast','Che eses, olives, menemen, simit']],fashion:'Ottoman kaftans, Iznik motifs and modern Istanbul\'s minimalist street style.',fashionImgs:[['1541432901042-2d8bd64b4a9b','Ottoman Motifs'],['1524231757912-21f4fe3a7200','City Style']],festivals:[['Ramadan  & Eid','Iftar tables and drummers who wake people for sahur'],['Whirling Dervishes','Sema ceremony in Konya (Dec)'],['Istanbul Music Festival','Classical music by the Bosphorus']],festImgs:[['1570939274717-7eda259b50ed','Balloon Dawn'],['1541432901042-2d8bd64b4a9b','Mosque Lights']],landmarks:'Hagia Sophia, Blue Mosque, Cappadocia\'s fairy chimneys, Pamukkale  terraces.',landImgs:[['1570939274717-7eda259b50ed','Cappadocia'],['1541432901042-2d8bd64b4a9b','Blue Mosque']],phrases:[['Hello','Merhaba','mer-ha-ba'],['Thank you','Teşekkürler','te-shek-kur-ler'],['Please','Lütfen','loot-fen'],['Delicious!','Çok lezzetli!','chok lez-zet-lee']],dos:['Accept tea when offered','Cover your head in mosques','Greet with a hands hake'],donts:[ "Don't take photos during prayer in mosques ", "Don't use the OK hand sign "],facts:['Tulips actually came from Türkiye to Holland.','The Grand Bazaar has over 4,000 shops.','Santa Claus (Noel Baba) was born in Türkiye.']},
{id:'egypt',name:'Egypt',flag:'🇪🇬',region:'Africa  & Middle East',tagline:'Pharaohs, the Nile  & living ancient wonder',capital:'Cairo',language:'Arabic',langCode:'ar-EG',currency:'Egyptian Pound',population:'110M',best:'Oct – Apr',hero:'1524686975162-f6fb4d39759c',heroLabel:'Pyramids of Giza',gallery:[['1524686975162-f6fb4d39759c','Giza Pyramids'],['1512058564366-18510be2db19','Koshari'],['1539768942893-daf53e448371','The Nile'],['1503177119275-0aa32b3a9368','Ancient Temples']],history:'3,000 years of pharaonic civilization, Alexander\'s Alexandria, Islamic Cairo and modern Egypt — the Nile has witnessed it all.',timeline:[['c. 3100 BCE','Upper  & Lower Egypt united'],['c. 2560 BCE','Great Pyramid'],['332 BCE','Alexandria'],['1922','Tutankhamun\'s tomb discovered']],food:'Koshari is Egypt\'s national street food — rice, pasta, lentils, crispy onions and spicy tomato sauce.',dishes:[['1512058564366-18510be2db19','Koshari','Rice + pasta + lentils + dakka sauce'],['1512058564366-18510be2db19','Ful Medames','Slow-cooked fava beans, a breakfast staple'],['1601050690597-df0568f70950','Taameya','Egyptian falafel, made from fava beans']],fashion:'Galabeya, modern modest Cairo fashion,  and colourful Nubian embroidery.',fashionImgs:[['1503177119275-0aa32b3a9368','Nubian Patterns'],['1539768942893-daf53e448371','Nile Life']],festivals:[['Sham El-Nessim','Spring picnic — a 4,500-year-old tradition'],['Abu Simbel Sun Festival','Twice a year the sun lights up the statue'],['Ramadan Cairo','Fawanees (lanterns) and all-night celebrations']],festImgs:[['1503177119275-0aa32b3a9368','Temple Festival'],['1524686975162-f6fb4d39759c','Giza Nights']],landmarks:'Giza Pyramids, Luxor  & Karnak, Valley of the Kings, Abu Simbel and Nile felucca rides.',landImgs:[['1524686975162-f6fb4d39759c','Giza'],['1503177119275-0aa32b3a9368','Luxor Temples']],phrases:[['Hello','Ahlan','ah-lan'],['Thank you','Shukran','shook-ran'],['Please','Min fadlak','min fad-lak'],['Delicious!','Lazeez!','la-zeez']],dos:['Bargain at the bazaar','Keep small notes (for  baksheesh)','Dress modestly at mosques'],donts:[ "Don't climb the pyramids without a permit ", "Don't touch ancient artifacts "],facts:['The Great Pyramid was the tallest building in the world for 3,800 years.','Ancient Egyptians invented the 365-day calendar.','Cairo is the largest city in Africa.']}
];
const LANGS=[['en','English','en-US'],['ur','Urdu','ur-PK'],['ar','Arabic','ar-SA'],['fr','French','fr-FR'],['it','Italian','it-IT'],['tr','Turkish','tr-TR'],['ja','Japanese','ja-JP'],['hi','Hindi','hi-IN'],['es','Spanish','es-ES']];
const langVoice=c=>(LANGS.find(l=>l[0]===c)||[])[2]||'en-US';
const TRIVIA=[
['Which country is famous for the Hanami cherry-blossom festival?',['China','Japan','Korea','Vietnam'],1],
['Tagine is a slow-cooked dish from which country?',['Spain','Morocco','Greece','Iran'],1],
['Where is the Badshahi Mosque?',['Delhi','Istanbul','Lahore','Cairo'],2],
['In which country is the Venice Carnival held?',['France','Italy','Portugal','Austria'],1],
['Koshari is the national street food of which country?',['Egypt','Lebanon','Tunisia','Jordan'],0],
['Where are the balloons of Cappadocia?',['Türkiye','Georgia','Armenia','Azerbaijan'],0],
['What is the main ingredient of sushi?',['Noodles','Vinegared rice','Tofu','Seaweed'],1],
['In which city is the Taj Mahal?',['Jaipur','Agra','Lucknow','Bhopal'],1],
['"Merhaba" is a greeting in which language?',['Arabic','Turkish','Persian','Urdu'],1],
['In which country is the Karakoram Highway?',['Nepal','India','Pakistan','Bhutan'],2],
['Al Quaraouiyine — the oldest university in the world — is in?',['Fez, Morocco','Cairo','Baghdad','Cordoba'],0],
['The kimono is the traditional dress of which culture?',['Korean','Chinese','Japanese','Thai'],2]
];
const MOODS={
peaceful:['japan','Find peace in Kyoto\'s bamboo forests and temple gardens.'],
adventurous:['morocco','Go on a camel safari through the golden dunes of the Sahara.'],
romantic:['france','A walk along the Seine and a candle-lit Parisian dinner.'],
festive:['india','The colours of Holi and the lamps of Diwali — pure joy.'],
curious:['egypt','The mysteries of the pharaohs and 4,500-year-old temples.'],
hungry:['pakistan','The food streets of Lahore: biryani, nihari, chapli kebab.']
};
const WOD=[
['Sukoon','su-koon','Urdu','A peace that comes after noise — inner stillness.','"A little sukoon with chai. "','ur-PK'],
['Ikigai','ee-kee-guy','Japanese','Your reason for being — the reason you get up in the morning.','"Find your ikigai and work feels lighter. "','ja-JP'],
['Sprezzatura','spret-tsa-too-ra','Italian','The art of making effort look effortless.','"His style was pure sprezzatura. "','it-IT'],
['Baraka','ba-ra-ka','Arabic','Blessing — happiness hidden in small things.','"There is baraka in sharing food. "','ar-SA'],
['Flâneur','fla-nur','French','A person who wanders the city without a purpose.','"Be a flâneur in Paris for a day. "','fr-FR'],
['Meraki','me-ra-kee','Greek','Putting your soul into your work.','"She cooked with meraki. "','en-US'],
['Jugaad','ju-gaard','Hindi','A creative solution with limited resources.','"That fix was total jugaad. "','hi-IN'],
['Keyif','kay-eef','Turkish','The joy of spending time in comfort.','"Sunday tea is pure keyif. "','tr-TR']
];
const QUOTES=[
['The world is a book, and those who do not travel read only one page.','Saint Augustine'],
['Culture is the widening of the mind and of the spirit.','Jawaharlal Nehru'],
['A people without knowledge of their past is like a tree without roots.','Marcus Garvey'],
['Food is our common ground, a universal experience.','James Beard'],
['Language is the road map of a culture.','Rita Mae Brown']
];
const FEST_CAL=[
['Hanami','japan',3,25,'Picnics under cherry blossoms','1522383225653-ed111181a951'],
['Holi','india',3,14,'Festival of colours','1514222134-b57cbb8ce073'],
['Bastille Day','france',7,14,'Fireworks and parade in Paris','1502602898657-3e91760cbb34'],
['Rose Festival','morocco',5,10,'Celebration of the rose harvest','1518709268805-4e9042af9f23'],
['Basant','pakistan',2,15,'Kites, yellow outfits, music','1533106497176-45ae19e68ba2'],
['Sham El-Nessim','egypt',4,21,'4,500-year-old spring picnic','1539768942893-daf53e448371'],
['Obon','japan',8,13,'Lanterns and ancestor remembrance','1490806843957-31f4c9a91c65'],
['Carnevale','italy',2,20,'Masks and canals of Venice','1523906834658-6e24ef2386f9']
];
const EXPERIENCES=[
['Food Trails','pakistan','food','fa-utensils','1631515243349-e0cb75fb8d3a'],
['Festival Nights','india','festivals','fa-masks-theater','1514222134-b57cbb8ce073'],
['Ancient Wonders','egypt','history','fa-landmark','1524686975162-f6fb4d39759c'],
['Textiles & Craft','morocco','fashion','fa-shirt','1548013146-72479768bada'],
['Sacred Spaces','japan','landmarks','fa-torii-gate','1545569341-9eb8b30979d9'],
['Café Culture','france','food','fa-mug-hot','1555507036-ab1f4038808a']
];
const PIN_POS={pakistan:[63,36],japan:[86,33],italy:[52,29],morocco:[45,38],france:[49,25],india:[68,42],turkey:[56,31],egypt:[54,41]};
const PB=['Hello','Thank you','Please','Goodbye','Delicious','Welcome'];
const PB_DATA={
Hello:{pakistan:'Assalam-o-Alaikum',japan:'Konnichiwa',italy:'Ciao',morocco:'Salam Alaykum',france:'Bonjour',india:'Namaste',turkey:'Merhaba',egypt:'Ahlan'},
'Thank you':{pakistan:'Shukriya',japan:'Arigatō',italy:'Grazie',morocco:'Shukran',france:'Merci',india:'Dhanyavaad',turkey:'Teşekkürler',egypt:'Shukran'},
Please:{pakistan:'Baraye meherbani',japan:'Onegaishimasu',italy:'Per favore',morocco:'Afak',france:"S'il vous plaît",india:'Kripya',turkey:'Lütfen',egypt:'Min fadlak'},
Goodbye:{pakistan:'Allah Hafiz',japan:'Sayōnara',italy:'Arrivederci',morocco:'Bslama',france:'Au revoir',india:'Alvida',turkey:'Hoşça kal',egypt:"Ma'a salama"},
Delicious:{pakistan:'Mazedaar',japan:'Oishii',italy:'Buonissimo',morocco:'Bnin',france:'Délicieux',india:'Swadisht',turkey:'Lezzetli',egypt:'Lazeez'},
Welcome:{pakistan:'Khush aamdeed',japan:'Yōkoso',italy:'Benvenuto',morocco:'Marhaban',france:'Bienvenue',india:'Swagat',turkey:'Hoş geldiniz',egypt:'Ahlan wa sahlan'}
};
const ACTS=['Food tour','Museum & history','Festival / event','Local market','Landmark visit','Language practice','Photo walk'];

/* =========================================================
3D GALLERY
========================================================= */
let galIdx=0;
function renderGallery(){
const items=COUNTRIES.flatMap(c=>c.gallery.map(g=>({id:g[0],label:g[1],sub:c.name}))).slice(0,12);
$('#g3Stage').innerHTML=items.map(g=>`<figure class="g3-card"><img src="${U(g.id,700)}" alt="${g.label}"><div class="cap"><small>${g.sub}</small><h3>${g.label}</h3></div></figure>`).join('');
$('#g3Dots').innerHTML=items.map((_,i)=>`<button class="dot${i===0?' active':''}" aria-label="Slide ${i+1}"></button>`).join('');
updateGallery();
setInterval(()=>{galIdx=(galIdx+1)%items.length;updateGallery();},4600);
$$('#g3Dots .dot').forEach((d,i)=>d.onclick=()=>{galIdx=i;updateGallery();});
$('#g3Prev').onclick=()=>{galIdx=(galIdx-1+items.length)%items.length;updateGallery();};
$('#g3Next').onclick=()=>{galIdx=(galIdx+1)%items.length;updateGallery();};
}
function updateGallery(){
const items=COUNTRIES.flatMap(c=>c.gallery.map(g=>({id:g[0],label:g[1],sub:c.name}))).slice(0,12);
$$('.g3-card').forEach((c,k)=>{
let p=k-galIdx;const n=items.length;
if(p>n/2)p-=n;if(p<-n/2)p+=n;
const d=Math.abs(p);
c.style.transform=`translateX(${p*78}%) translateZ(${-d*170}px) rotateY(${p*-26}deg) scale(${1-d*.1})`;
c.style.opacity=d>2?0:1;c.style.zIndex=String(50-d);
});
$$('#g3Dots .dot').forEach((d,i)=>d.classList.toggle('active',i===galIdx));
}

/* =========================================================
TICKER + PARTICLES
========================================================= */
$('#tickerTrack').textContent=COUNTRIES.map(c=>`${c.flag} ${c.name.toUpperCase()}`).join('  ✦  ')+'  ✦  '+COUNTRIES.map(c=>`${c.flag} ${c.name.toUpperCase()}`).join('  ✦  ')+'  ✦  ';
(function(){const p=$('#particles');let h='';for(let k=0;k<26;k++){h+=`<i style="left:${Math.random()*100}%;animation-duration:${9+Math.random()*12}s;animation-delay:${-Math.random()*15}s;transform:scale(${.4+Math.random()})"></i>`;}p.innerHTML=h;})();

/* =========================================================
MAP PINS
========================================================= */
$('#mapPins').innerHTML=COUNTRIES.map(c=>{const p=PIN_POS[c.id];
return `<button class="pin" style="left:${p[0]}%;top:${p[1]}%" data-open="${c.id}" aria-label="${c.name}"><i class="fas fa-location-dot"></i><span>${c.flag} ${c.name}</span></button>`;}).join('');
$('#mapPins').onclick=e=>{const b=e.target.closest('[data-open]');if(b)openCountry(b.dataset.open);};

/* =========================================================
CALENDAR
========================================================= */
function nextDate(m,d){const now=new Date();let y=now.getFullYear();let t=new Date(y,m-1,d);if(t<new Date(now.toDateString()))t=new Date(y+1,m-1,d);return t;}
$('#calendarGrid').innerHTML=FEST_CAL.map(f=>({f,t:nextDate(f[2],f[3])}))
.sort((a,b)=>a.t-b.t).map(({f,t})=>{
const days=Math.ceil((t-new Date(new Date().toDateString()))/864e5);
const c=COUNTRIES.find(x=>x.id===f[1]);
return `<article class="cal-card reveal" data-open="${f[1]}"><figure class="shot"><img src="${U(f[5])}" alt="${f[0]}" loading="lazy"><figcaption>${f[0]}</figcaption></figure><div class="cal-body"><div class="cal-when"><span>${t.toLocaleDateString('en',{month:'short',day:'numeric'})} · ${c.flag} ${c.name}</span><span class="cal-count">${days===0?'Today!':days+' days'}</span></div><h3>${f[0]}</h3><p>${f[4]}</p></div></article>`;}).join('');
$('#calendarGrid').onclick=e=>{const c=e.target.closest('[data-open]');if(c&&!e.target.closest('.shot img'))openCountry(c.dataset.open,'festivals');};

/* =========================================================
EXPERIENCES
========================================================= */
$('#expGrid').innerHTML=EXPERIENCES.map(x=>`<article class="exp-card reveal" data-open="${x[1]}" data-sec="${x[2]}"><img src="${U(x[4],700)}" alt="${x[0]}" loading="lazy"><div class="ov"><i class="fas ${x[3]}"></i><small>${COUNTRIES.find(c=>c.id===x[1]).name}</small><h3>${x[0]}</h3></div></article>`).join('');
$('#expGrid').onclick=e=>{const c=e.target.closest('[data-open]');if(c)openCountry(c.dataset.open,c.dataset.sec);};

/* =========================================================
EXPLORE GRID + FAVOURITES
========================================================= */
let favs=JSON.parse(localStorage.getItem('cc_favs')||'[]');
let filter='all';
function renderGrid(){
const q=$('#searchInput').value.trim().toLowerCase();
const list=COUNTRIES.filter(c=>{
const okF=filter==='all'||c.region===filter;
const hay=[c.name,c.region,c.tagline,c.food,c.festivals.map(f=>f[0]).join(' '),c.dishes.map(d=>d[1]).join(' ')].join(' ').toLowerCase();
return okF&&(!q||hay.includes(q));
});
$('#countriesGrid').innerHTML=list.length?list.map(c=>`
<article class="country-card reveal" data-id="${c.id}">
 <div class="card-img-wrap">
 <img src="${U(c.hero,800)}" alt="${c.heroLabel}" loading="lazy">
 <span class="card-flag">${c.flag}</span>
 <button class="card-fav ${favs.includes(c.id)?'active':''}" data-fav="${c.id}" aria-label="Save ${c.name}"><i class="fa${favs.includes(c.id)?'s':'r'} fa-heart"></i></button>
 </div>
 <div class="card-body">
 <div class="card-region">${c.region}</div>
 <h3 class="card-title">${c.name}</h3>
 <p class="card-desc">${c.tagline}</p>
 <div class="card-meta"><span>🏛️ ${c.capital}</span><span>🗣️ ${c.language}</span><span>📅 ${c.best}</span></div>
 <button class="mini-btn" data-open="${c.id}">View 8 Sections <i class="fas fa-arrow-right"></i></button>
 </div>
 </article>`).join(''):`<div class="empty"><h3>No culture found</h3><p>Try another name — or set the filter to "All".</p></div>`;
observe();
}
$('#countriesGrid').addEventListener('click',e=>{
const f=e.target.closest('[data-fav]');
if(f){e.stopPropagation();toggleFav(f.dataset.fav);return;}
const o=e.target.closest('[data-open]')||e.target.closest('.country-card');
if(o)openCountry(o.dataset.open||o.dataset.id);
});

// ✅ UPDATED: toggleFav اب Python backend کو بھی data بھیجے گا
function toggleFav(id){
favs=favs.includes(id)?favs.filter(x=>x!==id):[...favs,id];
localStorage.setItem('cc_favs',JSON.stringify(favs));
renderGrid();renderFavs();
toast(favs.includes(id)?'Saved to favourites ❤️':'Removed from favourites');

// ✅ NEW: Send to Python backend for CSV storage
fetch('http://localhost:5000/api/favorites', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({ user_id: 'guest_user', country_id: id, saved: favs.includes(id) })
}).catch(err => console.log('Backend save failed:', err));
}

function renderFavs(){
$('#favBadge').textContent=favs.length;
$('#favBody').innerHTML=favs.length?favs.map(id=>{const c=COUNTRIES.find(x=>x.id===id);return`
 <div class="fav-item" data-open="${c.id}">
 <img src="${U(c.hero,200)}" alt="${c.name}">
 <div><b>${c.flag} ${c.name}</b><small>${c.region} · ${c.capital}</small></div>
 <button class="icon-btn" data-fav="${c.id}" style="margin-left:auto" aria-label="Remove"><i class="fas fa-times"></i></button>
 </div>`;}).join(''):`<p style="color:var(--muted);text-align:center;padding:2rem 0">Nothing saved yet.<br>Tap ❤️ on any card.</p>`;
}
$('#favBody').addEventListener('click',e=>{
const rm=e.target.closest('[data-fav]');if(rm){toggleFav(rm.dataset.fav);return;}
const it=e.target.closest('[data-open]');if(it){closeDrawer();openCountry(it.dataset.open);}
});
$('#filterGroup').addEventListener('click',e=>{const b=e.target.closest('.filter-btn');if(!b)return;
$$('.filter-btn').forEach(x=>x.classList.remove('active'));b.classList.add('active');filter=b.dataset.filter;renderGrid();});
$('#searchInput').addEventListener('input',renderGrid);

/* =========================================================
COUNTRY MODAL — 8 SECTIONS
========================================================= */
const SEC_META=[
['history','fa-landmark','History & Heritage','01'],
['food','fa-utensils','Food & Cuisine','02'],
['fashion','fa-shirt','Fashion & Textiles','03'],
['festivals','fa-masks-theater','Festivals & Celebrations','04'],
['landmarks','fa-mountain-sun','Landmarks & Places','05'],
['language','fa-language','Language & Phrases','06'],
['etiquette','fa-handshake','Etiquette · Do & Don\'t','07'],
['facts','fa-lightbulb','Fun Facts & Wonders','08']
];
function secHead(key){const m=SEC_META.find(s=>s[0]===key);
return `<div class="cm-sec-head"><div class="ic"><i class="fas ${m[1]}"></i></div><div><small>Section ${m[3]}</small><h3>${m[2]}</h3></div></div>`;}
function openCountry(id,jump){
const c=COUNTRIES.find(x=>x.id===id);if(!c)return;
const html=`
<div class="cm-hero">
 <img src="${U(c.hero,1400)}" alt="${c.heroLabel}">
 <div class="ov"></div>
 <div class="txt"><small>${c.region} · ${c.tagline}</small><h2>${c.flag} ${c.name}</h2></div>
 </div>
 <div class="cm-facts">
${[['Capital',c.capital],['Language',c.language],['Currency',c.currency],['Population',c.population],['Best time',c.best]].map(f=>`<div class="cm-fact"><small>${f[0]}</small><b>${f[1]}</b></div>`).join('')}
 </div>
 <div class="cm-tabs" id="cmTabs">
 <button class="active" data-go="gallery">Gallery</button>
${SEC_META.map(s=>`<button data-go="${s[0]}">${s[2].split(' ')[0]}</button>`).join('')}
 </div>
 <div class="cm-body">
 <section class="cm-sec" id="sec-gallery">
 <div class="cm-sec-head"><div class="ic"><i class="fas fa-images"></i></div><div><small>Gallery</small><h3>${c.name} in Pictures</h3></div></div>
 <p class="lead">${c.tagline}. Click any photo for a full-screen view.</p>
 <div class="cm-shots">${c.gallery.map(g=>`<figure class="shot"><img src="${U(g[0])}" alt="${g[1]}" loading="lazy"><figcaption>${g[1]}</figcaption></figure>`).join('')}</div>
 </section>
 <section class="cm-sec" id="sec-history">${secHead('history')}
 <p class="lead">${c.history}</p>
 <div class="timeline">${c.timeline.map(t=>`<div class="tl"><b>${t[0]}</b><span>${t[1]}</span></div>`).join('')}</div>
 </section>
 <section class="cm-sec" id="sec-food">${secHead('food')}
 <p class="lead">${c.food}</p>
 <div class="dish-grid">${c.dishes.map(d=>`<div class="dish"><figure class="shot"><img src="${U(d[0])}" alt="${d[1]}" loading="lazy"><figcaption>${d[1]}</figcaption></figure><div class="db"><b>${d[1]}</b><p>${d[2]}</p></div></div>`).join('')}</div>
 </section>
 <section class="cm-sec" id="sec-fashion">${secHead('fashion')}
 <p class="lead">${c.fashion}</p>
 <div class="cm-shots">${c.fashionImgs.map(g=>`<figure class="shot"><img src="${U(g[0])}" alt="${g[1]}" loading="lazy"><figcaption>${g[1]}</figcaption></figure>`).join('')}</div>
 </section>
 <section class="cm-sec" id="sec-festivals">${secHead('festivals')}
 <p class="lead">These celebrations bring communities together — plan your trip around them.</p>
 <div class="list-grid">${c.festivals.map(f=>`<div class="li"><b>${f[0]}</b><span>${f[1]}</span></div>`).join('')}</div>
 <div class="cm-shots" style="margin-top:1rem">${c.festImgs.map(g=>`<figure class="shot"><img src="${U(g[0])}" alt="${g[1]}" loading="lazy"><figcaption>${g[1]}</figcaption></figure>`).join('')}</div>
 </section>
 <section class="cm-sec" id="sec-landmarks">${secHead('landmarks')}
 <p class="lead">${c.landmarks}</p>
 <div class="cm-shots">${c.landImgs.map(g=>`<figure class="shot"><img src="${U(g[0])}" alt="${g[1]}" loading="lazy"><figcaption>${g[1]}</figcaption></figure>`).join('')}</div>
 </section>
 <section class="cm-sec" id="sec-language">${secHead('language')}
 <p class="lead">Official language: <b>${c.language}</b>. Tap 🔊 to hear the native accent.</p>
${c.phrases.map(p=>`<div class="phrase-row"><div><div class="en">${p[0]}</div><div class="lo">${p[1]}</div><div class="en" style="font-style:italic">${p[2]}</div></div><button class="icon-btn" data-say="${p[1].replace(/"/g,'')}" data-lang="${c.langCode}" aria-label="Play"><i class="fas fa-volume-up"></i></button></div>`).join('')}
 </section>
 <section class="cm-sec" id="sec-etiquette">${secHead('etiquette')}
 <p class="lead">A little respect goes a long way.</p>
 <div class="do-dont">
 <div class="dd good"><h4><i class="fas fa-circle-check"></i> Do</h4><ul>${c.dos.map(d=>`<li>${d}</li>`).join('')}</ul></div>
 <div class="dd bad"><h4><i class="fas fa-circle-xmark"></i> Don't</h4><ul>${c.donts.map(d=>`<li>${d}</li>`).join('')}</ul></div>
 </div>
 </section>
 <section class="cm-sec" id="sec-facts">${secHead('facts')}
 <div class="list-grid">${c.facts.map((f,k)=>`<div class="li"><b>Fact ${k+1}</b><span>${f}</span></div>`).join('')}</div>
 <div style="display:flex;gap:.7rem;flex-wrap:wrap;margin-top:1.6rem">
 <button class="mini-btn" data-fav="${c.id}"><i class="fas fa-heart"></i> ${favs.includes(c.id)?'Saved':'Save culture'}</button>
 <button class="mini-btn" data-plan="${c.id}"><i class="fas fa-route"></i> Add to itinerary</button>
 <button class="mini-btn" data-read="${c.id}"><i class="fas fa-volume-up"></i> Read overview</button>
 </div>
 </section>
 </div>`;
$('#modalContent').innerHTML=html;
$('#countryModal').classList.add('active');
document.body.style.overflow='hidden';
$('#countryModal').scrollTop=0;
$('#cmTabs').addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(!b)return;
$$('#cmTabs button').forEach(x=>x.classList.remove('active'));b.classList.add('active');
$('#sec-'+b.dataset.go).scrollIntoView({behavior:'smooth',block:'start'});});
if(jump)setTimeout(()=>$('#sec-'+jump)?.scrollIntoView({behavior:'smooth',block:'start'}),350);
}
$('#modalContent').addEventListener('click',e=>{
const s=e.target.closest('[data-say]');if(s){speak(s.dataset.say,s.dataset.lang);return;}
const f=e.target.closest('[data-fav]');if(f){toggleFav(f.dataset.fav);f.innerHTML=`<i class="fas fa-heart"></i> ${favs.includes(f.dataset.fav)?'Saved':'Save culture'}`;return;}
const p=e.target.closest('[data-plan]');if(p){closeModals();addDay(p.dataset.plan);$('#itinerary').scrollIntoView({behavior:'smooth'});return;}
const r=e.target.closest('[data-read]');if(r){const c=COUNTRIES.find(x=>x.id===r.dataset.read);speak(`${c.name}. ${c.tagline}. ${c.history}`,'en-US');}
});
function closeModals(){$$('.overlay-modal').forEach(m=>m.classList.remove('active'));document.body.style.overflow='';}
$('#modalClose').onclick=closeModals;
$('#cmpClose').onclick=closeModals;
$('#countryModal').onclick=e=>{if(e.target.id==='countryModal')closeModals();};
$('#compareModal').onclick=e=>{if(e.target.id==='compareModal')closeModals();};
$('#helpModal').onclick=e=>{if(e.target.id==='helpModal')closeModals();};

/* =========================================================
LIGHTBOX
========================================================= */
document.addEventListener('click',e=>{
const im=e.target.closest('.shot img, .g3-card img, .dish img');
if(im&&!e.target.closest('.card-fav')){
$('#lightboxImg').src=im.src;
$('#lightboxImg').alt=im.alt||'';
$('#lightbox').classList.add('active');
}
});
$('#lightboxClose').onclick=()=>$('#lightbox').classList.remove('active');
$('#lightbox').onclick=e=>{if(e.target.id==='lightbox')$('#lightbox').classList.remove('active');};

/* =========================================================
SPEECH (accent-aware)
========================================================= */
let voices=[];
function loadVoices() {
voices=window.speechSynthesis?speechSynthesis.getVoices():[];
const tgt=$('#transTarget').value;fillVoices(tgt);
}
function fillVoices(code){
const tag=langVoice(code),base=code;
const list=voices.filter(v=>v.lang.toLowerCase().startsWith(base)||v.lang.toLowerCase().startsWith(tag.split('-')[0]));
const opts=(list.length?list:voices).map(v=>`<option value="${v.name}">${v.name} · ${v.lang}</option>`).join('');
$('#voiceSelect').innerHTML=`<option value="">Auto (best accent)</option>`+opts;
}
if('speechSynthesis' in window){speechSynthesis.onvoiceschanged=loadVoices;}
function pickVoice(tag){
const chosen=$('#voiceSelect').value;
if(chosen){const v=voices.find(v=>v.name===chosen);if(v)return v;}
const exact=voices.find(v=>v.lang.replace('_','-').toLowerCase()===tag.toLowerCase());
return exact||voices.find(v=>v.lang.toLowerCase().startsWith(tag.split('-')[0]))||null;
}
function speak(text,tag='en-US'){
if(!('speechSynthesis' in window)){toast('Audio not supported in this browser');return;}
if(!text)return;
speechSynthesis.cancel();
const u=new SpeechSynthesisUtterance(text);
const v=pickVoice(tag);if(v)u.voice=v;u.lang=tag;
u.rate=parseFloat($('#rateRange').value||.95);u.pitch=1;
u.onend=()=>$('#audioBtn').classList.remove('speaking');
$('#audioBtn').classList.add('speaking');
speechSynthesis.speak(u);
toast('Playing audio 🔊');
}
$('#rateRange').oninput=e=>$('#rateVal').textContent=e.target.value;

/* =========================================================
TRANSLATOR
========================================================= */
$('#transSource').innerHTML=LANGS.map(l=>`<option value="${l[0]}">${l[1]}</option>`).join('');
$('#transTarget').innerHTML=LANGS.map(l=>`<option value="${l[0]}" ${l[0]==='ur'?'selected':''}>${l[1]}</option>`).join('');
$('#transTarget').onchange=e=>fillVoices(e.target.value);
$('#swapLang').onclick=()=>{const a=$('#transSource'),b=$('#transTarget');[a.value,b.value]=[b.value,a.value];fillVoices(b.value);};
$('#quickWords').innerHTML=['Hello','Thank you','Where is the market?','This is delicious!','How much is this?'].map(w=>`<button>${w}</button>`).join('');
$('#quickWords').onclick=e=>{if(e.target.tagName==='BUTTON'){$('#transInput').value=e.target.textContent;doTranslate();}};
async function doTranslate(){
const text=$('#transInput').value.trim(), s=$('#transSource').value, t=$('#transTarget').value, out=$('#transText');
if(!text) { out.textContent='Type something first...'; return; }
if(s===t) { out.textContent='Both languages are the same.'; return; }
out.textContent='Translating via Backend...';
$('#transBtn').disabled=true;
try{
const response = await fetch('http://localhost:5000/api/translate', {
method: 'POST',
headers: {'Content-Type': 'application/json'},
body: JSON.stringify({text, source: s, target: t})
});
const data = await response.json();
if(data.success){
  out.textContent = data.translated;
  speak(data.translated, langVoice(t));
} else {
  out.textContent = 'Translation failed';
}
}catch(err){
out.textContent='Backend offline! Server chalana mat bhoolna.';
} finally {
$('#transBtn').disabled=false;
}
}
$('#transBtn').onclick=doTranslate;
$('#speakBtn').onclick=()=>speak($('#transText').textContent,langVoice($('#transTarget').value));
$('#speakInput').onclick=()=>speak($('#transInput').value,langVoice($('#transSource').value));
$('#copyBtn').onclick=async()=>{try{await navigator.clipboard.writeText($('#transText').textContent);toast('Copied ✓');}catch{toast('Could not copy');}};
$('#transInput').addEventListener('keydown',e=>{if(e.key==='Enter'&&(e.ctrlKey||e.metaKey))doTranslate();});

/* =========================================================
PHRASEBOOK
========================================================= */
let pbIdx=0;
function renderPB(){
const w=PB[pbIdx];$('#transWord').textContent=w;
$('#transGrid').innerHTML=COUNTRIES.map(c=>`
<div class="phrase"><small>${c.flag} ${c.name}</small><div class="loc">${PB_DATA[w][c.id]}</div>
 <div style="display:flex;justify-content:space-between;align-items:center;margin-top:.5rem">
 <span class="pron">${c.language}</span>
 <button class="icon-btn" data-say="${PB_DATA[w][c.id]}" data-lang="${c.langCode}" aria-label="Play"><i class="fas fa-volume-up"></i></button>
 </div></div>`).join('');
$('#transNav').innerHTML=PB.map((x,k)=>`<button class="${k===pbIdx?'active':''}" data-pb="${k}">${x}</button>`).join('');
}
$('#transNav').onclick=e=>{const b=e.target.closest('[data-pb]');if(b){pbIdx=+b.dataset.pb;renderPB();}};
$('#transGrid').onclick=e=>{const b=e.target.closest('[data-say]');if(b)speak(b.dataset.say,b.dataset.lang);};
renderPB();

/* =========================================================
TRIVIA
========================================================= */
let pool=[],qi=0,score=0,locked=false;
function shuffle(a){return a.map(v=>[Math.random(),v]).sort((x,y)=>x[0]-y[0]).map(v=>v[1]);}
function startTrivia(){pool=shuffle(TRIVIA).slice(0,10);qi=0;score=0;$('#triviaScore').textContent=0;$('#triviaNext').textContent='Next Question →';loadQ();}
function loadQ(){
locked=false;const q=pool[qi];
$('#triviaCounter').textContent=`Question ${qi+1} of ${pool.length}`;
$('#triviaBar').style.width=((qi)/pool.length*100)+'%';
$('#triviaQ').textContent=q[0];
$('#triviaOpts').innerHTML=q[1].map((o,k)=>`<button class="trivia-opt" data-k="${k}"><b style="color:var(--gold)">${k+1}.</b> ${o}</button>`).join('');
}
$('#triviaOpts').onclick=e=>{
const b=e.target.closest('.trivia-opt');if(!b||locked)return;locked=true;
const q=pool[qi],k=+b.dataset.k,opts=$$('.trivia-opt');
opts[q[2]].classList.add('correct');
if(k===q[2]){score+=10;$('#triviaScore').textContent=score;toast('Correct! +10 🎉');}
else{b.classList.add('wrong');toast('Correct answer highlighted ✓');}
$('#triviaBar').style.width=((qi+1)/pool.length*100)+'%';
};

// ✅ UPDATED: Trivia ختم ہونے پر score Python backend کو بھیجے گا
$('#triviaNext').onclick=()=>{
if(qi===pool.length-1){
    toast(`Quiz complete! Score ${score}/${pool.length*10}`);
    
    // ✅ NEW: Send score to Python backend for CSV storage
    fetch('http://localhost:5000/api/trivia', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({ user_id: 'guest_user', score: score })
    }).catch(err => console.log('Backend save failed:', err));
    
    startTrivia();
    return;
}
qi++;loadQ();
};

document.addEventListener('keydown',e=>{
if($('#trivia').getBoundingClientRect().top<200 && $('#trivia').getBoundingClientRect().bottom>200){
const n=parseInt(e.key);if(n>=1 && n<=4)$$('.trivia-opt')[n-1]?.click();
}
});
startTrivia();

/* =========================================================
MOOD
========================================================= */
function pickMood(el){
$$('.mood-opt').forEach(x=>x.classList.remove('sel'));el.classList.add('sel');
const m=MOODS[el.dataset.mood],c=COUNTRIES.find(x=>x.id===m[0]);
$('#moodCountry').textContent=`${c.flag} ${c.name}`;
$('#moodDesc').textContent=m[1];
$('#moodResult').classList.add('show');
$('#moodExplore').dataset.id=c.id;
fetch('http://localhost:5000/api/mood', {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({user_id:'guest_user', mood:el.dataset.mood, country:c.id})}).catch(err => console.log('Backend save failed:', err));
}
$('#moodOpts').onclick=e=>{const o=e.target.closest('.mood-opt');if(o)pickMood(o);};
$('#moodOpts').onkeydown=e=>{if(e.key==='Enter'||e.key===' '){const o=e.target.closest('.mood-opt');if(o){e.preventDefault();pickMood(o);}}};
$('#moodExplore').onclick=e=>openCountry(e.currentTarget.dataset.id);

/* =========================================================
ITINERARY
========================================================= */
function dayRow(country='',act=''){
const div=document.createElement('div');div.className='itin-day';
div.innerHTML=`<b>Day</b> <select class="field ic-c"><option value="">Select a country…</option>${COUNTRIES.map(c=>`<option value="${c.id}" ${c.id===country?'selected':''}>${c.flag} ${c.name}</option>`).join('')}</select> <select class="field ic-a"><option value="">Activity…</option>${ACTS.map(a=>`<option ${a===act?'selected':''}>${a}</option>`).join('')}</select> <button class="icon-btn ic-x" aria-label="Remove"><i class="fas fa-trash"></i></button>`;
div.querySelector('.ic-x').onclick=()=>{div.remove();numberDays();};
return div;
}
function numberDays(){$$('#itinDays .itin-day').forEach((d,k)=>d.querySelector('b').textContent='Day '+(k+1));summary();}
function addDay(c=''){if($('#itinDays').children.length>=14){toast('Max 14 days');return;}$('#itinDays').appendChild(dayRow(c));numberDays();}
function summary(){
const rows=$$('#itinDays .itin-day');
const set=new Set(rows.map(r=>r.querySelector('.ic-c').value).filter(Boolean));
$('#itinSummary').textContent=`${rows.length} day(s) · ${set.size} culture(s)${set.size?' — '+[...set].map(id=>COUNTRIES.find(c=>c.id===id).name).join(', '):''}`;
}
$('#itinDays').addEventListener('change',summary);
$('#itinAdd').onclick=()=>addDay();

// ✅ UPDATED: Itinerary save Python backend کو بھی data بھیجے گا
$('#itinSave').onclick=()=>{
const data=$$('#itinDays .itin-day').map(r=>({c:r.querySelector('.ic-c').value,a:r.querySelector('.ic-a').value}));
localStorage.setItem('cc_trip',JSON.stringify(data));
toast('Trip saved 💾');

// ✅ NEW: Send itinerary to Python backend for CSV storage
fetch('http://localhost:5000/api/itinerary', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({ user_id: 'guest_user', itinerary: data })
}).catch(err => console.log('Backend save failed:', err));
};

$('#itinClear').onclick=()=>{$('#itinDays').innerHTML='';localStorage.removeItem('cc_trip');addDay();toast('Itinerary cleared');};
$('#itinShare').onclick=async()=>{
const txt=$$('#itinDays .itin-day').map((r,k)=>{
const c=COUNTRIES.find(x=>x.id===r.querySelector('.ic-c').value);
return `Day ${k+1}: ${c?c.name:'—'} · ${r.querySelector('.ic-a').value||'—'}`;}).join('\n');
const full='My Culture Code trip 🌍\n'+txt;
try{if(navigator.share){await navigator.share({title:'Culture Code trip',text:full});}
else{await navigator.clipboard.writeText(full);toast('Plan copied to clipboard ✓');}}catch{toast('Share cancelled');}
};
(function(){const saved=JSON.parse(localStorage.getItem('cc_trip')||'null');
if(saved && saved.length){saved.forEach(d=>$('#itinDays').appendChild(dayRow(d.c,d.a)));numberDays();}else addDay();})();

/* =========================================================
WORD OF THE DAY + WISDOM
========================================================= */
const wod=WOD[new Date().getDate()%WOD.length];
$('#wodWord').textContent=wod[0];$('#wodPron').textContent='['+wod[1]+']';
$('#wodMeaning').textContent=wod[3];$('#wodExample').textContent=wod[4];$('#wodLang').textContent=wod[2];
$('#wodSpeak').onclick=()=>speak(wod[0]+'. '+wod[3],wod[5]);
let wi=0;
function renderWisdom(){
$('#wisdomText').textContent='"'+QUOTES[wi][0]+'"';$('#wisdomAuthor').textContent='— '+QUOTES[wi][1];
$('#wisdomDots').innerHTML=QUOTES.map((_,k)=>`<button class="dot ${k===wi?'active':''}" data-w="${k}" aria-label="Quote ${k+1}"></button>`).join('');
}
$('#wisdomDots').onclick=e=>{const b=e.target.closest('[data-w]');if(b){wi=+b.dataset.w;renderWisdom();}};
renderWisdom();
setInterval(()=>{wi=(wi+1)%QUOTES.length;renderWisdom();},7000);

/* =========================================================
COMPARE
========================================================= */
$('#cmpA').innerHTML=COUNTRIES.map(c=>`<option value="${c.id}">${c.flag} ${c.name}</option>`).join('');
$('#cmpB').innerHTML=COUNTRIES.map((c,k)=>`<option value="${c.id}" ${k===3?'selected':''}>${c.flag} ${c.name}</option>`).join('');
$('#cmpBtn').onclick=()=>{
const a=COUNTRIES.find(c=>c.id===$('#cmpA').value),b=COUNTRIES.find(c=>c.id===$('#cmpB').value);
if(a.id===b.id){toast('Select two different cultures');return;}
const col=c=>`<div class="cmp-col"><figure class="shot"><img src="${U(c.hero,900)}" alt="${c.heroLabel}" loading="lazy"></figure><div class="cb"><h3>${c.flag} ${c.name}</h3>${[['Capital',c.capital],['Language',c.language],['Currency',c.currency],['Population',c.population],['Best time',c.best],['Signature dish',c.dishes[0][1]],['Big festival',c.festivals[0][0]],['Greeting',c.phrases[0][1]]].map(r=>`<div class="cmp-row"><small>${r[0]}</small><span>${r[1]}</span></div>`).join('')}<button class="mini-btn" data-open="${c.id}" style="margin-top:1rem">Open full profile</button></div></div>`;
$('#compareGrid').innerHTML=col(a)+col(b);
fetch('http://localhost:5000/api/compare', {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({user_id:'guest_user', a:a.id, b:b.id})}).catch(err => console.log('Backend save failed:', err));
$('#compareModal').classList.add('active');document.body.style.overflow='hidden';
};
$('#compareGrid').onclick=e=>{const b=e.target.closest('[data-open]');if(b){closeModals();openCountry(b.dataset.open);}};

/* =========================================================
DRAWER / THEME / HELP / AUDIO PAGE
========================================================= */
function openDrawer(){$('#favDrawer').classList.add('active');$('#drawerOverlay').classList.add('active');}
function closeDrawer(){$('#favDrawer').classList.remove('active');$('#drawerOverlay').classList.remove('active');}
$('#favDrawerBtn').onclick=openDrawer;
$('#favClose').onclick=closeDrawer;
$('#drawerOverlay').onclick=closeDrawer;
const root=document.documentElement;
const savedTheme=localStorage.getItem('cc_theme');if(savedTheme)root.dataset.theme=savedTheme;
function themeIcon(){$('#themeToggle').innerHTML=`<i class="fas fa-${root.dataset.theme==='dark'?'moon':'sun'}"></i>`;}
themeIcon();
$('#themeToggle').onclick=()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';localStorage.setItem('cc_theme',root.dataset.theme);themeIcon();toast(root.dataset.theme==='dark'?'Dark mode':'Light mode');};
$('#helpBtn').onclick=()=>{$('#helpModal').classList.add('active');document.body.style.overflow='hidden';};
if($('#heroTour'))$('#heroTour').onclick=()=>$('#helpBtn').click();
$('#helpClose').onclick=()=>{closeModals();localStorage.setItem('cc_seen','1');};
$('#audioBtn').onclick=()=>{
if(speechSynthesis.speaking){speechSynthesis.cancel();$('#audioBtn').classList.remove('speaking');toast('Audio stopped');return;}
$$('section').forEach(s=>{const d=Math.abs(s.getBoundingClientRect().top-120);if(d<1e9){best=s;}});
var best=document.querySelector('#about');
const txt=(best.innerText||'').replace(/\s+/g,' ').slice(0,1200);
speak(txt,'en-US');
};

/* =========================================================
NAV / SCROLL / REVEAL / COUNTERS
========================================================= */
$('#mobileToggle').onclick=()=>{const n=$('#navLinks');n.classList.toggle('active');$('#mobileToggle').setAttribute('aria-expanded',n.classList.contains('active'));};
$$('#navLinks a').forEach(a=>a.onclick=()=>$('#navLinks').classList.remove('active'));
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;
const t=document.querySelector(a.getAttribute('href'));if(t){e.preventDefault();closeDrawer();t.scrollIntoView({behavior:'smooth'});}});
let io=null;
function observe(){
if(!('IntersectionObserver' in window)){$$('.reveal').forEach(e=>e.classList.add('visible'));return;}
if(!io)io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('visible');io.unobserve(en.target);}}),{threshold:.12});
$$('.reveal:not(.visible)').forEach(e=>io.observe(e));
}
let counted=false;
function counters(){
if(counted)return;const g=$('#statsGrid');if(g.getBoundingClientRect().top>innerHeight-80)return;counted=true;
$$('.stat-num').forEach(el=>{const t=+el.dataset.target;let n=0;const step=t/48;
const id=setInterval(()=>{n+=step;if(n>=t){el.textContent=t+(t>10?'+':'');clearInterval(id);}else el.textContent=Math.ceil(n);},26);});
}
const navSecs=$$('section[id]');
addEventListener('scroll',()=>{
const y=scrollY,h=document.documentElement.scrollHeight-innerHeight;
$('#progressBar').style.width=(y/h*100)+'%';
$('#navbar').classList.toggle('scrolled',y>40);
$('#backToTop').classList.toggle('visible',y>600);
counters();
let cur='';navSecs.forEach(s=>{if(y>=s.offsetTop-140)cur=s.id;});
$$('#navLinks a').forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+cur));
},{passive:true});

/* cursor */
const cd=$('#curDot'),cr=$('#curRing');
addEventListener('mousemove',e=>{cd.style.left=cr.style.left=e.clientX+'px';cd.style.top=cr.style.top=e.clientY+'px';});
document.addEventListener('mouseover',e=>{cr.classList.toggle('hovered',!!e.target.closest('a,button,.country-card,.mood-opt,.exp-card,.shot,.cal-card'));});

/* shortcuts */
addEventListener('keydown',e=>{
if(e.key==='Escape'){closeModals();closeDrawer();$('#lightbox').classList.remove('active');speechSynthesis?.cancel?.();}
if(e.key==='/'&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)){e.preventDefault();$('#searchInput').focus();}
});

/* =========================================================
INIT
========================================================= */
$('#yearNow').textContent=new Date().getFullYear();
renderGallery();
renderGrid();
renderFavs();
observe();
loadVoices();
addEventListener('load',()=>{
setTimeout(()=>{
$('#loader').classList.add('hidden');
if(!localStorage.getItem('cc_seen')){
$('#helpModal').classList.add('active');
document.body.style.overflow='hidden';
localStorage.setItem('cc_seen','1');
}else{
toast('Welcome back to Culture Code 🌍');
}
},900);
});