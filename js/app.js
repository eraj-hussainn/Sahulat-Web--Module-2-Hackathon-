/* ===== Sahulat shared code: layout, language, theme, storage, helpers ===== */

// ---------- Translations (English / Urdu) ----------
var translations = {
  en: {
    nav_home:"Home", nav_services:"Services", nav_providers:"Find Providers", nav_bookings:"My Bookings", get_started:"Get Started",
    hero_pill:"Trusted services across Karachi", hero_title:"Everyday Services, Made Simple.",
    hero_text:"Sahulat connects households with trusted, verified service providers for home repairs, health, bills and education, all in one app.",
    search_ph:"Search a service or provider", search_btn:"Search", popular:"Popular:",
    stat_providers:"Providers", stat_areas:"Areas covered", stat_rating:"Average rating",
    cat_title:"Choose a service", cat_sub:"Pick a category to see providers near you.",
    cat_home:"Home Services", cat_home_d:"Cleaning, electricians, plumbers and AC repair.",
    cat_health:"Health", cat_health_d:"Doctors, home nursing and lab tests at home.",
    cat_bills:"Bills & Top-ups", cat_bills_d:"Pay utility bills and top up your mobile.",
    cat_edu:"Education", cat_edu_d:"Home tutors, Quran teachers and language classes.",
    explore:"View providers", how_title:"How Sahulat works", how_sub:"Three steps from search to service.",
    step1_t:"Search", step1_d:"Find the service you need or browse a category.",
    step2_t:"Choose", step2_d:"Compare ratings, prices and areas, then open a profile.",
    step3_t:"Book", step3_d:"Pick a date and time. Track the booking in My Bookings.",
    why_title:"Why choose Sahulat?", why_sub:"Built for everyday life in Pakistani cities.",
    why1_t:"Verified providers", why1_d:"Look for the verified badge on provider cards.",
    why2_t:"Clear PKR prices", why2_d:"See the starting price before you book.",
    why3_t:"Your area, your time", why3_d:"Filter by area and choose a time slot that suits you.",
    why4_t:"Urdu and English", why4_d:"Switch language anytime with one tap.",
    trusted_title:"Top-rated providers", trusted_sub:"Highest rated on Sahulat right now.", see_all:"See all providers",
    cta_title:"Ready to book your first service?", cta_text:"It takes less than a minute. No account needed.", cta_btn:"Find a provider",
    footer_text:"One app for everyday services in Pakistan.", quick_links:"Quick links", contact:"Contact", rights:"Sahulat. Built for Saylani IT FemHack 2026.",
    find_providers:"Find providers", find_sub:"Filter by service, area, or search by name.",
    f_search:"Search", f_search_ph:"Provider name or service", f_category:"Category", f_area:"Area", f_sort:"Sort by",
    all_categories:"All categories", all_areas:"All areas", sort_rating:"Highest rating", sort_price_low:"Price: low to high", sort_price_high:"Price: high to low", sort_exp:"Most experience",
    verified_only:"Verified only", saved_only:"Saved only", clear_filters:"Clear filters",
    results:"providers found", no_results:"No providers match your filters", no_results_d:"Try a different area or clear the filters to see everyone.",
    verified:"Verified", not_verified:"Not verified", years:"yrs experience", starting:"Starting from", view_profile:"View Profile", book_now:"Book Now",
    areas_served:"Areas served", price_range:"Price range", experience:"Experience", rating:"Rating", about:"About this provider", services_offered:"Services offered",
    languages:"Languages", availability:"Availability", reviews:"reviews", provider_missing:"Provider not found", back_list:"Back to providers",
    booking_title:"Book a service", booking_sub:"Fill in your details. The provider will confirm your request.",
    b_name:"Customer name", b_phone:"Phone number", b_area:"Area", b_date:"Booking date", b_time:"Preferred time slot", b_notes:"Additional notes", b_provider:"Selected provider",
    select_area:"Select your area", select_provider:"Select a provider", phone_hint:"Example: 0300-1234567 or +92 300 1234567",
    notes_ph:"Anything the provider should know (address landmark, problem details)",
    slot_morning:"Morning (9am–12pm)", slot_afternoon:"Afternoon (12pm–4pm)", slot_evening:"Evening (4pm–8pm)",
    submit_booking:"Confirm booking request", summary:"Booking summary", total_from:"Starting price",
    err_name:"Enter your full name (at least 3 letters).", err_phone:"Enter a valid Pakistani mobile number, like 0300-1234567.", err_area:"Select your area.",
    err_date:"Choose today or a future date.", err_time:"Select a time slot.", err_provider:"Select a provider.", err_area_served:"This provider does not serve that area.",
    form_error:"Please fix the highlighted fields and try again.", booking_success:"Booking request sent! Your booking ID is", view_bookings:"View My Bookings", book_another:"Book another service",
    my_bookings:"My Bookings", my_bookings_sub:"Track, filter and manage your service requests.", all:"All", pending:"Pending", confirmed:"Confirmed", completed:"Completed", cancelled:"Cancelled",
    no_bookings:"No bookings yet", no_bookings_d:"When you book a service, it will show up here.", no_filtered:"No bookings with this status",
    cancel_booking:"Cancel booking", cancel_q:"Cancel this booking?", cancel_d:"This pending booking will be marked as Cancelled.", keep:"Keep booking", yes_cancel:"Yes, cancel",
    delete:"Delete", clear_cancelled:"Clear cancelled", booking_cancelled:"Booking cancelled", booking_deleted:"Booking deleted", booked_on:"Booked on", service:"Service", customer:"Customer", date:"Date", time:"Time", area:"Area", search_bookings:"Search by ID or provider",
    nav_contact:"Contact", all_services:"All services", services_title:"Our services", services_sub:"Choose a service option to see matching providers.", providers_n:"providers", view_all_in:"View providers",
    b_service:"Service needed", select_service:"Select a service", err_service:"Select the service you need.",
    example_title:"Example booking", example_sub:"Not sure what to enter? Here is a sample.", example_fill:"Fill example details", example_note:"Example only. Edit the details before you submit.", ex_name:"Name", ex_phone:"Phone", ex_date:"Any future date", quick_notes:"Quick note ideas (tap to add):",
    contact_title:"Contact us", contact_sub:"Questions about Sahulat? Reach out and we will reply soon.", email_us:"Email", call_us:"Call", whatsapp:"WhatsApp", visit_us:"Visit us", find_us:"Find us", get_directions:"Open in Google Maps", address_note:"Check the pin on the map before you travel.",
    // c_name:"Your name", c_email:"Your email", c_message:"Message", c_send:"Send message", c_opening:"Opening your email app…", err_c_name:"Enter your name.", err_c_email:"Enter a valid email address.", err_c_message:"Write a short message (at least 10 characters).", similar:"More in this category", saved:"Saved", unsaved:"Removed from saved", load_error:"Could not load provider data. Check that js/providers-data.js is in the project folder."
    c_name:"Your name", c_email:"Your email", c_message:"Message", c_send:"Send message", c_opening:"Opening your email app…", err_c_name:"Enter your name.", err_c_email:"Enter a valid email address.", err_c_message:"Write a short message (at least 10 characters).", similar:"More in this category", saved:"Saved", unsaved:"Removed from saved", load_error:"Could not load provider data. Check that js/providers-data.js is in the project folder.",
    quick_svc_ph:"Quick search a service...", categories_n:"Categories", services_n:"Services", book_new:"Book New Service", support_hours:"Karachi Support", support_time:"Mon–Sat, 9am–8pm"

  },
  ur: {
    nav_home:"ہوم", nav_services:"خدمات", nav_providers:"فراہم کنندگان", nav_bookings:"میری بکنگز", get_started:"شروع کریں",
    hero_pill:"کراچی بھر میں قابل اعتماد خدمات", hero_title:"روزمرہ خدمات، اب آسان۔",
    hero_text:"سہولت آپ کو گھریلو مرمت، صحت، بلز اور تعلیم کے لیے قابل اعتماد اور تصدیق شدہ فراہم کنندگان سے ایک ہی ایپ میں ملاتی ہے۔",
    search_ph:"خدمت یا فراہم کنندہ تلاش کریں", search_btn:"تلاش", popular:"مقبول:",
    stat_providers:"فراہم کنندگان", stat_areas:"علاقے", stat_rating:"اوسط ریٹنگ",
    cat_title:"خدمت منتخب کریں", cat_sub:"اپنے قریب فراہم کنندگان دیکھنے کے لیے زمرہ چنیں۔",
    cat_home:"گھریلو خدمات", cat_home_d:"صفائی، الیکٹریشن، پلمبر اور اے سی کی مرمت۔",
    cat_health:"صحت", cat_health_d:"ڈاکٹر، گھر پر نرسنگ اور لیب ٹیسٹ۔",
    cat_bills:"بلز اور ٹاپ اپ", cat_bills_d:"یوٹیلیٹی بلز ادا کریں اور موبائل ٹاپ اپ کریں۔",
    cat_edu:"تعلیم", cat_edu_d:"ہوم ٹیوٹر، قرآن استاد اور زبان کی کلاسز۔",
    explore:"فراہم کنندگان دیکھیں", how_title:"سہولت کیسے کام کرتی ہے", how_sub:"تلاش سے خدمت تک تین قدم۔",
    step1_t:"تلاش", step1_d:"اپنی مطلوبہ خدمت ڈھونڈیں یا زمرہ دیکھیں۔",
    step2_t:"انتخاب", step2_d:"ریٹنگ، قیمت اور علاقے کا موازنہ کریں اور پروفائل کھولیں۔",
    step3_t:"بکنگ", step3_d:"تاریخ اور وقت چنیں۔ میری بکنگز میں ٹریک کریں۔",
    why_title:"سہولت ہی کیوں؟", why_sub:"پاکستانی شہروں کی روزمرہ زندگی کے لیے بنائی گئی۔",
    why1_t:"تصدیق شدہ فراہم کنندگان", why1_d:"کارڈ پر تصدیق شدہ بیج دیکھیں۔",
    why2_t:"واضح روپے میں قیمت", why2_d:"بکنگ سے پہلے ابتدائی قیمت دیکھیں۔",
    why3_t:"آپ کا علاقہ، آپ کا وقت", why3_d:"علاقے کے مطابق فلٹر کریں اور اپنی سہولت کا وقت چنیں۔",
    why4_t:"اردو اور انگریزی", why4_d:"ایک ٹیپ سے زبان بدلیں۔",
    trusted_title:"سب سے زیادہ ریٹنگ والے", trusted_sub:"اس وقت سہولت پر سب سے اونچی ریٹنگ۔", see_all:"تمام فراہم کنندگان",
    cta_title:"اپنی پہلی خدمت بک کرنے کے لیے تیار ہیں؟", cta_text:"ایک منٹ سے بھی کم وقت لگتا ہے۔ اکاؤنٹ کی ضرورت نہیں۔", cta_btn:"فراہم کنندہ تلاش کریں",
    footer_text:"پاکستان میں روزمرہ خدمات کے لیے ایک ایپ۔", quick_links:"فوری لنکس", contact:"رابطہ", rights:"سہولت۔ سیلانی آئی ٹی فیم ہیک 2026 کے لیے بنائی گئی۔",
    find_providers:"فراہم کنندگان تلاش کریں", find_sub:"خدمت، علاقے یا نام سے فلٹر کریں۔",
    f_search:"تلاش", f_search_ph:"فراہم کنندہ کا نام یا خدمت", f_category:"زمرہ", f_area:"علاقہ", f_sort:"ترتیب",
    all_categories:"تمام زمرے", all_areas:"تمام علاقے", sort_rating:"سب سے زیادہ ریٹنگ", sort_price_low:"قیمت: کم سے زیادہ", sort_price_high:"قیمت: زیادہ سے کم", sort_exp:"سب سے زیادہ تجربہ",
    verified_only:"صرف تصدیق شدہ", saved_only:"صرف محفوظ", clear_filters:"فلٹر صاف کریں",
    results:"فراہم کنندگان ملے", no_results:"کوئی فراہم کنندہ نہیں ملا", no_results_d:"کوئی دوسرا علاقہ آزمائیں یا فلٹر صاف کریں۔",
    verified:"تصدیق شدہ", not_verified:"غیر تصدیق شدہ", years:"سال کا تجربہ", starting:"ابتدائی قیمت", view_profile:"پروفائل دیکھیں", book_now:"ابھی بک کریں",
    areas_served:"خدمت کے علاقے", price_range:"قیمت کی حد", experience:"تجربہ", rating:"ریٹنگ", about:"فراہم کنندہ کے بارے میں", services_offered:"پیش کردہ خدمات",
    languages:"زبانیں", availability:"دستیابی", reviews:"جائزے", provider_missing:"فراہم کنندہ نہیں ملا", back_list:"فراہم کنندگان پر واپس",
    booking_title:"خدمت بک کریں", booking_sub:"اپنی تفصیلات بھریں۔ فراہم کنندہ آپ کی درخواست کی تصدیق کرے گا۔",
    b_name:"گاہک کا نام", b_phone:"فون نمبر", b_area:"علاقہ", b_date:"بکنگ کی تاریخ", b_time:"پسندیدہ وقت", b_notes:"اضافی نوٹس", b_provider:"منتخب فراہم کنندہ",
    select_area:"اپنا علاقہ منتخب کریں", select_provider:"فراہم کنندہ منتخب کریں", phone_hint:"مثال: 0300-1234567 یا +92 300 1234567",
    notes_ph:"کوئی بات جو فراہم کنندہ کو معلوم ہونی چاہیے (پتے کی نشانی، مسئلے کی تفصیل)",
    slot_morning:"صبح (9 تا 12)", slot_afternoon:"دوپہر (12 تا 4)", slot_evening:"شام (4 تا 8)",
    submit_booking:"بکنگ کی درخواست بھیجیں", summary:"بکنگ کا خلاصہ", total_from:"ابتدائی قیمت",
    err_name:"پورا نام درج کریں (کم از کم 3 حروف)۔", err_phone:"درست پاکستانی موبائل نمبر درج کریں، جیسے 0300-1234567۔", err_area:"اپنا علاقہ منتخب کریں۔",
    err_date:"آج یا آئندہ کی تاریخ چنیں۔", err_time:"وقت کا انتخاب کریں۔", err_provider:"فراہم کنندہ منتخب کریں۔", err_area_served:"یہ فراہم کنندہ اس علاقے میں خدمت نہیں دیتا۔",
    form_error:"براہ کرم نمایاں خانے درست کریں اور دوبارہ کوشش کریں۔", booking_success:"بکنگ کی درخواست بھیج دی گئی! آپ کی بکنگ آئی ڈی ہے", view_bookings:"میری بکنگز دیکھیں", book_another:"ایک اور خدمت بک کریں",
    my_bookings:"میری بکنگز", my_bookings_sub:"اپنی درخواستوں کو ٹریک، فلٹر اور مینج کریں۔", all:"سب", pending:"زیر التوا", confirmed:"تصدیق شدہ", completed:"مکمل", cancelled:"منسوخ",
    no_bookings:"ابھی کوئی بکنگ نہیں", no_bookings_d:"جب آپ کوئی خدمت بک کریں گے تو وہ یہاں نظر آئے گی۔", no_filtered:"اس حالت میں کوئی بکنگ نہیں",
    cancel_booking:"بکنگ منسوخ کریں", cancel_q:"یہ بکنگ منسوخ کریں؟", cancel_d:"یہ زیر التوا بکنگ منسوخ شدہ کے طور پر نشان زد ہو جائے گی۔", keep:"بکنگ رکھیں", yes_cancel:"جی، منسوخ کریں",
    delete:"حذف کریں", clear_cancelled:"منسوخ شدہ صاف کریں", booking_cancelled:"بکنگ منسوخ ہو گئی", booking_deleted:"بکنگ حذف ہو گئی", booked_on:"بکنگ کی تاریخ", service:"خدمت", customer:"گاہک", date:"تاریخ", time:"وقت", area:"علاقہ", search_bookings:"آئی ڈی یا فراہم کنندہ سے تلاش کریں",
    nav_contact:"رابطہ", all_services:"تمام خدمات", services_title:"ہماری خدمات", services_sub:"متعلقہ فراہم کنندگان دیکھنے کے لیے خدمت کا انتخاب کریں۔", providers_n:"فراہم کنندگان", view_all_in:"فراہم کنندگان دیکھیں",
    b_service:"مطلوبہ خدمت", select_service:"خدمت منتخب کریں", err_service:"اپنی مطلوبہ خدمت منتخب کریں۔",
    example_title:"مثالی بکنگ", example_sub:"سمجھ نہیں آ رہا کیا لکھیں؟ یہ ایک نمونہ ہے۔", example_fill:"مثالی تفصیلات بھریں", example_note:"صرف مثال ہے۔ جمع کرانے سے پہلے تفصیلات بدل لیں۔", ex_name:"نام", ex_phone:"فون", ex_date:"آئندہ کوئی بھی تاریخ", quick_notes:"نوٹ کے خیالات (شامل کرنے کے لیے ٹیپ کریں):",
    contact_title:"ہم سے رابطہ کریں", contact_sub:"سہولت کے بارے میں سوال ہے؟ رابطہ کریں، ہم جلد جواب دیں گے۔", email_us:"ای میل", call_us:"کال", whatsapp:"واٹس ایپ", visit_us:"ہم سے ملیں", find_us:"ہمیں تلاش کریں", get_directions:"گوگل میپس میں کھولیں", address_note:"سفر سے پہلے نقشے پر مقام دیکھ لیں۔",
    // c_name:"آپ کا نام", c_email:"آپ کی ای میل", c_message:"پیغام", c_send:"پیغام بھیجیں", c_opening:"آپ کی ای میل ایپ کھل رہی ہے…", err_c_name:"اپنا نام درج کریں۔", err_c_email:"درست ای میل درج کریں۔", err_c_message:"مختصر پیغام لکھیں (کم از کم 10 حروف)۔", similar:"اسی زمرے میں مزید", saved:"محفوظ ہو گیا", unsaved:"محفوظ سے ہٹا دیا", load_error:"فراہم کنندگان کا ڈیٹا لوڈ نہیں ہو سکا۔ js/providers-data.js فائل چیک کریں۔"
    c_name:"آپ کا نام", c_email:"آپ کی ای میل", c_message:"پیغام", c_send:"پیغام بھیجیں", c_opening:"آپ کی ای میل ایپ کھل رہی ہے…", err_c_name:"اپنا نام درج کریں۔", err_c_email:"درست ای میل ایڈریس درج کریں۔", err_c_message:"مختصر پیغام لکھیں (کم از کم 10 حروف)۔", similar:"اس زمرے میں مزید", saved:"محفوظ کر لیا گیا", unsaved:"محفوظ شدہ سے ہٹا دیا گیا", load_error:"فراہم کنندگان کا ڈیٹا لوڈ نہیں ہو سکا۔ چیک کریں کہ js/providers-data.js پروجیکٹ فولڈر میں موجود ہے۔",
    quick_svc_ph:"خدمت فوری تلاش کریں...", categories_n:"زمرے", services_n:"خدمات", book_new:"نئی خدمت بک کریں", support_hours:"کراچی سپورٹ", support_time:"پیر تا ہفتہ، صبح 9 تا رات 8"

  }
};

