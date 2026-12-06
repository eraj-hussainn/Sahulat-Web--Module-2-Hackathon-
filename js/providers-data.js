// /* Sample provider data (replace with the official list if needed).
//    Kept in JavaScript so the project works without a server. */
// var PROVIDERS = [
//   { "id": 1, "name": "Ayesha Home Care", "category": "Home Services", "service": "Home Cleaning", "areas": ["Gulshan-e-Iqbal", "North Nazimabad", "PECHS"], "rating": 4.8, "reviews": 126, "verified": true, "experienceYears": 6, "startingPrice": 2500, "maxPrice": 6000, "description": "Deep cleaning, kitchen and bathroom sanitising, and sofa and carpet care for apartments and houses.", "services": ["Deep cleaning", "Kitchen and bathroom cleaning", "Sofa and carpet shampoo"], "languages": ["Urdu", "English"], "availability": "Mon–Sat, 9am–6pm" },
//   { "id": 2, "name": "Bilal Electric Works", "category": "Home Services", "service": "Electrician", "areas": ["DHA", "Clifton", "PECHS"], "rating": 4.6, "reviews": 94, "verified": true, "experienceYears": 9, "startingPrice": 1000, "maxPrice": 5000, "description": "Wiring repair, fan and light installation, circuit breaker fixes and load checks.", "services": ["Wiring and rewiring", "Fan and light fitting", "Breaker and meter fixes"], "languages": ["Urdu", "Sindhi"], "availability": "Every day, 8am–9pm" },
//   { "id": 3, "name": "Noor Plumbing Solutions", "category": "Home Services", "service": "Plumber", "areas": ["Gulistan-e-Jauhar", "Gulshan-e-Iqbal", "Malir"], "rating": 4.4, "reviews": 71, "verified": false, "experienceYears": 7, "startingPrice": 800, "maxPrice": 4500, "description": "Leak repair, tap and geyser fitting, drain unblocking and water tank cleaning.", "services": ["Leak repair", "Tap and geyser fitting", "Drain unblocking"], "languages": ["Urdu", "Punjabi"], "availability": "Every day, 9am–8pm" },
//   { "id": 4, "name": "CoolBreeze AC Service", "category": "Home Services", "service": "AC Repair", "areas": ["DHA", "Clifton", "Saddar", "North Nazimabad"], "rating": 4.7, "reviews": 158, "verified": true, "experienceYears": 8, "startingPrice": 1800, "maxPrice": 9000, "description": "AC servicing, gas refilling, installation and repair for split and window units.", "services": ["AC servicing", "Gas refilling", "Installation"], "languages": ["Urdu", "English"], "availability": "Every day, 10am–8pm" },
//   { "id": 5, "name": "Dr. Sana Family Clinic", "category": "Health", "service": "General Physician", "areas": ["Gulshan-e-Iqbal", "PECHS", "Nazimabad"], "rating": 4.9, "reviews": 212, "verified": true, "experienceYears": 12, "startingPrice": 1500, "maxPrice": 3000, "description": "General consultation for families, routine check-ups, and follow-up care.", "services": ["General consultation", "Routine check-ups", "Follow-up visits"], "languages": ["Urdu", "English"], "availability": "Mon–Fri, 4pm–9pm" },
//   { "id": 6, "name": "CareAtHome Nursing", "category": "Health", "service": "Home Nursing", "areas": ["DHA", "Clifton", "Gulistan-e-Jauhar"], "rating": 4.5, "reviews": 63, "verified": true, "experienceYears": 5, "startingPrice": 2000, "maxPrice": 7000, "description": "Injections, dressing, vitals monitoring and elderly care at home.", "services": ["Injections and IV", "Wound dressing", "Elderly care"], "languages": ["Urdu"], "availability": "Every day, 24 hours" },
//   { "id": 7, "name": "LabLink Sample Collection", "category": "Health", "service": "Lab Tests at Home", "areas": ["Gulshan-e-Iqbal", "North Nazimabad", "Korangi", "Malir"], "rating": 4.3, "reviews": 48, "verified": false, "experienceYears": 4, "startingPrice": 500, "maxPrice": 4000, "description": "Home sample collection for common lab tests with reports sent by WhatsApp.", "services": ["Blood tests", "Urine tests", "Report delivery"], "languages": ["Urdu", "English"], "availability": "Every day, 7am–2pm" },
//   { "id": 8, "name": "QuickPay Bills Desk", "category": "Bills & Top-ups", "service": "Utility Bill Payment", "areas": ["Saddar", "Gulshan-e-Iqbal", "Korangi", "Nazimabad"], "rating": 4.2, "reviews": 87, "verified": true, "experienceYears": 3, "startingPrice": 50, "maxPrice": 300, "description": "Pay electricity, gas, water and internet bills. Service fee shown before you pay.", "services": ["Electricity and gas bills", "Water and internet bills", "Payment receipt"], "languages": ["Urdu", "English"], "availability": "Mon–Sat, 10am–7pm" },
//   { "id": 9, "name": "TopUp Point Karachi", "category": "Bills & Top-ups", "service": "Mobile Top-up", "areas": ["Saddar", "Clifton", "Malir", "Gulistan-e-Jauhar"], "rating": 4.1, "reviews": 39, "verified": false, "experienceYears": 2, "startingPrice": 20, "maxPrice": 200, "description": "Prepaid load, data packages and mobile wallet top-ups for all networks.", "services": ["Prepaid load", "Data packages", "Wallet top-up"], "languages": ["Urdu"], "availability": "Every day, 9am–10pm" },
//   { "id": 10, "name": "Ustaad Math Academy", "category": "Education", "service": "Home Tutor (Math & Science)", "areas": ["Gulshan-e-Iqbal", "PECHS", "Nazimabad"], "rating": 4.8, "reviews": 102, "verified": true, "experienceYears": 10, "startingPrice": 6000, "maxPrice": 15000, "description": "Monthly home tuition for matric and O-level students with weekly progress notes.", "services": ["Matric Math and Science", "O-level Math", "Weekly progress notes"], "languages": ["Urdu", "English"], "availability": "Mon–Sat, 3pm–8pm" },
//   { "id": 11, "name": "Quran Noor Tutor", "category": "Education", "service": "Quran Teacher", "areas": ["North Nazimabad", "Gulistan-e-Jauhar", "Korangi", "Malir"], "rating": 4.9, "reviews": 134, "verified": true, "experienceYears": 11, "startingPrice": 4000, "maxPrice": 8000, "description": "Nazra and tajweed classes for children and adults, at home or online.", "services": ["Nazra", "Tajweed", "Online or home classes"], "languages": ["Urdu", "Arabic"], "availability": "Every day, 4pm–9pm" },
//   { "id": 12, "name": "EnglishFirst Spoken Classes", "category": "Education", "service": "English Speaking Tutor", "areas": ["DHA", "Clifton", "PECHS", "Saddar"], "rating": 4.5, "reviews": 58, "verified": false, "experienceYears": 5, "startingPrice": 5000, "maxPrice": 12000, "description": "Spoken English practice, interview preparation and IELTS basics in small groups.", "services": ["Spoken English", "Interview practice", "IELTS basics"], "languages": ["Urdu", "English"], "availability": "Mon–Fri, 5pm–9pm" },
//   { "id": 13, "name": "Karim Carpentry Works", "category": "Home Services", "service": "Carpenter", "areas": ["North Nazimabad", "Nazimabad", "Gulshan-e-Iqbal", "Korangi"], "rating": 4.5, "reviews": 52, "verified": true, "experienceYears": 13, "startingPrice": 1500, "maxPrice": 12000, "description": "Custom furniture, door and window repair, kitchen cabinets and wardrobe fitting.", "services": ["Furniture repair", "Door and window fixing", "Kitchen cabinets"], "languages": ["Urdu", "Sindhi"], "availability": "Mon–Sat, 9am–7pm" },
//   { "id": 14, "name": "Bright Walls Painters", "category": "Home Services", "service": "Painter", "areas": ["DHA", "Clifton", "PECHS", "Gulistan-e-Jauhar"], "rating": 4.4, "reviews": 77, "verified": false, "experienceYears": 8, "startingPrice": 5000, "maxPrice": 60000, "description": "Interior and exterior painting, polish and wall repair with clean-up included.", "services": ["Interior painting", "Exterior painting", "Wall putty and repair"], "languages": ["Urdu", "English"], "availability": "Every day, 9am–6pm" },
//   { "id": 15, "name": "SmileCare Dental Visits", "category": "Health", "service": "Dentist", "areas": ["Gulshan-e-Iqbal", "PECHS", "Saddar"], "rating": 4.7, "reviews": 91, "verified": true, "experienceYears": 9, "startingPrice": 1500, "maxPrice": 8000, "description": "Dental check-ups, scaling and fillings by appointment.", "services": ["Check-up", "Teeth scaling", "Fillings"], "languages": ["Urdu", "English"], "availability": "Mon–Sat, 5pm–9pm" },
//   { "id": 16, "name": "CodeNest Computer Tutor", "category": "Education", "service": "Computer Tutor", "areas": ["Gulshan-e-Iqbal", "North Nazimabad", "DHA", "Malir"], "rating": 4.6, "reviews": 44, "verified": true, "experienceYears": 4, "startingPrice": 4000, "maxPrice": 10000, "description": "Beginner computer, MS Office and basic programming lessons at home or online.", "services": ["Computer basics", "MS Office", "HTML and Python basics"], "languages": ["Urdu", "English"], "availability": "Mon–Sat, 4pm–9pm" },
//   { "id": 17, "name": "NetPay Internet Desk", "category": "Bills & Top-ups", "service": "Internet & Cable Bills", "areas": ["Saddar", "Clifton", "Korangi", "Nazimabad"], "rating": 4.3, "reviews": 36, "verified": true, "experienceYears": 3, "startingPrice": 50, "maxPrice": 250, "description": "Pay broadband, cable TV and PTCL bills with a receipt sent by message.", "services": ["Broadband bills", "Cable TV bills", "Payment receipt"], "languages": ["Urdu"], "availability": "Mon–Sat, 10am–7pm" }
// ];
/* Sample provider data (6 providers in every category = 24 total).
   Kept in JavaScript so the project works without a server. */




















  //  var PROVIDERS = [
  //   // ===== Home Services (6) =====
  //   { "id": 1, "name": "Ayesha Home Care", "category": "Home Services", "service": "Home Cleaning", "areas": ["Gulshan-e-Iqbal", "North Nazimabad", "PECHS"], "rating": 4.8, "reviews": 126, "verified": true, "experienceYears": 6, "startingPrice": 2500, "maxPrice": 6000, "description": "Deep cleaning, kitchen and bathroom sanitising, and sofa and carpet care for apartments and houses.", "services": ["Deep cleaning", "Kitchen and bathroom cleaning", "Sofa and carpet shampoo"], "languages": ["Urdu", "English"], "availability": "Mon–Sat, 9am–6pm" },
  //   { "id": 2, "name": "Bilal Electric Works", "category": "Home Services", "service": "Electrician", "areas": ["DHA", "Clifton", "PECHS"], "rating": 4.6, "reviews": 94, "verified": true, "experienceYears": 9, "startingPrice": 1000, "maxPrice": 5000, "description": "Wiring repair, fan and light installation, circuit breaker fixes and load checks.", "services": ["Wiring and rewiring", "Fan and light fitting", "Breaker and meter fixes"], "languages": ["Urdu", "Sindhi"], "availability": "Every day, 8am–9pm" },
  //   { "id": 3, "name": "Noor Plumbing Solutions", "category": "Home Services", "service": "Plumber", "areas": ["Gulistan-e-Jauhar", "Gulshan-e-Iqbal", "Malir"], "rating": 4.4, "reviews": 71, "verified": false, "experienceYears": 7, "startingPrice": 800, "maxPrice": 4500, "description": "Leak repair, tap and geyser fitting, drain unblocking and water tank cleaning.", "services": ["Leak repair", "Tap and geyser fitting", "Drain unblocking"], "languages": ["Urdu", "Punjabi"], "availability": "Every day, 9am–8pm" },
  //   { "id": 4, "name": "CoolBreeze AC Service", "category": "Home Services", "service": "AC Repair", "areas": ["DHA", "Clifton", "Saddar", "North Nazimabad"], "rating": 4.7, "reviews": 158, "verified": true, "experienceYears": 8, "startingPrice": 1800, "maxPrice": 9000, "description": "AC servicing, gas refilling, installation and repair for split and window units.", "services": ["AC servicing", "Gas refilling", "Installation"], "languages": ["Urdu", "English"], "availability": "Every day, 10am–8pm" },
  //   { "id": 5, "name": "Karim Carpentry Works", "category": "Home Services", "service": "Carpenter", "areas": ["North Nazimabad", "Nazimabad", "Gulshan-e-Iqbal", "Korangi"], "rating": 4.5, "reviews": 52, "verified": true, "experienceYears": 13, "startingPrice": 1500, "maxPrice": 12000, "description": "Custom furniture, door and window repair, kitchen cabinets and wardrobe fitting.", "services": ["Furniture repair", "Door and window fixing", "Kitchen cabinets"], "languages": ["Urdu", "Sindhi"], "availability": "Mon–Sat, 9am–7pm" },
  //   { "id": 6, "name": "Bright Walls Painters", "category": "Home Services", "service": "Painter", "areas": ["DHA", "Clifton", "PECHS", "Gulistan-e-Jauhar"], "rating": 4.4, "reviews": 77, "verified": false, "experienceYears": 8, "startingPrice": 5000, "maxPrice": 60000, "description": "Interior and exterior painting, polish and wall repair with clean-up included.", "services": ["Interior painting", "Exterior painting", "Wall putty and repair"], "languages": ["Urdu", "English"], "availability": "Every day, 9am–6pm" },
  
  //   // ===== Health (6) =====
  //   { "id": 7, "name": "Dr. Sana Family Clinic", "category": "Health", "service": "General Physician", "areas": ["Gulshan-e-Iqbal", "PECHS", "Nazimabad"], "rating": 4.9, "reviews": 212, "verified": true, "experienceYears": 12, "startingPrice": 1500, "maxPrice": 3000, "description": "General consultation for families, routine check-ups, and follow-up care.", "services": ["General consultation", "Routine check-ups", "Follow-up visits"], "languages": ["Urdu", "English"], "availability": "Mon–Fri, 4pm–9pm" },
  //   { "id": 8, "name": "CareAtHome Nursing", "category": "Health", "service": "Home Nursing", "areas": ["DHA", "Clifton", "Gulistan-e-Jauhar"], "rating": 4.5, "reviews": 63, "verified": true, "experienceYears": 5, "startingPrice": 2000, "maxPrice": 7000, "description": "Injections, dressing, vitals monitoring and elderly care at home.", "services": ["Injections and IV", "Wound dressing", "Elderly care"], "languages": ["Urdu"], "availability": "Every day, 24 hours" },
  //   { "id": 9, "name": "LabLink Sample Collection", "category": "Health", "service": "Lab Tests at Home", "areas": ["Gulshan-e-Iqbal", "North Nazimabad", "Korangi", "Malir"], "rating": 4.3, "reviews": 48, "verified": false, "experienceYears": 4, "startingPrice": 500, "maxPrice": 4000, "description": "Home sample collection for common lab tests with reports sent by WhatsApp.", "services": ["Blood tests", "Urine tests", "Report delivery"], "languages": ["Urdu", "English"], "availability": "Every day, 7am–2pm" },
  //   { "id": 10, "name": "SmileCare Dental Visits", "category": "Health", "service": "Dentist", "areas": ["Gulshan-e-Iqbal", "PECHS", "Saddar"], "rating": 4.7, "reviews": 91, "verified": true, "experienceYears": 9, "startingPrice": 1500, "maxPrice": 8000, "description": "Dental check-ups, scaling and fillings by appointment.", "services": ["Check-up", "Teeth scaling", "Fillings"], "languages": ["Urdu", "English"], "availability": "Mon–Sat, 5pm–9pm" },
  //   { "id": 11, "name": "RehabPlus Home Physio", "category": "Health", "service": "Physiotherapy", "areas": ["DHA", "Clifton", "PECHS", "Gulshan-e-Iqbal"], "rating": 4.8, "reviews": 84, "verified": true, "experienceYears": 7, "startingPrice": 2200, "maxPrice": 6000, "description": "Post-surgery rehab, back and neck pain therapy, and stroke recovery sessions at home.", "services": ["Back and neck therapy", "Post-surgery rehab", "Mobility exercises"], "languages": ["Urdu", "English"], "availability": "Mon–Sat, 10am–7pm" },
  //   { "id": 12, "name": "SehatChild Pediatric Care", "category": "Health", "service": "Child Specialist", "areas": ["North Nazimabad", "Nazimabad", "Gulistan-e-Jauhar"], "rating": 4.7, "reviews": 119, "verified": true, "experienceYears": 11, "startingPrice": 1800, "maxPrice": 3500, "description": "Newborn check-ups, vaccination guidance, and seasonal illness care for children.", "services": ["Child consultation", "Growth monitoring", "Vaccination advice"], "languages": ["Urdu", "English"], "availability": "Mon–Sat, 5pm–9pm" },
  
  //   // ===== Bills & Top-ups (6) =====
  //   { "id": 13, "name": "QuickPay Bills Desk", "category": "Bills & Top-ups", "service": "Utility Bill Payment", "areas": ["Saddar", "Gulshan-e-Iqbal", "Korangi", "Nazimabad"], "rating": 4.2, "reviews": 87, "verified": true, "experienceYears": 3, "startingPrice": 50, "maxPrice": 300, "description": "Pay electricity, gas, water and internet bills. Service fee shown before you pay.", "services": ["Electricity and gas bills", "Water and internet bills", "Payment receipt"], "languages": ["Urdu", "English"], "availability": "Mon–Sat, 10am–7pm" },
  //   { "id": 14, "name": "TopUp Point Karachi", "category": "Bills & Top-ups", "service": "Mobile Top-up", "areas": ["Saddar", "Clifton", "Malir", "Gulistan-e-Jauhar"], "rating": 4.1, "reviews": 39, "verified": false, "experienceYears": 2, "startingPrice": 20, "maxPrice": 200, "description": "Prepaid load, data packages and mobile wallet top-ups for all networks.", "services": ["Prepaid load", "Data packages", "Wallet top-up"], "languages": ["Urdu"], "availability": "Every day, 9am–10pm" },
  //   { "id": 15, "name": "AsaanPay Utility Hub", "category": "Bills & Top-ups", "service": "Utility Bill Payment", "areas": ["DHA", "Clifton", "PECHS", "Saddar"], "rating": 4.6, "reviews": 112, "verified": true, "experienceYears": 5, "startingPrice": 50, "maxPrice": 250, "description": "Same-day K-Electric, SSGC, and PTCL bill clearance with instant digital confirmation.", "services": ["K-Electric & SSGC bills", "PTCL & fiber internet bills", "SMS confirmation"], "languages": ["Urdu", "English"], "availability": "Every day, 9am–9pm" },
  //   { "id": 16, "name": "Raftar Mobile & Wallet", "category": "Bills & Top-ups", "service": "Mobile Top-up", "areas": ["North Nazimabad", "Nazimabad", "Gulshan-e-Iqbal"], "rating": 4.5, "reviews": 68, "verified": true, "experienceYears": 4, "startingPrice": 30, "maxPrice": 200, "description": "Instant Jazz, Telenor, Zong, and Ufone bundles plus EasyPaisa and JazzCash deposits.", "services": ["All-network super cards", "EasyPaisa & JazzCash", "Postpaid bill payment"], "languages": ["Urdu"], "availability": "Every day, 8am–11pm" },
  //   { "id": 17, "name": "Karachi Net & Cable Pay", "category": "Bills & Top-ups", "service": "Internet & Cable Bills", "areas": ["Gulistan-e-Jauhar", "Malir", "Korangi", "PECHS"], "rating": 4.4, "reviews": 54, "verified": true, "experienceYears": 4, "startingPrice": 50, "maxPrice": 200, "description": "Renew StormFiber, Nayatel, Optix, and local cable subscriptions without leaving home.", "services": ["Fiber internet renewal", "Cable TV subscription", "Doorstep receipt"], "languages": ["Urdu", "English"], "availability": "Mon–Sat, 10am–8pm" },
  //   { "id": 18, "name": "SmartChallan & Tax Assist", "category": "Bills & Top-ups", "service": "Challan & Fee Payment", "areas": ["DHA", "Saddar", "Gulshan-e-Iqbal", "North Nazimabad"], "rating": 4.7, "reviews": 73, "verified": true, "experienceYears": 6, "startingPrice": 100, "maxPrice": 500, "description": "Pay traffic e-challans, school fee vouchers, and government utility dues with verified slips.", "services": ["Traffic e-challan payment", "School & university vouchers", "Stamped receipt copy"], "languages": ["Urdu", "English"], "availability": "Mon–Sat, 9am–6pm" }]
  













  /* Sample provider data: 6 providers in every sub-category (96 total).
   Kept in JavaScript so the project works without a server. */