var AREAS = ["Gulshan-e-Iqbal","Gulistan-e-Jauhar","North Nazimabad","Nazimabad","DHA","Clifton","PECHS","Saddar","Korangi","Malir"];
var CATEGORIES = [
  {key:"Home Services", tkey:"cat_home", icon:"fa-house-chimney-window"},
  {key:"Health", tkey:"cat_health", icon:"fa-heart-pulse"},
  {key:"Bills & Top-ups", tkey:"cat_bills", icon:"fa-receipt"},
  {key:"Education", tkey:"cat_edu", icon:"fa-graduation-cap"}
];
var STATUS_KEYS = ["pending","confirmed","completed","cancelled"];

// ---------- Contact and location (change here and every page updates) ----------
var SITE = {
  email: "erajhussainn@gmail.com",
  phone: "0302-2803732", phoneRaw: "03022803732", whatsapp: "923022803732",
  place: "Saylani Ibn-e-Adam IT Park", city: "Karachi, Pakistan",
  mapQuery: "Saylani Ibn-e-Adam IT Park Karachi"
};
function mapLink(){ return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(SITE.mapQuery); }
function mapEmbed(){ return "https://maps.google.com/maps?q=" + encodeURIComponent(SITE.mapQuery) + "&output=embed"; }
function locationHTML(){
  return '<div class="visit-grid"><div class="card"><div class="icon-tile"><i class="fa-solid fa-location-dot"></i></div>' +
    '<h3>' + escapeHtml(SITE.place) + '</h3><p style="color:var(--muted);margin:6px 0 4px">' + escapeHtml(SITE.city) + '</p>' +
    '<p class="hint" style="margin-bottom:16px">' + t("address_note") + '</p>' +
    '<a class="btn btn-primary btn-block" target="_blank" rel="noopener" href="' + mapLink() + '"><i class="fa-solid fa-diamond-turn-right"></i>' + t("get_directions") + '</a>' +
    '<p style="margin-top:16px;font-size:.92rem"><i class="fa-solid fa-envelope" style="color:var(--green)"></i> <a href="mailto:' + SITE.email + '">' + SITE.email + '</a></p>' +
    '<p style="font-size:.92rem"><i class="fa-solid fa-phone" style="color:var(--green)"></i> <a href="tel:' + SITE.phoneRaw + '" dir="ltr">' + SITE.phone + '</a></p></div>' +
    '<iframe class="map-frame" title="Map: ' + escapeHtml(SITE.place) + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="' + mapEmbed() + '"></iframe></div>';
}

// ---------- Service options shown under every category ----------
// var SERVICE_OPTIONS = {
//   "Home Services": [
//     {name:"Home Cleaning", ur:"گھر کی صفائی", q:"Home Cleaning", icon:"fa-broom"},
//     {name:"Electrician", ur:"الیکٹریشن", q:"Electrician", icon:"fa-bolt"},
//     {name:"Plumber", ur:"پلمبر", q:"Plumber", icon:"fa-faucet-drip"},
//     {name:"AC Repair", ur:"اے سی مرمت", q:"AC Repair", icon:"fa-snowflake"},
//     {name:"Carpenter", ur:"کارپینٹر", q:"Carpenter", icon:"fa-hammer"},
//     {name:"Painter", ur:"پینٹر", q:"Painter", icon:"fa-paint-roller"}],
//   "Health": [
//     {name:"General Physician", ur:"جنرل فزیشن", q:"Physician", icon:"fa-user-doctor"},
//     {name:"Home Nursing", ur:"ہوم نرسنگ", q:"Nursing", icon:"fa-syringe"},
//     {name:"Lab Tests", ur:"لیب ٹیسٹ", q:"Lab Tests", icon:"fa-flask-vial"},
//     {name:"Dentist", ur:"ڈینٹسٹ", q:"Dentist", icon:"fa-tooth"}],
//   "Bills & Top-ups": [
//     {name:"Utility Bills", ur:"یوٹیلیٹی بلز", q:"Utility Bill", icon:"fa-bolt-lightning"},
//     {name:"Mobile Top-up", ur:"موبائل ٹاپ اپ", q:"Mobile Top-up", icon:"fa-mobile-screen"},
//     {name:"Internet & Cable", ur:"انٹرنیٹ اور کیبل", q:"Internet", icon:"fa-wifi"}],
//   "Education": [
//     {name:"Math & Science Tutor", ur:"ریاضی اور سائنس ٹیوٹر", q:"Math", icon:"fa-square-root-variable"},
//     {name:"Quran Teacher", ur:"قرآن استاد", q:"Quran", icon:"fa-book-quran"},
//     {name:"English Speaking", ur:"انگریزی بول چال", q:"English", icon:"fa-language"},
//     {name:"Computer Tutor", ur:"کمپیوٹر ٹیوٹر", q:"Computer", icon:"fa-laptop-code"}]
// };
var SERVICE_OPTIONS = {
  "Home Services": [
    { name: "Home Cleaning", ur: "گھر کی صفائی", q: "Home Cleaning", icon: "fa-broom" },
    { name: "Electrician", ur: "الیکٹریشن", q: "Electrician", icon: "fa-bolt" },
    { name: "Plumber", ur: "پلمبر", q: "Plumber", icon: "fa-faucet-drip" },
    { name: "AC Repair", ur: "اے سی مرمت", q: "AC Repair", icon: "fa-snowflake" },
    { name: "Carpenter", ur: "بڑھئی", q: "Carpenter", icon: "fa-hammer" },
    { name: "Painter", ur: "پینٹر", q: "Painter", icon: "fa-paint-roller" }
  ],
  "Health": [
    { name: "General Physician", ur: "جنرل فزیشن", q: "General Physician", icon: "fa-stethoscope" },
    { name: "Home Nursing", ur: "ہوم نرسنگ", q: "Home Nursing", icon: "fa-user-nurse" },
    { name: "Lab Tests", ur: "لیب ٹیسٹ", q: "Lab Tests", icon: "fa-vial" },
    { name: "Dentist", ur: "ڈینٹسٹ", q: "Dentist", icon: "fa-tooth" },
    { name: "Physiotherapy", ur: "فزیوتھراپی", q: "Physiotherapy", icon: "fa-person-walking" },
    { name: "Child Specialist", ur: "بچوں کے ڈاکٹر", q: "Child Specialist", icon: "fa-baby" }
  ],
  "Bills & Top-ups": [
    { name: "Utility Bill Payment", ur: "یوٹیلیٹی بل کی ادائیگی", q: "Utility Bill", icon: "fa-file-invoice" },
    { name: "Mobile Top-up", ur: "موبائل ٹاپ اپ", q: "Mobile Top-up", icon: "fa-mobile-screen-button" },
    { name: "Internet & Cable Bills", ur: "انٹرنیٹ اور کیبل بلز", q: "Internet & Cable", icon: "fa-wifi" },
    { name: "Challan & Fee Payment", ur: "چالان اور فیس کی ادائیگی", q: "Challan", icon: "fa-receipt" }
  ],
  "Education": [
    { name: "Math & Science Tutor", ur: "ریاضی اور سائنس ٹیوٹر", q: "Math", icon: "fa-square-root-variable" },
    { name: "Quran Teacher", ur: "قرآن استاد", q: "Quran", icon: "fa-book-quran" },
    { name: "English Speaking", ur: "انگلش اسپیکنگ", q: "English", icon: "fa-language" },
    { name: "Computer Tutor", ur: "کمپیوٹر ٹیوٹر", q: "Computer", icon: "fa-laptop-code" },
    { name: "Urdu & Islamiat Tutor", ur: "اردو اور اسلامیات ٹیوٹر", q: "Urdu & Islamiat", icon: "fa-book-open" },
    { name: "Primary Grades Tutor", ur: "پرائمری کلاسز ٹیوٹر", q: "Primary Grades", icon: "fa-school" }
  ]
};