var PROVIDERS = [
  // ===== HOME SERVICES (36 providers: 6 per sub-category) =====
  // 1. Home Cleaning (6)
  { "id": 1, "name": "Ayesha Home Care", "category": "Home Services", "service": "Home Cleaning", "areas": ["Gulshan-e-Iqbal", "North Nazimabad", "PECHS"], "rating": 4.8, "reviews": 126, "verified": true, "experienceYears": 6, "startingPrice": 2500, "maxPrice": 6000, "description": "Deep cleaning, kitchen and bathroom sanitising, and sofa and carpet care for apartments and houses.", "services": ["Deep cleaning", "Kitchen and bathroom cleaning", "Sofa and carpet shampoo"], "languages": ["Urdu", "English"], "availability": "Mon–Sat, 9am–6pm" },
  { "id": 2, "name": "SafaiPlus Karachi", "category": "Home Services", "service": "Home Cleaning", "areas": ["DHA", "Clifton", "PECHS"], "rating": 4.7, "reviews": 98, "verified": true, "experienceYears": 5, "startingPrice": 3000, "maxPrice": 8000, "description": "Full house move-in cleaning, floor polishing, and window washing with eco-safe supplies.", "services": ["Move-in deep clean", "Marble floor polishing", "Window and balcony wash"], "languages": ["Urdu", "English"], "availability": "Every day, 9am–7pm" },
  { "id": 3, "name": "SparkleMaid Services", "category": "Home Services", "service": "Home Cleaning", "areas": ["Gulistan-e-Jauhar", "Malir", "Korangi"], "rating": 4.4, "reviews": 64, "verified": false, "experienceYears": 4, "startingPrice": 1800, "maxPrice": 4500, "description": "Reliable daily or weekly apartment cleaning, dusting, and kitchen degreasing.", "services": ["Weekly flat cleaning", "Kitchen degreasing", "Bathroom sanitization"], "languages": ["Urdu"], "availability": "Mon–Sat, 10am–6pm" },
  { "id": 4, "name": "CleanNest Sofa & Rug", "category": "Home Services", "service": "Home Cleaning", "areas": ["North Nazimabad", "Nazimabad", "Gulshan-e-Iqbal"], "rating": 4.6, "reviews": 83, "verified": true, "experienceYears": 7, "startingPrice": 2000, "maxPrice": 5500, "description": "Steam sofa shampoo, mattress sanitization, and Persian carpet washing at home.", "services": ["Sofa steam wash", "Mattress cleaning", "Carpet shampooing"], "languages": ["Urdu", "Punjabi"], "availability": "Every day, 9am–8pm" },
  { "id": 5, "name": "Royal Shine Cleaners", "category": "Home Services", "service": "Home Cleaning", "areas": ["DHA", "Clifton", "Saddar"], "rating": 4.9, "reviews": 142, "verified": true, "experienceYears": 9, "startingPrice": 3500, "maxPrice": 9500, "description": "Trained female and male cleaning teams for bungalows, offices, and post-renovation cleanups.", "services": ["Bungalow deep clean", "Post-renovation cleanup", "Curtain steam clean"], "languages": ["Urdu", "English"], "availability": "Mon–Sat, 8am–6pm" },
  { "id": 6, "name": "PakClean Housekeeping", "category": "Home Services", "service": "Home Cleaning", "areas": ["PECHS", "Gulshan-e-Iqbal", "Gulistan-e-Jauhar"], "rating": 4.5, "reviews": 57, "verified": true, "experienceYears": 4, "startingPrice": 2200, "maxPrice": 5000, "description": "Affordable family home cleaning packages including kitchen cabinets and ceiling fans.", "services": ["Full flat cleaning", "Kitchen cabinet wash", "Water tank scrub"], "languages": ["Urdu", "Sindhi"], "availability": "Every day, 9am–6pm" },

  // 2. Electrician (6)
  { "id": 7, "name": "Bilal Electric Works", "category": "Home Services", "service": "Electrician", "areas": ["DHA", "Clifton", "PECHS"], "rating": 4.6, "reviews": 94, "verified": true, "experienceYears": 9, "startingPrice": 1000, "maxPrice": 5000, "description": "Wiring repair, fan and light installation, circuit breaker fixes and load checks.", "services": ["Wiring and rewiring", "Fan and light fitting", "Breaker and meter fixes"], "languages": ["Urdu", "Sindhi"], "availability": "Every day, 8am–9pm" },
  { "id": 8, "name": "VoltMaster Electricals", "category": "Home Services", "service": "Electrician", "areas": ["Gulshan-e-Iqbal", "Gulistan-e-Jauhar", "Nazimabad"], "rating": 4.8, "reviews": 131, "verified": true, "experienceYears": 11, "startingPrice": 800, "maxPrice": 4500, "description": "UPS and inverter wiring, short-circuit tracing, and LED panel installation.", "services": ["UPS and inverter setup", "Short-circuit repair", "LED light installation"], "languages": ["Urdu", "English"], "availability": "Every day, 9am–10pm" },
  { "id": 9, "name": "Imran Power Solutions", "category": "Home Services", "service": "Electrician", "areas": ["North Nazimabad", "Nazimabad", "Saddar"], "rating": 4.5, "reviews": 76, "verified": true, "experienceYears": 8, "startingPrice": 700, "maxPrice": 4000, "description": "Distribution board upgrades, voltage stabilizer fitting, and emergency fault repair.", "services": ["DB box repair", "Stabilizer installation", "Emergency fault fix"], "languages": ["Urdu"], "availability": "Every day, 8am–11pm" },
  { "id": 10, "name": "BrightSpark Technicians", "category": "Home Services", "service": "Electrician", "areas": ["DHA", "Clifton", "Saddar", "PECHS"], "rating": 4.7, "reviews": 88, "verified": true, "experienceYears": 7, "startingPrice": 1200, "maxPrice": 6000, "description": "Chandelier mounting, smart switch installation, and three-phase load balancing.", "services": ["Chandelier fitting", "Smart switch setup", "3-phase load check"], "languages": ["Urdu", "English"], "availability": "Mon–Sat, 9am–8pm" },
  { "id": 11, "name": "Tariq Wire & Switch Fix", "category": "Home Services", "service": "Electrician", "areas": ["Korangi", "Malir", "Gulistan-e-Jauhar"], "rating": 4.3, "reviews": 49, "verified": false, "experienceYears": 6, "startingPrice": 600, "maxPrice": 3500, "description": "Socket replacement, water motor switch repair, and ceiling fan capacitor fixes.", "services": ["Socket and switch repair", "Water pump wiring", "Fan regulator fix"], "languages": ["Urdu", "Punjabi"], "availability": "Every day, 9am–8pm" },
  { "id": 12, "name": "SafeCurrent Karachi", "category": "Home Services", "service": "Electrician", "areas": ["Gulshan-e-Iqbal", "North Nazimabad", "PECHS"], "rating": 4.7, "reviews": 105, "verified": true, "experienceYears": 10, "startingPrice": 900, "maxPrice": 5500, "description": "Earthing installation, surge protection, and complete home electrical safety inspections.", "services": ["Earthing and grounding", "Surge protector install", "Safety inspection"], "languages": ["Urdu", "English"], "availability": "Mon–Sat, 9am–7pm" },

  // 3. Plumber (6)
  { "id": 13, "name": "Noor Plumbing Solutions", "category": "Home Services", "service": "Plumber", "areas": ["Gulistan-e-Jauhar", "Gulshan-e-Iqbal", "Malir"], "rating": 4.4, "reviews": 71, "verified": false, "experienceYears": 7, "startingPrice": 800, "maxPrice": 4500, "description": "Leak repair, tap and geyser fitting, drain unblocking and water tank cleaning.", "services": ["Leak repair", "Tap and geyser fitting", "Drain unblocking"], "languages": ["Urdu", "Punjabi"], "availability": "Every day, 9am–8pm" },
  { "id": 14, "name": "AquaFlow Plumbers", "category": "Home Services", "service": "Plumber", "areas": ["DHA", "Clifton", "PECHS"], "rating": 4.8, "reviews": 119, "verified": true, "experienceYears": 10, "startingPrice": 1200, "maxPrice": 6000, "description": "Concealed pipe leak detection, mixer tap replacement, and pressure pump installation.", "services": ["Concealed leak repair", "Bathroom mixer fitting", "Pressure pump install"], "languages": ["Urdu", "English"], "availability": "Every day, 8am–9pm" },
  { "id": 15, "name": "Javed Sanitary & Pipe", "category": "Home Services", "service": "Plumber", "areas": ["North Nazimabad", "Nazimabad", "Gulshan-e-Iqbal"], "rating": 4.6, "reviews": 84, "verified": true, "experienceYears": 12, "startingPrice": 700, "maxPrice": 4000, "description": "Commode and washbasin installation, PPR pipe welding, and overhead tank float valves.", "services": ["Washbasin and WC fitting", "PPR pipe work", "Tank float valve fix"], "languages": ["Urdu"], "availability": "Every day, 9am–9pm" },
  { "id": 16, "name": "RapidDrain Karachi", "category": "Home Services", "service": "Plumber", "areas": ["Saddar", "PECHS", "Gulshan-e-Iqbal"], "rating": 4.5, "reviews": 62, "verified": true, "experienceYears": 6, "startingPrice": 900, "maxPrice": 4500, "description": "Fast kitchen sink unclogging, main sewerage line clearing, and geyser thermostat repair.", "services": ["Kitchen sink unclogging", "Main line clearing", "Geyser servicing"], "languages": ["Urdu", "Sindhi"], "availability": "Every day, 8am–10pm" },
  { "id": 17, "name": "Haris Water & Geyser", "category": "Home Services", "service": "Plumber", "areas": ["Korangi", "Malir", "Gulistan-e-Jauhar"], "rating": 4.4, "reviews": 53, "verified": true, "experienceYears": 8, "startingPrice": 750, "maxPrice": 3800, "description": "Instant and gas geyser installation, water motor replacement, and roof tank piping.", "services": ["Instant geyser install", "Water motor fitting", "Roof tank piping"], "languages": ["Urdu"], "availability": "Mon–Sat, 9am–7pm" },
  { "id": 18, "name": "Metro Sanitary Works", "category": "Home Services", "service": "Plumber", "areas": ["DHA", "Clifton", "Saddar"], "rating": 4.7, "reviews": 97, "verified": true, "experienceYears": 9, "startingPrice": 1100, "maxPrice": 5500, "description": "Complete bathroom renovation plumbing, rain shower fitting, and water filter connections.", "services": ["Shower panel fitting", "RO filter connection", "Bathroom remodeling"], "languages": ["Urdu", "English"], "availability": "Mon–Sat, 9am–8pm" },

  // 4. AC Repair (6)
  { "id": 19, "name": "CoolBreeze AC Service", "category": "Home Services", "service": "AC Repair", "areas": ["DHA", "Clifton", "Saddar", "North Nazimabad"], "rating": 4.7, "reviews": 158, "verified": true, "experienceYears": 8, "startingPrice": 1800, "maxPrice": 9000, "description": "AC servicing, gas refilling, installation and repair for split and window units.", "services": ["AC servicing", "Gas refilling", "Installation"], "languages": ["Urdu", "English"], "availability": "Every day, 10am–8pm" },
  { "id": 20, "name": "ArcticAir Cooling Care", "category": "Home Services", "service": "AC Repair", "areas": ["Gulshan-e-Iqbal", "PECHS", "Gulistan-e-Jauhar"], "rating": 4.8, "reviews": 143, "verified": true, "experienceYears": 10, "startingPrice": 1500, "maxPrice": 8500, "description": "Master jet-wash service, R410/R22 gas top-up, and DC inverter PCB card repair.", "services": ["Master jet wash", "R410 & R22 gas refill", "Inverter PCB repair"], "languages": ["Urdu", "English"], "availability": "Every day, 9am–9pm" },
  { "id": 21, "name": "FrostLine HVAC Karachi", "category": "Home Services", "service": "AC Repair", "areas": ["DHA", "Clifton", "PECHS"], "rating": 4.9, "reviews": 176, "verified": true, "experienceYears": 12, "startingPrice": 2000, "maxPrice": 11000, "description": "Split and cabinet AC installation, copper piping, and annual maintenance contracts.", "services": ["Split AC installation", "Copper piping", "Annual maintenance"], "languages": ["Urdu", "English"], "availability": "Mon–Sat, 9am–8pm" },
  { "id": 22, "name": "Salman Cooling Technicians", "category": "Home Services", "service": "AC Repair", "areas": ["North Nazimabad", "Nazimabad", "Gulshan-e-Iqbal"], "rating": 4.5, "reviews": 79, "verified": true, "experienceYears": 7, "startingPrice": 1400, "maxPrice": 7000, "description": "Water leakage fix, outdoor compressor repair, and seasonal AC tune-ups.", "services": ["Indoor water leak fix", "Compressor repair", "Seasonal tune-up"], "languages": ["Urdu"], "availability": "Every day, 10am–9pm" },
  { "id": 23, "name": "ChillZone AC & Fridge", "category": "Home Services", "service": "AC Repair", "areas": ["Korangi", "Malir", "Gulistan-e-Jauhar"], "rating": 4.4, "reviews": 61, "verified": false, "experienceYears": 6, "startingPrice": 1300, "maxPrice": 6500, "description": "Affordable AC wash, gas charging, and cooling coil repair at your doorstep.", "services": ["General AC wash", "Gas charging", "Cooling coil fix"], "languages": ["Urdu", "Sindhi"], "availability": "Every day, 9am–8pm" },
  { "id": 24, "name": "PolarTech Inverter Experts", "category": "Home Services", "service": "AC Repair", "areas": ["Saddar", "PECHS", "Gulshan-e-Iqbal", "DHA"], "rating": 4.6, "reviews": 92, "verified": true, "experienceYears": 9, "startingPrice": 1700, "maxPrice": 9500, "description": "Specialists in Gree, Haier, Dawlance, and Kenwood inverter AC diagnostics and repair.", "services": ["Inverter error code fix", "Gas leak brazing", "AC relocation"], "languages": ["Urdu", "English"], "availability": "Mon–Sat, 10am–8pm" },
  // 5. Carpenter (6)
  { "id": 25, "name": "Karim Carpentry Works", "category": "Home Services", "service": "Carpenter", "areas": ["North Nazimabad", "Nazimabad", "Gulshan-e-Iqbal", "Korangi"], "rating": 4.5, "reviews": 52, "verified": true, "experienceYears": 13, "startingPrice": 1500, "maxPrice": 12000, "description": "Custom furniture, door and window repair, kitchen cabinets and wardrobe fitting.", "services": ["Furniture repair", "Door and window fixing", "Kitchen cabinets"], "languages": ["Urdu", "Sindhi"], "availability": "Mon–Sat, 9am–7pm" },
  { "id": 26, "name": "WoodCraft Karachi", "category": "Home Services", "service": "Carpenter", "areas": ["DHA", "Clifton", "PECHS"], "rating": 4.8, "reviews": 89, "verified": true, "experienceYears": 11, "startingPrice": 2000, "maxPrice": 18000, "description": "Custom wardrobes, TV consoles, wooden door locks, and hydraulic hinge replacements.", "services": ["Custom wardrobes", "Door lock & hinge fix", "TV console mounting"], "languages": ["Urdu", "English"], "availability": "Mon–Sat, 10am–7pm" },
  { "id": 27, "name": "Zafar Furniture & Doors", "category": "Home Services", "service": "Carpenter", "areas": ["Gulshan-e-Iqbal", "Gulistan-e-Jauhar", "Malir"], "rating": 4.4, "reviews": 47, "verified": false, "experienceYears": 9, "startingPrice": 1200, "maxPrice": 9000, "description": "Bed frame repair, drawer channel replacement, and aluminum/wooden window mesh fitting.", "services": ["Bed and sofa frame fix", "Drawer slider repair", "Mosquito mesh fitting"], "languages": ["Urdu"], "availability": "Every day, 9am–7pm" },
  { "id": 28, "name": "FineGrain Interiors", "category": "Home Services", "service": "Carpenter", "areas": ["PECHS", "Saddar", "DHA", "Clifton"], "rating": 4.7, "reviews": 74, "verified": true, "experienceYears": 10, "startingPrice": 1800, "maxPrice": 15000, "description": "Modular kitchen cabinetry, wall shelving, and wooden partition installation.", "services": ["Modular kitchen work", "Floating wall shelves", "Wooden partitions"], "languages": ["Urdu", "English"], "availability": "Mon–Sat, 9am–6pm" },
  { "id": 29, "name": "Aslam Wood Repair", "category": "Home Services", "service": "Carpenter", "areas": ["North Nazimabad", "Nazimabad", "Saddar"], "rating": 4.5, "reviews": 63, "verified": true, "experienceYears": 14, "startingPrice": 1000, "maxPrice": 8000, "description": "Door alignment, lock cylinder changes, and dining chair restoration at home.", "services": ["Door planing & lock fix", "Chair & table repair", "Cupboard latch fix"], "languages": ["Urdu", "Punjabi"], "availability": "Mon–Sat, 9am–8pm" },
  { "id": 30, "name": "ModernWood Studio", "category": "Home Services", "service": "Carpenter", "areas": ["Gulshan-e-Iqbal", "PECHS", "Gulistan-e-Jauhar"], "rating": 4.6, "reviews": 58, "verified": true, "experienceYears": 8, "startingPrice": 1600, "maxPrice": 14000, "description": "Study tables, shoe racks, curtain rod installation, and laminate sheet repairs.", "services": ["Study tables & racks", "Curtain rod fitting", "Laminate repair"], "languages": ["Urdu", "English"], "availability": "Every day, 10am–7pm" },
  // 6. Painter (6)
  { "id": 31, "name": "Bright Walls Painters", "category": "Home Services", "service": "Painter", "areas": ["DHA", "Clifton", "PECHS", "Gulistan-e-Jauhar"], "rating": 4.4, "reviews": 77, "verified": false, "experienceYears": 8, "startingPrice": 5000, "maxPrice": 60000, "description": "Interior and exterior painting, polish and wall repair with clean-up included.", "services": ["Interior painting", "Exterior painting", "Wall putty and repair"], "languages": ["Urdu", "English"], "availability": "Every day, 9am–6pm" },
  { "id": 32, "name": "ColorCraft Home Paint", "category": "Home Services", "service": "Painter", "areas": ["Gulshan-e-Iqbal", "PECHS", "North Nazimabad"], "rating": 4.8, "reviews": 112, "verified": true, "experienceYears": 11, "startingPrice": 4500, "maxPrice": 55000, "description": "Plastic emulsion, matte finish, dampness treatment, and single-room refresh packages.", "services": ["Single room painting", "Dampness & seepage fix", "Matte emulsion finish"], "languages": ["Urdu", "English"], "availability": "Mon–Sat, 9am–6pm" },
  { "id": 33, "name": "RoyalCoat Finishers", "category": "Home Services", "service": "Painter", "areas": ["DHA", "Clifton", "Saddar"], "rating": 4.7, "reviews": 93, "verified": true, "experienceYears": 10, "startingPrice": 6000, "maxPrice": 75000, "description": "Texture accent walls, wooden door spirit/lacquer polish, and weather-shield exterior coats.", "services": ["Feature texture walls", "Wood & door polish", "Weather-shield exterior"], "languages": ["Urdu", "English"], "availability": "Mon–Sat, 9am–6pm" },
  { "id": 34, "name": "Nadeem Paint & Polish", "category": "Home Services", "service": "Painter", "areas": ["Nazimabad", "North Nazimabad", "Gulshan-e-Iqbal"], "rating": 4.5, "reviews": 68, "verified": true, "experienceYears": 12, "startingPrice": 3500, "maxPrice": 40000, "description": "Budget-friendly distemper, ceiling whitening, and gate/grill enamel painting.", "services": ["Ceiling whitening", "Gate & grill enamel", "Full apartment paint"], "languages": ["Urdu"], "availability": "Every day, 9am–6pm" },
  { "id": 35, "name": "FreshLook Wall Care", "category": "Home Services", "service": "Painter", "areas": ["Gulistan-e-Jauhar", "Malir", "Korangi"], "rating": 4.4, "reviews": 51, "verified": true, "experienceYears": 7, "startingPrice": 4000, "maxPrice": 45000, "description": "Crack filling, skim coating, and fast dust-free room repainting for families.", "services": ["Crack & plaster repair", "Skim coating", "Fast room repaint"], "languages": ["Urdu", "Sindhi"], "availability": "Mon–Sat, 9am–6pm" },
  { "id": 36, "name": "PrimeHue Decorators", "category": "Home Services", "service": "Painter", "areas": ["PECHS", "Gulshan-e-Iqbal", "DHA"], "rating": 4.6, "reviews": 84, "verified": true, "experienceYears": 9, "startingPrice": 5500, "maxPrice": 65000, "description": "Dulux and Nippon certified applicators with furniture covering and spotless post-job cleanup.", "services": ["Dulux & Nippon finishes", "Furniture masking", "Roof heat-proofing"], "languages": ["Urdu", "English"], "availability": "Mon–Sat, 9am–6pm" },
  // ===== HEALTH (24 providers: 6 per sub-category) =====
  // 7. General Physician (6)
  { "id": 37, "name": "Dr. Sana Family Clinic", "category": "Health", "service": "General Physician", "areas": ["Gulshan-e-Iqbal", "PECHS", "Nazimabad"], "rating": 4.9, "reviews": 212, "verified": true, "experienceYears": 12, "startingPrice": 1500, "maxPrice": 3000, "description": "General consultation for families, routine check-ups, and follow-up care.", "services": ["General consultation", "Routine check-ups", "Follow-up visits"], "languages": ["Urdu", "English"], "availability": "Mon–Fri, 4pm–9pm" },
  { "id": 38, "name": "Dr. Tariq Mahmood (Home Visits)", "category": "Health", "service": "General Physician", "areas": ["DHA", "Clifton", "Saddar"], "rating": 4.8, "reviews": 146, "verified": true, "experienceYears": 15, "startingPrice": 2500, "maxPrice": 4500, "description": "Senior internal medicine physician offering home visits for fever, hypertension, and diabetes.", "services": ["Home doctor visit", "BP & diabetes care", "Senior citizen check-up"], "languages": ["Urdu", "English"], "availability": "Every day, 11am–9pm" },
  { "id": 39, "name": "Dr. Hina Kamran Clinic", "category": "Health", "service": "General Physician", "areas": ["North Nazimabad", "Nazimabad", "Gulshan-e-Iqbal"], "rating": 4.7, "reviews": 118, "verified": true, "experienceYears": 9, "startingPrice": 1200, "maxPrice": 2500, "description": "Women and family healthcare, seasonal flu, migraine, and gastric consultations.", "services": ["Family check-up", "Women's general health", "Fever & flu care"], "languages": ["Urdu", "English"], "availability": "Mon–Sat, 5pm–9pm" },
  { "id": 40, "name": "Al-Shifa Home Doctors", "category": "Health", "service": "General Physician", "areas": ["Gulistan-e-Jauhar", "Malir", "Korangi"], "rating": 4.6, "reviews": 89, "verified": true, "experienceYears": 8, "startingPrice": 1500, "maxPrice": 3500, "description": "On-call MBBS doctors for home visits, nebulization, and urgent primary care.", "services": ["Urgent home visit", "Nebulization & vitals", "Prescription review"], "languages": ["Urdu", "Sindhi"], "availability": "Every day, 9am–11pm" },
  { "id": 41, "name": "Dr. Bilal Ahmed Medical Care", "category": "Health", "service": "General Physician", "areas": ["PECHS", "DHA", "Gulshan-e-Iqbal"], "rating": 4.8, "reviews": 134, "verified": true, "experienceYears": 11, "startingPrice": 1800, "maxPrice": 3500, "description": "Preventive health screenings, thyroid and cholesterol management, and home follow-ups.", "services": ["Preventive screening", "Thyroid & lipid care", "Home consultation"], "languages": ["Urdu", "English"], "availability": "Mon–Sat, 3pm–8pm" },
  { "id": 42, "name": "SehatFirst Family Physicians", "category": "Health", "service": "General Physician", "areas": ["Saddar", "Clifton", "PECHS"], "rating": 4.5, "reviews": 74, "verified": true, "experienceYears": 7, "startingPrice": 1400, "maxPrice": 3000, "description": "Same-day home and clinic consultations for acute infections, allergies, and routine check-ups.", "services": ["Same-day check-up", "Allergy & asthma care", "Lab report review"], "languages": ["Urdu", "English"], "availability": "Every day, 10am–9pm" },
  // 8. Home Nursing (6)
  { "id": 43, "name": "CareAtHome Nursing", "category": "Health", "service": "Home Nursing", "areas": ["DHA", "Clifton", "Gulistan-e-Jauhar"], "rating": 4.5, "reviews": 63, "verified": true, "experienceYears": 5, "startingPrice": 2000, "maxPrice": 7000, "description": "Injections, dressing, vitals monitoring and elderly care at home.", "services": ["Injections and IV", "Wound dressing", "Elderly care"], "languages": ["Urdu"], "availability": "Every day, 24 hours" },
  { "id": 44, "name": "Noorani Nursing Bureau", "category": "Health", "service": "Home Nursing", "areas": ["Gulshan-e-Iqbal", "PECHS", "North Nazimabad"], "rating": 4.8, "reviews": 112, "verified": true, "experienceYears": 9, "startingPrice": 1500, "maxPrice": 6500, "description": "Certified male and female nurses for IV drips, surgical wound dressing, and 12-hour shifts.", "services": ["IV drip & cannula", "Post-op wound dressing", "12-hour nursing shift"], "languages": ["Urdu", "English"], "availability": "Every day, 24 hours" },
  { "id": 45, "name": "ShifaCare Patient Attendants", "category": "Health", "service": "Home Nursing", "areas": ["North Nazimabad", "Nazimabad", "Saddar"], "rating": 4.6, "reviews": 78, "verified": true, "experienceYears": 7, "startingPrice": 1200, "maxPrice": 5500, "description": "Trained patient attendants for elderly mobility, catheter care, and blood sugar monitoring.", "services": ["Elderly home care", "Catheter & NG care", "Vitals & sugar tracking"], "languages": ["Urdu"], "availability": "Every day, 24 hours" },
  { "id": 46, "name": "MediNurse Karachi", "category": "Health", "service": "Home Nursing", "areas": ["DHA", "Clifton", "PECHS", "Saddar"], "rating": 4.9, "reviews": 139, "verified": true, "experienceYears": 10, "startingPrice": 2200, "maxPrice": 8000, "description": "Hospital-grade home nursing for stroke recovery, ICU step-down care, and IV antibiotics.", "services": ["IV antibiotic therapy", "Stroke patient care", "Bed sore dressing"], "languages": ["Urdu", "English"], "availability": "Every day, 24 hours" },
  { "id": 47, "name": "ApnaGhar Nursing Services", "category": "Health", "service": "Home Nursing", "areas": ["Gulistan-e-Jauhar", "Malir", "Korangi"], "rating": 4.4, "reviews": 52, "verified": true, "experienceYears": 6, "startingPrice": 1000, "maxPrice": 5000, "description": "Quick doorstep IM/IV injections, stitches removal, and blood pressure checks.", "services": ["IM & IV injections", "Stitches removal", "BP & oxygen check"], "languages": ["Urdu", "Sindhi"], "availability": "Every day, 8am–11pm" },
  { "id": 48, "name": "Mother & Newborn Home Care", "category": "Health", "service": "Home Nursing", "areas": ["Gulshan-e-Iqbal", "DHA", "PECHS"], "rating": 4.7, "reviews": 85, "verified": true, "experienceYears": 8, "startingPrice": 2000, "maxPrice": 6000, "description": "Post-delivery mother care, C-section dressing, and newborn jaundice/weight monitoring.", "services": ["Post-natal mother care", "C-section dressing", "Newborn care support"], "languages": ["Urdu", "English"], "availability": "Mon–Sat, 9am–8pm" },

  // 9. Lab Tests (6)
  { "id": 49, "name": "LabLink Sample Collection", "category": "Health", "service": "Lab Tests at Home", "areas": ["Gulshan-e-Iqbal", "North Nazimabad", "Korangi", "Malir"], "rating": 4.3, "reviews": 48, "verified": false, "experienceYears": 4, "startingPrice": 500, "maxPrice": 4000, "description": "Home sample collection for common lab tests with reports sent by WhatsApp.", "services": ["Blood tests", "Urine tests", "Report delivery"], "languages": ["Urdu", "English"], "availability": "Every day, 7am-2pm" },
  { "id": 50, "name": "Metro Diagnostics Karachi", "category": "Health", "service": "Lab Tests at Home", "areas": ["PECHS", "Gulshan-e-Iqbal", "DHA", "Clifton"], "rating": 4.8, "reviews": 132, "verified": true, "experienceYears": 8, "startingPrice": 700, "maxPrice": 6000, "description": "Certified phlebotomists for CBC, lipid profile, HbA1c, and thyroid tests at home.", "services": ["CBC & sugar profile", "Thyroid & liver tests", "Same-day PDF report"], "languages": ["Urdu", "English"], "availability": "Every day, 7am-9pm" },
  { "id": 51, "name": "QuickTest Home Labs", "category": "Health", "service": "Lab Tests at Home", "areas": ["North Nazimabad", "Nazimabad", "Gulistan-e-Jauhar"], "rating": 4.6, "reviews": 87, "verified": true, "experienceYears": 6, "startingPrice": 600, "maxPrice": 5000, "description": "Fasting blood sample collection at dawn with sterile single-use kits.", "services": ["Fasting blood sugar", "Vitamin D & B12", "Urine & stool routine"], "languages": ["Urdu"], "availability": "Every day, 6:30am-4pm" },
  { "id": 52, "name": "Chughtai Partner Home Care", "category": "Health", "service": "Lab Tests at Home", "areas": ["DHA", "Clifton", "Saddar", "PECHS"], "rating": 4.9, "reviews": 164, "verified": true, "experienceYears": 10, "startingPrice": 800, "maxPrice": 8500, "description": "Accredited diagnostic sample pickup with online portal and WhatsApp report delivery.", "services": ["Full body check-up", "Hormone & PCR tests", "Digital lab report"], "languages": ["Urdu", "English"], "availability": "Every day, 7am-10pm" },
  { "id": 53, "name": "Al-Razi Mobile Phlebotomy", "category": "Health", "service": "Lab Tests at Home", "areas": ["Korangi", "Malir", "Gulistan-e-Jauhar"], "rating": 4.5, "reviews": 61, "verified": true, "experienceYears": 5, "startingPrice": 500, "maxPrice": 3800, "description": "Affordable doorstep blood testing for elderly and bedridden patients.", "services": ["Senior citizen blood tests", "Dengue & malaria tests", "Home sample pickup"], "languages": ["Urdu", "Sindhi"], "availability": "Every day, 7am-6pm" },
  { "id": 54, "name": "BioCheck Diagnostics", "category": "Health", "service": "Lab Tests at Home", "areas": ["Gulshan-e-Iqbal", "PECHS", "Nazimabad"], "rating": 4.7, "reviews": 95, "verified": true, "experienceYears": 7, "startingPrice": 650, "maxPrice": 5500, "description": "Accurate pathology and biochemistry lab tests collected from your living room.", "services": ["Kidney & liver profile", "Cholesterol screening", "WhatsApp report"], "languages": ["Urdu", "English"], "availability": "Mon-Sat, 7am-8pm" },

  // 10. Dentist (6)
  { "id": 55, "name": "SmileCare Dental Visits", "category": "Health", "service": "Dentist", "areas": ["Gulshan-e-Iqbal", "PECHS", "Saddar"], "rating": 4.7, "reviews": 91, "verified": true, "experienceYears": 9, "startingPrice": 1500, "maxPrice": 8000, "description": "Dental check-ups, scaling and fillings by appointment.", "services": ["Check-up", "Teeth scaling", "Fillings"], "languages": ["Urdu", "English"], "availability": "Mon-Sat, 5pm-9pm" },
  { "id": 56, "name": "PearlWhite Dental Studio", "category": "Health", "service": "Dentist", "areas": ["DHA", "Clifton", "PECHS"], "rating": 4.9, "reviews": 148, "verified": true, "experienceYears": 11, "startingPrice": 2500, "maxPrice": 15000, "description": "Ultrasonic scaling, painless root canal, teeth whitening, and ceramic crowns.", "services": ["Teeth whitening", "Painless root canal", "Ultrasonic scaling"], "languages": ["Urdu", "English"], "availability": "Mon-Sat, 12pm-9pm" },
  { "id": 57, "name": "Dr. Usman Dental Care", "category": "Health", "service": "Dentist", "areas": ["North Nazimabad", "Nazimabad", "Gulshan-e-Iqbal"], "rating": 4.6, "reviews": 83, "verified": true, "experienceYears": 8, "startingPrice": 1200, "maxPrice": 7000, "description": "Family dentistry, tooth extraction, composite fillings, and denture adjustments.", "services": ["Composite fillings", "Tooth extraction", "Denture fitting"], "languages": ["Urdu"], "availability": "Mon-Sat, 4pm-9pm" },
  { "id": 58, "name": "BrightSmile Orthodontics", "category": "Health", "service": "Dentist", "areas": ["DHA", "Clifton", "Saddar"], "rating": 4.8, "reviews": 117, "verified": true, "experienceYears": 10, "startingPrice": 2000, "maxPrice": 20000, "description": "Braces, clear aligners, pediatric dental check-ups, and gum care.", "services": ["Braces & aligners", "Kids dental check-up", "Gum treatment"], "languages": ["Urdu", "English"], "availability": "Tue-Sun, 2pm-8pm" },
  { "id": 59, "name": "CareDent Family Clinic", "category": "Health", "service": "Dentist", "areas": ["Gulistan-e-Jauhar", "Malir", "Korangi"], "rating": 4.5, "reviews": 64, "verified": false, "experienceYears": 6, "startingPrice": 1000, "maxPrice": 6000, "description": "Affordable dental consultations, cavity fillings, and toothache relief.", "services": ["Toothache emergency", "Cavity fillings", "Scaling & polishing"], "languages": ["Urdu", "Sindhi"], "availability": "Every day, 5pm-10pm" },
  { "id": 60, "name": "Al-Meezan Dental Surgeons", "category": "Health", "service": "Dentist", "areas": ["PECHS", "Gulshan-e-Iqbal", "Gulistan-e-Jauhar"], "rating": 4.7, "reviews": 99, "verified": true, "experienceYears": 12, "startingPrice": 1800, "maxPrice": 12000, "description": "Wisdom tooth surgery, crown and bridge work, and digital dental X-rays.", "services": ["Wisdom tooth care", "Crown & bridge", "Scaling & polishing"], "languages": ["Urdu", "English"], "availability": "Mon-Sat, 3pm-9pm" },

  // 11. Physiotherapy (6)
  { "id": 61, "name": "RehabPlus Home Physio", "category": "Health", "service": "Physiotherapy", "areas": ["DHA", "Clifton", "PECHS", "Gulshan-e-Iqbal"], "rating": 4.8, "reviews": 84, "verified": true, "experienceYears": 7, "startingPrice": 2200, "maxPrice": 6000, "description": "Post-surgery rehab, back and neck pain therapy, and stroke recovery sessions at home.", "services": ["Back and neck therapy", "Post-surgery rehab", "Mobility exercises"], "languages": ["Urdu", "English"], "availability": "Mon-Sat, 10am-7pm" },
  { "id": 62, "name": "Dr. Ayesha Siddiqui DPT", "category": "Health", "service": "Physiotherapy", "areas": ["Gulshan-e-Iqbal", "North Nazimabad", "Nazimabad"], "rating": 4.9, "reviews": 112, "verified": true, "experienceYears": 8, "startingPrice": 2000, "maxPrice": 5000, "description": "Female physiotherapist specializing in sciatica, frozen shoulder, and joint pain.", "services": ["Sciatica & back pain", "Frozen shoulder care", "Women's home physio"], "languages": ["Urdu", "English"], "availability": "Mon-Sat, 11am-6pm" },
  { "id": 63, "name": "ActiveMove Rehab Karachi", "category": "Health", "service": "Physiotherapy", "areas": ["DHA", "Clifton", "Saddar"], "rating": 4.7, "reviews": 73, "verified": true, "experienceYears": 9, "startingPrice": 2500, "maxPrice": 7000, "description": "Sports injury recovery, knee replacement rehab, and electrotherapy at home.", "services": ["Knee rehab", "Sports injury therapy", "TENS & ultrasound"], "languages": ["Urdu", "English"], "availability": "Every day, 10am-8pm" },
  { "id": 64, "name": "Shifa Neuro & Ortho Physio", "category": "Health", "service": "Physiotherapy", "areas": ["Gulistan-e-Jauhar", "Malir", "Korangi"], "rating": 4.6, "reviews": 58, "verified": true, "experienceYears": 6, "startingPrice": 1500, "maxPrice": 4500, "description": "Paralysis and stroke rehabilitation, cervical pain relief, and senior mobility training.", "services": ["Stroke rehabilitation", "Cervical neck relief", "Elderly walking support"], "languages": ["Urdu"], "availability": "Mon-Sat, 9am-7pm" },
  { "id": 65, "name": "FlexCare Home Therapy", "category": "Health", "service": "Physiotherapy", "areas": ["PECHS", "Gulshan-e-Iqbal", "Saddar"], "rating": 4.5, "reviews": 49, "verified": false, "experienceYears": 5, "startingPrice": 1800, "maxPrice": 4800, "description": "Manual therapy, posture correction, and muscle strengthening exercises at home.", "services": ["Posture correction", "Lower back therapy", "Muscle strengthening"], "languages": ["Urdu", "English"], "availability": "Mon-Sat, 12pm-8pm" },
  { "id": 66, "name": "Kinetix Physio Specialists", "category": "Health", "service": "Physiotherapy", "areas": ["North Nazimabad", "Nazimabad", "PECHS"], "rating": 4.7, "reviews": 67, "verified": true, "experienceYears": 7, "startingPrice": 1900, "maxPrice": 5200, "description": "Post-fracture stiffness recovery, arthritis pain management, and home exercise plans.", "services": ["Post-fracture rehab", "Arthritis pain relief", "Home exercise plan"], "languages": ["Urdu", "English"], "availability": "Mon-Sat, 10am-7pm" },

  // 12. Child Specialist (6)
  { "id": 67, "name": "SehatChild Pediatric Care", "category": "Health", "service": "Child Specialist", "areas": ["North Nazimabad", "Nazimabad", "Gulistan-e-Jauhar"], "rating": 4.7, "reviews": 119, "verified": true, "experienceYears": 11, "startingPrice": 1800, "maxPrice": 3500, "description": "Newborn check-ups, vaccination guidance, and seasonal illness care for children.", "services": ["Child consultation", "Growth monitoring", "Vaccination advice"], "languages": ["Urdu", "English"], "availability": "Mon-Sat, 5pm-9pm" },
  { "id": 68, "name": "Dr. Farhan Kids Clinic", "category": "Health", "service": "Child Specialist", "areas": ["DHA", "Clifton", "PECHS"], "rating": 4.9, "reviews": 162, "verified": true, "experienceYears": 14, "startingPrice": 2500, "maxPrice": 4500, "description": "Consultant pediatrician for infants, toddlers, nutrition plans, and chest infections.", "services": ["Newborn & infant care", "Nutrition & diet plan", "Chest & fever care"], "languages": ["Urdu", "English"], "availability": "Mon-Sat, 4pm-8pm" },
{ "id": 69, "name": "LittleSteps Child Health", "category": "Health", "service": "Child Specialist", "areas": ["Gulshan-e-Iqbal", "PECHS", "Saddar"], "rating": 4.8, "reviews": 104, "verified": true, "experienceYears": 9, "startingPrice": 1600, "maxPrice": 3200, "description": "Childhood asthma, allergies, immunization schedule, and home pediatric visits.", "services": ["Immunization check", "Childhood asthma care", "Home pediatric visit"], "languages": ["Urdu", "English"], "availability": "Every day, 5pm-9pm" },
{ "id": 70, "name": "Dr. Nadia Pediatrician", "category": "Health", "service": "Child Specialist", "areas": ["Gulistan-e-Jauhar", "Malir", "Korangi"], "rating": 4.6, "reviews": 78, "verified": true, "experienceYears": 8, "startingPrice": 1500, "maxPrice": 3000, "description": "Friendly pediatric consultations for fever, stomach infections, and growth milestones.", "services": ["Fever & flu treatment", "Stomach & hydration care", "Milestone check-up"], "languages": ["Urdu", "Sindhi"], "availability": "Mon-Sat, 4pm-8pm" },
{ "id": 71, "name": "Bachpan Care Pediatrics", "category": "Health", "service": "Child Specialist", "areas": ["North Nazimabad", "Gulshan-e-Iqbal", "Nazimabad"], "rating": 4.5, "reviews": 63, "verified": false, "experienceYears": 6, "startingPrice": 1400, "maxPrice": 2800, "description": "Routine child check-ups, nebulization guidance, and newborn feeding support.", "services": ["Newborn feeding advice", "Nebulization care", "Routine child check-up"], "languages": ["Urdu"], "availability": "Every day, 6pm-10pm" },
{ "id": 72, "name": "KidsFirst Medical Center", "category": "Health", "service": "Child Specialist", "areas": ["DHA", "Saddar", "PECHS"], "rating": 4.8, "reviews": 127, "verified": true, "experienceYears": 12, "startingPrice": 2200, "maxPrice": 4000, "description": "Comprehensive pediatric care, school health certificates, and allergy testing.", "services": ["School health check", "Allergy & skin rash", "Growth & weight chart"], "languages": ["Urdu", "English"], "availability": "Mon-Sat, 3pm-8pm" },
// 13. Utility Bill Payment (6)
{ "id": 73, "name": "QuickPay Bills Desk", "category": "Bills & Top-ups", "service": "Utility Bill Payment", "areas": ["Saddar", "Gulshan-e-Iqbal", "Korangi", "Nazimabad"], "rating": 4.2, "reviews": 87, "verified": true, "experienceYears": 3, "startingPrice": 50, "maxPrice": 300, "description": "Pay electricity, gas, water and internet bills. Service fee shown before you pay.", "services": ["Electricity and gas bills", "Water and internet bills", "Payment receipt"], "languages": ["Urdu", "English"], "availability": "Mon-Sat, 10am-7pm" },
{ "id": 74, "name": "AsaanPay Utility Hub", "category": "Bills & Top-ups", "service": "Utility Bill Payment", "areas": ["DHA", "Clifton", "PECHS", "Saddar"], "rating": 4.6, "reviews": 112, "verified": true, "experienceYears": 5, "startingPrice": 50, "maxPrice": 250, "description": "Same-day K-Electric, SSGC, and PTCL bill clearance with instant digital confirmation.", "services": ["K-Electric & SSGC bills", "PTCL & water bills", "SMS confirmation"], "languages": ["Urdu", "English"], "availability": "Every day, 9am-9pm" },
{ "id": 75, "name": "CityBill Express Counter", "category": "Bills & Top-ups", "service": "Utility Bill Payment", "areas": ["North Nazimabad", "Gulistan-e-Jauhar", "Malir"], "rating": 4.4, "reviews": 59, "verified": true, "experienceYears": 4, "startingPrice": 50, "maxPrice": 200, "description": "Doorstep collection and online payment for K-Electric, SSGC, and KWSB water bills.", "services": ["K-Electric & KWSB bills", "Sui Gas bill payment", "Printed receipt"], "languages": ["Urdu", "Sindhi"], "availability": "Mon-Sat, 9am-8pm" },
{ "id": 76, "name": "Karachi BillSahulat Point", "category": "Bills & Top-ups", "service": "Utility Bill Payment", "areas": ["Gulshan-e-Iqbal", "PECHS", "Nazimabad"], "rating": 4.5, "reviews": 74, "verified": true, "experienceYears": 5, "startingPrice": 40, "maxPrice": 200, "description": "Pay all monthly household utility bills before due date with WhatsApp slip copy.", "services": ["Electricity bill pay", "Gas & water bill pay", "WhatsApp receipt copy"], "languages": ["Urdu"], "availability": "Every day, 10am-8pm" },
{ "id": 77, "name": "SwiftPay Doorstep Bills", "category": "Bills & Top-ups", "service": "Utility Bill Payment", "areas": ["DHA", "Clifton", "Gulshan-e-Iqbal"], "rating": 4.7, "reviews": 93, "verified": true, "experienceYears": 6, "startingPrice": 60, "maxPrice": 300, "description": "Priority utility bill settlement for busy households and senior citizens.", "services": ["Senior citizen bill service", "Multiple bills bundle", "Stamped bank slip"], "languages": ["Urdu", "English"], "availability": "Mon-Sat, 9am-7pm" },
{ "id": 78, "name": "Al-Madina Bill Center", "category": "Bills & Top-ups", "service": "Utility Bill Payment", "areas": ["Korangi", "Malir", "Saddar"], "rating": 4.3, "reviews": 46, "verified": false, "experienceYears": 3, "startingPrice": 30, "maxPrice": 150, "description": "Low-fee K-Electric and SSGC bill payment with instant reference ID.", "services": ["K-Electric bill", "SSGC gas bill", "Instant receipt"], "languages": ["Urdu"], "availability": "Every day, 9am-9pm" },
// 14. Mobile Top-up (6)
{ "id": 79, "name": "TopUp Point Karachi", "category": "Bills & Top-ups", "service": "Mobile Top-up", "areas": ["Saddar", "Clifton", "Malir", "Gulistan-e-Jauhar"], "rating": 4.1, "reviews": 39, "verified": false, "experienceYears": 2, "startingPrice": 20, "maxPrice": 200, "description": "Prepaid load, data packages and mobile wallet top-ups for all networks.", "services": ["Prepaid load", "Data packages", "Wallet top-up"], "languages": ["Urdu"], "availability": "Every day, 9am-10pm" },
{ "id": 80, "name": "Raftar Mobile & Wallet", "category": "Bills & Top-ups", "service": "Mobile Top-up", "areas": ["North Nazimabad", "Nazimabad", "Gulshan-e-Iqbal"], "rating": 4.5, "reviews": 68, "verified": true, "experienceYears": 4, "startingPrice": 30, "maxPrice": 200, "description": "Instant Jazz, Telenor, Zong, and Ufone bundles plus EasyPaisa and JazzCash deposits.", "services": ["All-network super cards", "EasyPaisa & JazzCash", "Postpaid bill payment"], "languages": ["Urdu"], "availability": "Every day, 8am-11pm" },
{ "id": 81, "name": "PakLoad Digital Point", "category": "Bills & Top-ups", "service": "Mobile Top-up", "areas": ["PECHS", "Korangi", "Gulshan-e-Iqbal"], "rating": 4.3, "reviews": 45, "verified": false, "experienceYears": 3, "startingPrice": 20, "maxPrice": 150, "description": "Quick mobile balance, weekly data bundles and digital wallet deposits across Karachi.", "services": ["Prepaid balance", "Weekly data bundles", "Wallet deposits"], "languages": ["Urdu"], "availability": "Every day, 9am-10pm" },
{ "id": 82, "name": "InstaLoad & SuperCards", "category": "Bills & Top-ups", "service": "Mobile Top-up", "areas": ["DHA", "Clifton", "PECHS", "Saddar"], "rating": 4.7, "reviews": 84, "verified": true, "experienceYears": 5, "startingPrice": 25, "maxPrice": 200, "description": "Monthly hybrid bundles, international roaming packs, and postpaid mobile clearance.", "services": ["Monthly hybrid packs", "Postpaid mobile bills", "Mobile wallet cash-in"], "languages": ["Urdu", "English"], "availability": "Every day, 8am-11pm" },
{ "id": 83, "name": "ZongJazz EasyLoad Hub", "category": "Bills & Top-ups", "service": "Mobile Top-up", "areas": ["Gulistan-e-Jauhar", "Malir", "North Nazimabad"], "rating": 4.4, "reviews": 52, "verified": true, "experienceYears": 3, "startingPrice": 20, "maxPrice": 150, "description": "Fast prepaid top-up and 4G data bundles activated within 2 minutes.", "services": ["4G internet bundles", "Prepaid load", "JazzCash & EasyPaisa"], "languages": ["Urdu"], "availability": "Every day, 9am-11pm" },
{ "id": 84, "name": "TelePay Mobile Services", "category": "Bills & Top-ups", "service": "Mobile Top-up", "areas": ["Saddar", "Nazimabad", "Gulshan-e-Iqbal"], "rating": 4.6, "reviews": 61, "verified": true, "experienceYears": 4, "startingPrice": 30, "maxPrice": 200, "description": "Bulk family top-ups, Ufone Super Cards, and Telenor monthly data packages.", "services": ["Family multi-number load", "Super card activation", "Wallet top-up"], "languages": ["Urdu", "English"], "availability": "Every day, 9am-10pm" },
  // 15. Internet & Cable Bills (6)
  { "id": 85, "name": "Karachi Net & Cable Pay", "category": "Bills & Top-ups", "service": "Internet & Cable Bills", "areas": ["Gulistan-e-Jauhar", "Malir", "Korangi", "PECHS"], "rating": 4.4, "reviews": 54, "verified": true, "experienceYears": 4, "startingPrice": 50, "maxPrice": 200, "description": "Renew StormFiber, Nayatel, Optix, and local cable subscriptions without leaving home.", "services": ["Fiber internet renewal", "Cable TV subscription", "Doorstep receipt"], "languages": ["Urdu", "English"], "availability": "Mon-Sat, 10am-8pm" },
  { "id": 86, "name": "FiberPay Digital Desk", "category": "Bills & Top-ups", "service": "Internet & Cable Bills", "areas": ["DHA", "Clifton", "PECHS", "Saddar"], "rating": 4.8, "reviews": 92, "verified": true, "experienceYears": 5, "startingPrice": 50, "maxPrice": 250, "description": "Instant StormFiber, PTCL Flash Fiber, and Transworld invoice clearance.", "services": ["PTCL Flash Fiber bill", "StormFiber & Transworld", "Instant digital slip"], "languages": ["Urdu", "English"], "availability": "Every day, 9am-10pm" },
  { "id": 87, "name": "SmartCable & WiFi Hub", "category": "Bills & Top-ups", "service": "Internet & Cable Bills", "areas": ["North Nazimabad", "Nazimabad", "Gulshan-e-Iqbal"], "rating": 4.5, "reviews": 67, "verified": true, "experienceYears": 4, "startingPrice": 40, "maxPrice": 180, "description": "Monthly broadband and digital cable box recharge with SMS confirmation.", "services": ["Broadband bill payment", "Digital cable box recharge", "SMS receipt"], "languages": ["Urdu"], "availability": "Every day, 10am-9pm" },
  { "id": 88, "name": "ConnectPay Karachi", "category": "Bills & Top-ups", "service": "Internet & Cable Bills", "areas": ["Gulshan-e-Iqbal", "Gulistan-e-Jauhar", "Malir"], "rating": 4.6, "reviews": 74, "verified": true, "experienceYears": 5, "startingPrice": 50, "maxPrice": 200, "description": "Hassle-free renewal for home WiFi routers, EVO devices, and local cable operators.", "services": ["Home WiFi renewal", "4G device recharge", "Local cable payment"], "languages": ["Urdu", "English"], "availability": "Mon-Sat, 9am-8pm" },
  { "id": 89, "name": "NetSahulat Bill Point", "category": "Bills & Top-ups", "service": "Internet & Cable Bills", "areas": ["Korangi", "Malir", "Saddar"], "rating": 4.3, "reviews": 41, "verified": false, "experienceYears": 3, "startingPrice": 30, "maxPrice": 150, "description": "Quick internet and cable TV subscription payments with doorstep receipt.", "services": ["Monthly internet bill", "Cable TV fee", "Printed receipt"], "languages": ["Urdu", "Sindhi"], "availability": "Every day, 9am-8pm" },
  { "id": 90, "name": "StreamLine WiFi & TV Pay", "category": "Bills & Top-ups", "service": "Internet & Cable Bills", "areas": ["DHA", "Clifton", "Gulshan-e-Iqbal", "PECHS"], "rating": 4.7, "reviews": 88, "verified": true, "experienceYears": 6, "startingPrice": 50, "maxPrice": 250, "description": "Auto-reminder and same-day payment for fiber broadband and HD cable packages.", "services": ["Fiber broadband pay", "HD cable package renewal", "WhatsApp confirmation"], "languages": ["Urdu", "English"], "availability": "Every day, 9am-9pm" },

  // 16. Challan & Fee Payment (6)
  { "id": 91, "name": "SmartChallan & Tax Assist", "category": "Bills & Top-ups", "service": "Challan & Fee Payment", "areas": ["DHA", "Saddar", "Gulshan-e-Iqbal", "North Nazimabad"], "rating": 4.7, "reviews": 73, "verified": true, "experienceYears": 6, "startingPrice": 100, "maxPrice": 500, "description": "Pay traffic e-challans, school fee vouchers, and government utility dues with verified slips.", "services": ["Traffic e-challan payment", "School & university vouchers", "Stamped receipt copy"], "languages": ["Urdu", "English"], "availability": "Mon-Sat, 9am-6pm" },
  { "id": 92, "name": "EduFee & Voucher Desk", "category": "Bills & Top-ups", "service": "Challan & Fee Payment", "areas": ["Gulshan-e-Iqbal", "PECHS", "Gulistan-e-Jauhar"], "rating": 4.8, "reviews": 95, "verified": true, "experienceYears": 5, "startingPrice": 80, "maxPrice": 400, "description": "Same-day bank deposit and 1-Bill clearance for school, college, and university fee challans.", "services": ["School fee deposit", "University 1-Bill pay", "Bank stamped voucher"], "languages": ["Urdu", "English"], "availability": "Mon-Fri, 9am-5pm" },
  { "id": 93, "name": "Sindh E-Challan Point", "category": "Bills & Top-ups", "service": "Challan & Fee Payment", "areas": ["Saddar", "Clifton", "DHA", "PECHS"], "rating": 4.6, "reviews": 81, "verified": true, "experienceYears": 4, "startingPrice": 100, "maxPrice": 450, "description": "Traffic violation e-challan check and instant online clearance with official receipt.", "services": ["Traffic e-challan lookup", "Instant challan clearance", "Official PDF receipt"], "languages": ["Urdu", "English"], "availability": "Mon-Sat, 9am-7pm" },
  { "id": 94, "name": "AsaanVoucher Payment Hub", "category": "Bills & Top-ups", "service": "Challan & Fee Payment", "areas": ["North Nazimabad", "Nazimabad", "Gulshan-e-Iqbal"], "rating": 4.5, "reviews": 62, "verified": true, "experienceYears": 5, "startingPrice": 70, "maxPrice": 350, "description": "Pay board exam forms, admission challans, and municipal tax slips without bank queues.", "services": ["Exam & admission challans", "Municipal tax slips", "WhatsApp receipt copy"], "languages": ["Urdu"], "availability": "Mon-Sat, 9am-6pm" },
  { "id": 95, "name": "Korangi Fee & Challan Counter", "category": "Bills & Top-ups", "service": "Challan & Fee Payment", "areas": ["Korangi", "Malir", "Gulistan-e-Jauhar"], "rating": 4.4, "reviews": 48, "verified": false, "experienceYears": 3, "startingPrice": 60, "maxPrice": 300, "description": "Doorstep voucher pickup and 1-Link bill/challan payment with verified slip return.", "services": ["1-Link challan payment", "School voucher deposit", "Receipt delivery"], "languages": ["Urdu", "Sindhi"], "availability": "Mon-Sat, 9am-6pm" },
  { "id": 96, "name": "CivicPay Karachi", "category": "Bills & Top-ups", "service": "Challan & Fee Payment", "areas": ["DHA", "Clifton", "Gulshan-e-Iqbal", "Saddar"], "rating": 4.7, "reviews": 89, "verified": true, "experienceYears": 7, "startingPrice": 100, "maxPrice": 500, "description": "Property tax challans, motor vehicle tax, and institutional fee payments handled safely.", "services": ["Vehicle & property challan", "Institutional fee vouchers", "Verified payment slip"], "languages": ["Urdu", "English"], "availability": "Mon-Fri, 9am-5pm" },

  // 17. Math & Science Tutor (6)
  { "id": 97, "name": "Ustaad Math Academy", "category": "Education", "service": "Home Tutor (Math & Science)", "areas": ["Gulshan-e-Iqbal", "PECHS", "Nazimabad"], "rating": 4.8, "reviews": 102, "verified": true, "experienceYears": 10, "startingPrice": 6000, "maxPrice": 15000, "description": "Monthly home tuition for matric and O-level students with weekly progress notes.", "services": ["Matric Math and Science", "O-level Math", "Weekly progress notes"], "languages": ["Urdu", "English"], "availability": "Mon-Sat, 3pm-8pm" },
  { "id": 98, "name": "Sir Kamran Science Academy", "category": "Education", "service": "Home Tutor (Math & Science)", "areas": ["DHA", "Clifton", "Saddar"], "rating": 4.9, "reviews": 136, "verified": true, "experienceYears": 12, "startingPrice": 8000, "maxPrice": 18000, "description": "Cambridge O and A-Level Physics, Chemistry, and Additional Mathematics home coaching.", "services": ["O/A-Level Physics & Math", "Chemistry lab concepts", "Past paper drills"], "languages": ["Urdu", "English"], "availability": "Mon-Sat, 4pm-9pm" },
  { "id": 99, "name": "Miss Fatima STEM Tutor", "category": "Education", "service": "Home Tutor (Math & Science)", "areas": ["North Nazimabad", "Nazimabad", "Gulshan-e-Iqbal"], "rating": 4.7, "reviews": 84, "verified": true, "experienceYears": 7, "startingPrice": 5500, "maxPrice": 12000, "description": "Female home tutor for Grades 6-10 Science, Biology, and Mathematics.", "services": ["Grades 6-10 Math", "Biology & General Science", "Monthly test series"], "languages": ["Urdu", "English"], "availability": "Mon-Fri, 3pm-7pm" },
  { "id": 100, "name": "Apex O-Level Tutors", "category": "Education", "service": "Home Tutor (Math & Science)", "areas": ["PECHS", "DHA", "Clifton", "Gulshan-e-Iqbal"], "rating": 4.8, "reviews": 115, "verified": true, "experienceYears": 9, "startingPrice": 7500, "maxPrice": 16000, "description": "Experienced engineering graduates teaching Algebra, Geometry, and Physics at home.", "services": ["Cambridge Math 4024", "Physics & Chemistry", "Exam crash course"], "languages": ["Urdu", "English"], "availability": "Mon-Sat, 4pm-8pm" },
  { "id": 101, "name": "Sir Bilal Matric Coaching", "category": "Education", "service": "Home Tutor (Math & Science)", "areas": ["Gulistan-e-Jauhar", "Malir", "Korangi"], "rating": 4.5, "reviews": 63, "verified": false, "experienceYears": 6, "startingPrice": 4500, "maxPrice": 10000, "description": "Karachi Board 9th and 10th class Math, Physics, and Chemistry home tuition.", "services": ["Class 9 & 10 Math", "Karachi Board Physics", "Chapter-wise tests"], "languages": ["Urdu"], "availability": "Mon-Sat, 4pm-9pm" },
  { "id": 102, "name": "ConceptPlus Science Home", "category": "Education", "service": "Home Tutor (Math & Science)", "areas": ["Saddar", "PECHS", "North Nazimabad"], "rating": 4.6, "reviews": 78, "verified": true, "experienceYears": 8, "startingPrice": 6000, "maxPrice": 14000, "description": "Step-by-step problem solving in Mathematics and General Science for middle and high school.", "services": ["Middle school Math", "High school Science", "Weekly parent feedback"], "languages": ["Urdu", "English"], "availability": "Mon-Sat, 3pm-8pm" },

  // 18. Quran Teacher (6)
  { "id": 103, "name": "Quran Noor Tutor", "category": "Education", "service": "Quran Teacher", "areas": ["North Nazimabad", "Gulistan-e-Jauhar", "Korangi", "Malir"], "rating": 4.9, "reviews": 134, "verified": true, "experienceYears": 11, "startingPrice": 4000, "maxPrice": 8000, "description": "Nazra and tajweed classes for children and adults, at home or online.", "services": ["Nazra", "Tajweed", "Online or home classes"], "languages": ["Urdu", "Arabic"], "availability": "Every day, 4pm-9pm" },
  { "id": 104, "name": "Al-Huda Quran & Tajweed", "category": "Education", "service": "Quran Teacher", "areas": ["DHA", "Clifton", "PECHS", "Gulshan-e-Iqbal"], "rating": 4.9, "reviews": 152, "verified": true, "experienceYears": 13, "startingPrice": 5000, "maxPrice": 10000, "description": "Qualified male and female Qaris for Qaida, Nazra, Hifz, and daily Duas at home.", "services": ["Noorani Qaida & Nazra", "Hifz-ul-Quran support", "Namaz & Masnoon Duas"], "languages": ["Urdu", "Arabic", "English"], "availability": "Every day, 3pm-8pm" },
  { "id": 105, "name": "Ustadha Maryam Quran Classes", "category": "Education", "service": "Quran Teacher", "areas": ["Gulshan-e-Iqbal", "PECHS", "Nazimabad"], "rating": 4.8, "reviews": 97, "verified": true, "experienceYears": 9, "startingPrice": 4500, "maxPrice": 8500, "description": "Female Quran teacher for kids and ladies with proper Makharij and Tajweed rules.", "services": ["Ladies & kids Quran", "Tajweed & Makharij", "Home or Zoom classes"], "languages": ["Urdu", "Arabic"], "availability": "Mon-Sat, 3pm-7pm" },
  { "id": 106, "name": "Dar-ul-Furqan Home Qari", "category": "Education", "service": "Quran Teacher", "areas": ["Saddar", "PECHS", "DHA", "Clifton"], "rating": 4.7, "reviews": 84, "verified": true, "experienceYears": 10, "startingPrice": 4500, "maxPrice": 9000, "description": "Structured Quran recitation, translation basics, and Islamic manners for young learners.", "services": ["Nazra with Tajweed", "Basic Quran translation", "Islamic manners & Duas"], "languages": ["Urdu", "Arabic", "English"], "availability": "Every day, 4pm-9pm" },
  { "id": 107, "name": "Qari Abdul Rehman Academy", "category": "Education", "service": "Quran Teacher", "areas": ["Korangi", "Malir", "Gulistan-e-Jauhar"], "rating": 4.6, "reviews": 71, "verified": true, "experienceYears": 12, "startingPrice": 3500, "maxPrice": 7000, "description": "Patient one-on-one home Quran teaching for beginners, children, and working adults.", "services": ["Beginner Qaida", "Complete Nazra", "Evening adult classes"], "languages": ["Urdu", "Arabic"], "availability": "Every day, 5pm-9pm" },
  { "id": 108, "name": "Iqra Home Quran & Deeniyat", "category": "Education", "service": "Quran Teacher", "areas": ["North Nazimabad", "Nazimabad", "Gulshan-e-Iqbal"], "rating": 4.8, "reviews": 109, "verified": true, "experienceYears": 8, "startingPrice": 4000, "maxPrice": 8000, "description": "Daily 45-minute home sessions covering Tajweed, Surahs memorization, and Namaz.", "services": ["Short Surahs Hifz", "Tajweed rules", "Daily Namaz practice"], "languages": ["Urdu", "Arabic"], "availability": "Mon-Sat, 4pm-8pm" },
  // 19. English Speaking (6)
  { "id": 109, "name": "EnglishFirst Spoken Classes", "category": "Education", "service": "English Speaking Tutor", "areas": ["DHA", "Clifton", "PECHS", "Saddar"], "rating": 4.5, "reviews": 58, "verified": false, "experienceYears": 5, "startingPrice": 5000, "maxPrice": 12000, "description": "Spoken English practice, interview preparation and IELTS basics in small groups.", "services": ["Spoken English", "Interview practice", "IELTS basics"], "languages": ["Urdu", "English"], "availability": "Mon-Fri, 5pm-9pm" },
  { "id": 110, "name": "FluentEdge Communication", "category": "Education", "service": "English Speaking Tutor", "areas": ["Gulshan-e-Iqbal", "PECHS", "North Nazimabad"], "rating": 4.8, "reviews": 94, "verified": true, "experienceYears": 8, "startingPrice": 5500, "maxPrice": 13000, "description": "Confidence building, grammar correction, and business English coaching at home.", "services": ["Fluency & confidence", "Business English", "Grammar & vocabulary"], "languages": ["Urdu", "English"], "availability": "Mon-Sat, 4pm-8pm" },
  { "id": 111, "name": "Miss Zara Spoken & IELTS", "category": "Education", "service": "English Speaking Tutor", "areas": ["DHA", "Clifton", "PECHS"], "rating": 4.9, "reviews": 121, "verified": true, "experienceYears": 9, "startingPrice": 7000, "maxPrice": 15000, "description": "Certified English trainer for IELTS Speaking/Writing and university interview prep.", "services": ["IELTS Speaking & Writing", "University interview prep", "Accent & pronunciation"], "languages": ["Urdu", "English"], "availability": "Mon-Sat, 3pm-8pm" },
  { "id": 112, "name": "SpeakUp Karachi Tutors", "category": "Education", "service": "English Speaking Tutor", "areas": ["Gulistan-e-Jauhar", "Malir", "Gulshan-e-Iqbal"], "rating": 4.6, "reviews": 67, "verified": true, "experienceYears": 6, "startingPrice": 4500, "maxPrice": 10000, "description": "Practical everyday English conversation and public speaking for students and professionals.", "services": ["Everyday conversation", "Public speaking skills", "Presentation practice"], "languages": ["Urdu", "English"], "availability": "Mon-Fri, 5pm-9pm" },
  { "id": 113, "name": "OxfordBridge Language Coach", "category": "Education", "service": "English Speaking Tutor", "areas": ["North Nazimabad", "Nazimabad", "Saddar"], "rating": 4.7, "reviews": 79, "verified": true, "experienceYears": 7, "startingPrice": 5000, "maxPrice": 11000, "description": "Creative writing, reading comprehension, and spoken English fluency for school students.", "services": ["Creative writing", "Spoken fluency", "Reading comprehension"], "languages": ["Urdu", "English"], "availability": "Mon-Sat, 4pm-8pm" },
  { "id": 114, "name": "ProTalk English Mentors", "category": "Education", "service": "English Speaking Tutor", "areas": ["Saddar", "PECHS", "Korangi"], "rating": 4.4, "reviews": 46, "verified": true, "experienceYears": 5, "startingPrice": 4000, "maxPrice": 9500, "description": "Job interview mock sessions, CV writing support, and workplace English practice.", "services": ["Job interview mock prep", "Workplace English", "CV & email writing"], "languages": ["Urdu", "English"], "availability": "Mon-Sat, 5pm-9pm" },





  //PART-2

       // 20. Computer Tutor (6)

       {
        id: 115,
        name: "CodeNest Computer Tutor",
        category: "Education",
        service: "Computer Tutor",
        areas: ["Gulshan-e-Iqbal", "North Nazimabad", "DHA", "Malir"],
        rating: 4.6,
        reviews: 44,
        verified: true,
        experienceYears: 4,
        startingPrice: 4000,
        maxPrice: 10000,
        description: "Beginner computer, MS Office and basic programming lessons at home or online.",
        services: ["Beginner computer skills", "MS Office", "Basic programming"],
        languages: ["Urdu", "English"],
        availability: "Mon-Sat, 4pm-8pm"
    },

    {
        id: 116,
        name: "TechSteps Coding & Web",
        category: "Education",
        service: "Computer Tutor",
        areas: ["DHA", "Clifton", "PECHS"],
        rating: 4.9,
        reviews: 98,
        verified: true,
        experienceYears: 7,
        startingPrice: 6500,
        maxPrice: 15000,
        description: "HTML, CSS, JavaScript, and Python programming lessons for school and university students.",
        services: ["HTML, CSS & JavaScript", "Python for beginners", "O/A-Level Computer Science"],
        languages: ["Urdu", "English"],
        availability: "Mon-Sat, 4pm-9pm"
    },

    {
        id: 117,
        name: "OfficePro Digital Skills",
        category: "Education",
        service: "Computer Tutor",
        areas: ["Gulshan-e-Iqbal", "PECHS", "Saddar"],
        rating: 4.7,
        reviews: 73,
        verified: true,
        experienceYears: 6,
        startingPrice: 4500,
        maxPrice: 9500,
        description: "Advanced MS Excel, Word, PowerPoint, and Google Workspace training at home.",
        services: ["MS Excel & formulas", "PowerPoint presentations", "Typing & office tools"],
        languages: ["Urdu", "English"],
        availability: "Mon-Fri, 5pm-9pm"
    },

    {
        id: 118,
        name: "KidsCode Scratch & Logic",
        category: "Education",
        service: "Computer Tutor",
        areas: ["North Nazimabad", "Nazimabad", "Gulshan-e-Iqbal"],
        rating: 4.8,
        reviews: 82,
        verified: true,
        experienceYears: 5,
        startingPrice: 4500,
        maxPrice: 9000,
        description: "Fun Scratch coding, logic games, and safe internet skills for kids ages 8 to 14.",
        services: ["Scratch game coding", "Kids computer basics", "Safe internet habits"],
        languages: ["Urdu", "English"],
        availability: "Mon-Sat, 3pm-7pm"
    },

    {
        id: 119,
        name: "PixelCraft Design & IT",
        category: "Education",
        service: "Computer Tutor",
        areas: ["Gulistan-e-Jauhar", "Malir", "Korangi"],
        rating: 4.5,
        reviews: 51,
        verified: false,
        experienceYears: 5,
        startingPrice: 4000,
        maxPrice: 8500,
        description: "Canva, Adobe Photoshop basics, and Matric/Inter Computer Science exam preparation.",
        services: ["Canva & Photoshop basics", "Matric Computer Science", "Windows & file skills"],
        languages: ["Urdu"],
        availability: "Mon-Sat, 4pm-8pm"
    },

    {
        id: 120,
        name: "ByteMentor CS Academy",
        category: "Education",
        service: "Computer Tutor",
        areas: ["DHA", "PECHS", "North Nazimabad"],
        rating: 4.7,
        reviews: 66,
        verified: true,
        experienceYears: 6,
        startingPrice: 5500,
        maxPrice: 12000,
        description: "Cambridge Computer Science (2210), pseudocode, and C++/Python fundamentals at home.",
        services: ["Cambridge CS 2210", "Pseudocode & algorithms", "C++ & Python basics"],
        languages: ["Urdu", "English"],
        availability: "Mon-Sat, 4pm-8pm"
    },

    // 21. Urdu & Islamiat Tutor (6)

    {
        id: 121,
        name: "Al-Qalam Urdu & Islamiat",
        category: "Education",
        service: "Urdu & Islamiat Tutor",
        areas: ["Gulshan-e-Iqbal", "Gulistan-e-Jauhar", "Nazimabad", "PECHS"],
        rating: 4.8,
        reviews: 67,
        verified: true,
        experienceYears: 9,
        startingPrice: 4500,
        maxPrice: 9000,
        description: "Reading, writing, and exam preparation for Matric, Inter, and Cambridge Urdu.",
        services: ["Cambridge O-Level Urdu", "Matric & Inter Urdu", "Islamiat exam prep"],
        languages: ["Urdu", "English"],
        availability: "Mon-Sat, 3pm-7pm"
    },

    {
        id: 122,
        name: "Miss Sadia Cambridge Urdu",
        category: "Education",
        service: "Urdu & Islamiat Tutor",
        areas: ["DHA", "Clifton", "PECHS"],
        rating: 4.9,
        reviews: 114,
        verified: true,
        experienceYears: 11,
        startingPrice: 6000,
        maxPrice: 13000,
        description: "Specialist in O-Level Urdu (3247/3248) and Islamiat (2058) essay and comprehension skills.",
        services: ["O-Level Urdu 3247/3248", "O-Level Islamiat 2058", "Essay & mazmoon writing"],
        languages: ["Urdu", "English"],
        availability: "Mon-Sat, 3pm-8pm"
    },

    {
        id: 123,
        name: "Ustad Farooq Adab & Islamiat",
        category: "Education",
        service: "Urdu & Islamiat Tutor",
        areas: ["North Nazimabad", "Nazimabad", "Saddar"],
        rating: 4.7,
        reviews: 78,
        verified: true,
        experienceYears: 14,
        startingPrice: 4000,
        maxPrice: 8500,
        description: "Urdu handwriting improvement, Tashreeh, grammar, and Islamiat board exam preparation.",
        services: ["Urdu handwriting & grammar", "Nazm & Ghazal Tashreeh", "Board Islamiat prep"],
        languages: ["Urdu"],
        availability: "Mon-Sat, 4pm-8pm"
    },

    {
        id: 124,
        name: "Zaban-e-Urdu Home Tutors",
        category: "Education",
        service: "Urdu & Islamiat Tutor",
        areas: ["Gulshan-e-Iqbal", "DHA", "Clifton"],
        rating: 4.6,
        reviews: 59,
        verified: true,
        experienceYears: 7,
        startingPrice: 5000,
        maxPrice: 11000,
        description: "Helping English-medium students build strong Urdu reading, spelling, and speaking skills.",
        services: ["Urdu reading & spelling", "Translation practice", "Primary & middle Urdu"],
        languages: ["Urdu", "English"],
        availability: "Mon-Fri, 3pm-7pm"
    },

    {
        id: 125,
        name: "Sir Tariq Islamiat & Pak Studies",
        category: "Education",
        service: "Urdu & Islamiat Tutor",
        areas: ["Gulistan-e-Jauhar", "Malir", "Korangi"],
        rating: 4.5,
        reviews: 53,
        verified: false,
        experienceYears: 8,
        startingPrice: 4000,
        maxPrice: 8000,
        description: "Complete notes and past paper coaching for Islamiat, Urdu, and Pakistan Studies.",
        services: ["Islamiat past papers", "Urdu grammar & essays", "Pakistan Studies notes"],
        languages: ["Urdu", "English"],
        availability: "Mon-Sat, 4pm-9pm"
    },

    {
        id: 126,
        name: "Noor-e-Adab Language Coach",
        category: "Education",
        service: "Urdu & Islamiat Tutor",
        areas: ["PECHS", "Saddar", "Gulshan-e-Iqbal"],
        rating: 4.7,
        reviews: 72,
        verified: true,
        experienceYears: 10,
        startingPrice: 4500,
        maxPrice: 9500,
        description: "Structured weekly lessons in Urdu literature, comprehension, and Islamic history.",
        services: ["Urdu comprehension", "Islamic history & Hadiths", "Weekly test review"],
        languages: ["Urdu", "English"],
        availability: "Mon-Sat, 3pm-7pm"
    },

    // 22. Primary Grades Tutor (6)

    {
        id: 127,
        name: "BrightSteps Primary Tutor",
        category: "Education",
        service: "Primary Grades Tutor",
        areas: ["DHA", "Clifton", "North Nazimabad", "Korangi"],
        rating: 4.7,
        reviews: 89,
        verified: true,
        experienceYears: 7,
        startingPrice: 5000,
        maxPrice: 11000,
        description: "Daily homework help, phonics, and foundational math for Grades 1 to 5.",
        services: ["All-subject homework help", "English reading & phonics", "Junior math concepts"],
        languages: ["Urdu", "English"],
        availability: "Mon-Fri, 3pm-6pm"
    },

    {
        id: 128,
        name: "Miss Hira Junior Learning",
        category: "Education",
        service: "Primary Grades Tutor",
        areas: ["Gulshan-e-Iqbal", "PECHS", "Gulistan-e-Jauhar"],
        rating: 4.9,
        reviews: 118,
        verified: true,
        experienceYears: 8,
        startingPrice: 5000,
        maxPrice: 10000,
        description: "Patient Montessori and primary school teacher for KG to Grade 5 all subjects.",
        services: ["KG to Grade 5 all subjects", "Reading & spelling", "Daily school homework"],
        languages: ["Urdu", "English"],
        availability: "Mon-Fri, 2:30pm-6:30pm"
    },

    {
        id: 129,
        name: "LittleScholars Home Care",
        category: "Education",
        service: "Primary Grades Tutor",
        areas: ["DHA", "Clifton", "PECHS"],
        rating: 4.8,
        reviews: 94,
        verified: true,
        experienceYears: 9,
        startingPrice: 6500,
        maxPrice: 13000,
        description: "Cambridge primary curriculum support, creative writing, and mental math for young kids.",
        services: ["Cambridge primary prep", "Mental math & tables", "Neat handwriting practice"],
        languages: ["Urdu", "English"],
        availability: "Mon-Fri, 3pm-7pm"
    },

    {
        id: 130,
        name: "ApnaKids Study Mentor",
        category: "Education",
        service: "Primary Grades Tutor",
        areas: ["North Nazimabad", "Nazimabad", "Saddar"],
        rating: 4.6,
        reviews: 65,
        verified: true,
        experienceYears: 6,
        startingPrice: 4000,
        maxPrice: 8500,
        description: "Daily afternoon tuition covering English, Urdu, Math, and Science for Grades 1-5.",
        services: ["All-subject daily tuition", "Exam revision sheets", "Reading confidence"],
        languages: ["Urdu", "English"],
        availability: "Mon-Sat, 3pm-6pm"
    },

    {
        id: 131,
        name: "StarKids Foundation Tutor",
        category: "Education",
        service: "Primary Grades Tutor",
        areas: ["Gulistan-e-Jauhar", "Malir", "Korangi"],
        rating: 4.5,
        reviews: 52,
        verified: false,
        experienceYears: 5,
        startingPrice: 3500,
        maxPrice: 7500,
        description: "Affordable home tuition for primary students with weekly progress updates for parents.",
        services: ["Homework & test prep", "Phonics & tables", "Parent progress notes"],
        languages: ["Urdu"],
        availability: "Mon-Sat, 3pm-7pm"
    },

    {
        id: 132,
        name: "SmartStart Junior Tutors",
        category: "Education",
        service: "Primary Grades Tutor",
        areas: ["PECHS", "Gulshan-e-Iqbal", "DHA"],
        rating: 4.8,
        reviews: 87,
        verified: true,
        experienceYears: 7,
        startingPrice: 5500,
        maxPrice: 11500,
        description: "Interactive primary grade coaching that builds strong study habits and exam readiness.",
        services: ["Interactive math & English", "Science projects & homework", "Term exam preparation"],
        languages: ["Urdu", "English"],
        availability: "Mon-Fri, 3pm-6:30pm"
    }

];