function optionName(o){ return currentLang === "ur" ? o.ur : o.name; }
function optionLink(cat, o){ return "providers.html?category=" + encodeURIComponent(cat) + "&q=" + encodeURIComponent(o.q); }
// same text the listing page searches, so counts always match the results
function providerSearchText(p){
  return (p.name + " " + p.service + " " + p.category + " " + p.services.join(" ") + " " + p.areas.join(" ")).toLowerCase();
}
function countForOption(o){
  var n = 0;
  PROVIDERS.forEach(function(p){ if (providerSearchText(p).indexOf(o.q.toLowerCase()) !== -1) n++; });
  return n;
}

// ---------- Language ----------
var currentLang = localStorage.getItem("sahulat_lang") || "en";
function t(key){ return (translations[currentLang] && translations[currentLang][key]) || translations.en[key] || key; }

function applyLanguage(){
  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === "ur" ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach(function(el){ el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll("[data-i18n-ph]").forEach(function(el){ el.placeholder = t(el.dataset.i18nPh); });
  var btn = document.getElementById("langBtn");
  if (btn) btn.textContent = currentLang === "ur" ? "English" : "اردو";
}
function toggleLanguage(){
  currentLang = currentLang === "en" ? "ur" : "en";
  localStorage.setItem("sahulat_lang", currentLang);
  applyLanguage();
  // let each page re-render its dynamic content
  if (typeof onLanguageChange === "function") onLanguageChange();
}
function categoryLabel(key){
  for (var i = 0; i < CATEGORIES.length; i++) if (CATEGORIES[i].key === key) return t(CATEGORIES[i].tkey);
  return key;
}
function categoryIcon(key){
  for (var i = 0; i < CATEGORIES.length; i++) if (CATEGORIES[i].key === key) return CATEGORIES[i].icon;
  return "fa-star";
}

// ---------- Theme ----------
function applyTheme(){
  var theme = localStorage.getItem("sahulat_theme") || "light";
  document.documentElement.setAttribute("data-theme", theme);
  var b = document.getElementById("themeBtn");
  if (b) b.innerHTML = theme === "dark" ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
}
function toggleTheme(){
  var now = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
  localStorage.setItem("sahulat_theme", now);
  applyTheme();
}
// set theme early so there is no flash
document.documentElement.setAttribute("data-theme", localStorage.getItem("sahulat_theme") || "light");

// ---------- Storage helpers ----------
function getBookings(){
  try { return JSON.parse(localStorage.getItem("sahulat_bookings")) || []; } catch(e){ return []; }
}
function saveBookings(list){ localStorage.setItem("sahulat_bookings", JSON.stringify(list)); }
function getFavourites(){
  try { return JSON.parse(localStorage.getItem("sahulat_favs")) || []; } catch(e){ return []; }
}
function toggleFavourite(id){
  var favs = getFavourites();
  var index = favs.indexOf(id);
  if (index === -1){ favs.push(id); showToast(t("saved")); } else { favs.splice(index,1); showToast(t("unsaved")); }
  localStorage.setItem("sahulat_favs", JSON.stringify(favs));
  return index === -1;
}

// ---------- Providers.json loader ----------
var providersCache = null;
function loadProviders(){
  // data comes from js/providers-data.js (PROVIDERS), so no server is needed
  if (typeof PROVIDERS === "undefined") return Promise.reject(new Error("providers-data.js missing"));
  providersCache = PROVIDERS;
  return Promise.resolve(PROVIDERS);
}
function findProvider(list, id){
  for (var i = 0; i < list.length; i++) if (String(list[i].id) === String(id)) return list[i];
  return null;
}

// ---------- Small helpers ----------
function escapeHtml(text){
  return String(text).replace(/[&<>"']/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; });
}
function formatPKR(n){ return "PKR " + Number(n).toLocaleString("en-PK"); }
function initials(name){
  var parts = name.replace(/[^A-Za-z ]/g,"").split(" ").filter(Boolean);
  return ((parts[0] || "S")[0] + ((parts[1] || "")[0] || "")).toUpperCase();
}
function getParam(name){ return new URLSearchParams(window.location.search).get(name); }
function formatDate(iso){
  var d = new Date(iso + "T00:00:00");
  return d.toLocaleDateString(currentLang === "ur" ? "ur-PK" : "en-GB", {day:"numeric", month:"short", year:"numeric"});
}
function showToast(message){
  var wrap = document.getElementById("toasts");
  if (!wrap){ wrap = document.createElement("div"); wrap.id = "toasts"; wrap.className = "toast-wrap"; wrap.setAttribute("aria-live","polite"); document.body.appendChild(wrap); }
  var el = document.createElement("div");
  el.className = "toast"; el.textContent = message;
  wrap.appendChild(el);
  setTimeout(function(){ el.remove(); }, 3000);
}

// Provider card used on the home page and the listing page
function providerCardHTML(p){
  var isFav = getFavourites().indexOf(p.id) !== -1;
  return '<article class="card p-card">' +
    '<button class="fav-btn ' + (isFav ? "on" : "") + '" data-fav="' + p.id + '" aria-label="Save ' + escapeHtml(p.name) + '" aria-pressed="' + isFav + '"><i class="fa-' + (isFav ? "solid" : "regular") + ' fa-heart"></i></button>' +
    '<div class="p-top"><div class="avatar" aria-hidden="true">' + initials(p.name) + '</div><div><h3>' + escapeHtml(p.name) + '</h3><div class="p-cat">' + escapeHtml(categoryLabel(p.category)) + ' · ' + escapeHtml(p.service) + '</div></div></div>' +
    '<div class="p-meta"><span class="rating"><i class="fa-solid fa-star" style="color:var(--star)"></i>' + p.rating.toFixed(1) + '</span>' +
    '<span><i class="fa-solid fa-briefcase"></i>' + p.experienceYears + ' ' + t("years") + '</span>' +
    (p.verified ? '<span class="verified"><i class="fa-solid fa-circle-check"></i>' + t("verified") + '</span>' : '<span class="verified unverified">' + t("not_verified") + '</span>') + '</div>' +
    '<div class="areas-list" aria-label="' + t("areas_served") + '">' + p.areas.map(function(a){ return '<span class="tag">' + escapeHtml(a) + '</span>'; }).join("") + '</div>' +
    '<div class="p-foot"><div class="price"><small>' + t("starting") + '</small><strong>' + formatPKR(p.startingPrice) + '</strong></div>' +
    '<a class="btn btn-secondary btn-sm" href="profile.html?id=' + p.id + '">' + t("view_profile") + '</a></div></article>';
}
// One click handler for all heart buttons on a page
function bindFavouriteButtons(container, afterToggle){
  container.querySelectorAll("[data-fav]").forEach(function(btn){
    btn.addEventListener("click", function(){
      toggleFavourite(Number(btn.dataset.fav));
      if (afterToggle) afterToggle();
    });
  });
}

// ---------- Shared header and footer ----------
function renderLayout(activePage){
  var links = [["index.html","nav_home","home"],["services.html","nav_services","services"],["providers.html","nav_providers","providers"],["bookings.html","nav_bookings","bookings"],["contact.html","nav_contact","contact"]];
  var navHTML = links.map(function(l){
    var badge = l[2] === "bookings" ? '<span class="badge-count" id="navCount"></span>' : "";
    return '<li><a href="' + l[0] + '" data-i18n="' + l[1] + '" class="' + (l[2] === activePage ? "active" : "") + '"' + (l[2] === activePage ? ' aria-current="page"' : "") + '></a>' + badge + '</li>';
  }).join("");
  var header = document.getElementById("site-header");
  header.className = "site-header";
  header.innerHTML = '<div class="container nav">' +
    '<a class="brand" href="index.html" aria-label="Sahulat home"><img src="assets/logo.svg" alt="">Sahulat</a>' +
    '<ul class="nav-links" id="navLinks">' + navHTML + '</ul>' +
    '<div class="nav-actions">' +
      '<button class="icon-btn lang-btn" id="langBtn" aria-label="Change language"></button>' +
      '<button class="icon-btn" id="themeBtn" aria-label="Toggle dark mode"></button>' +
      '<a class="btn btn-primary btn-sm get-started" href="providers.html" data-i18n="get_started"></a>' +
      '<button class="icon-btn menu-btn" id="menuBtn" aria-label="Open menu" aria-expanded="false"><i class="fa-solid fa-bars"></i></button>' +
    '</div></div>';
  var footer = document.getElementById("site-footer");
  footer.className = "site-footer";
  footer.innerHTML = '<div class="container"><div class="foot-grid">' +
    '<div><a class="brand" href="index.html" style="color:#fff"><img src="assets/logo.svg" alt="">Sahulat</a><p style="margin-top:12px" data-i18n="footer_text"></p></div>' +
    '<div><h4 data-i18n="quick_links"></h4><a href="index.html" data-i18n="nav_home"></a><a href="providers.html" data-i18n="nav_providers"></a><a href="bookings.html" data-i18n="nav_bookings"></a><a href="contact.html" data-i18n="nav_contact"></a></div>' +
    '<div><h4 data-i18n="nav_services"></h4><a href="services.html" data-i18n="all_services"></a><a href="providers.html?category=Home%20Services" data-i18n="cat_home"></a><a href="providers.html?category=Health" data-i18n="cat_health"></a><a href="providers.html?category=Education" data-i18n="cat_edu"></a></div>' +
    '<div><h4 data-i18n="contact"></h4>' +
      '<a href="mailto:' + SITE.email + '"><i class="fa-solid fa-envelope"></i> ' + SITE.email + '</a>' +
      '<a href="tel:' + SITE.phoneRaw + '" dir="ltr"><i class="fa-solid fa-phone"></i> ' + SITE.phone + '</a>' +
      '<a href="' + mapLink() + '" target="_blank" rel="noopener"><i class="fa-solid fa-location-dot"></i> ' + SITE.place + ', ' + SITE.city + '</a></div>' +
    '</div><p class="copy">© 2026 <span data-i18n="rights"></span></p></div>';

  document.getElementById("langBtn").addEventListener("click", toggleLanguage);
  document.getElementById("themeBtn").addEventListener("click", toggleTheme);
  document.getElementById("menuBtn").addEventListener("click", function(){
    var open = document.getElementById("navLinks").classList.toggle("open");
    this.setAttribute("aria-expanded", open);
  });
  applyTheme(); applyLanguage(); updateBookingCount();
}
function updateBookingCount(){
  var n = getBookings().filter(function(b){ return b.status === "Pending" || b.status === "Confirmed"; }).length;
  var badge = document.getElementById("navCount");
  if (badge){ badge.textContent = n; badge.style.display = n ? "inline-block" : "none"; }
}
