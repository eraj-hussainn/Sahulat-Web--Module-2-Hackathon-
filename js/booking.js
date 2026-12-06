/* Booking form: prefill, validate, save to LocalStorage */
var bookingProviders = [];
var form = document.getElementById("bookingForm");

function todayISO() {
  var d = new Date();
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}

function fillProviderSelect(selectedId) {
  var sel = document.getElementById("provider");
  var html = '<option value="">' + t("select_provider") + '</option>';
  CATEGORIES.forEach(function (cat) {
    var group = bookingProviders.filter(function (p) { return p.category === cat.key; });
    if (!group.length) return;
    html += '<optgroup label="' + t(cat.tkey) + '">' + group.map(function (p) { return '<option value="' + p.id + '">' + escapeHtml(p.name) + ' – ' + escapeHtml(p.service) + '</option>'; }).join("") + '</optgroup>';
  });
  sel.innerHTML = html;
  if (selectedId) sel.value = selectedId;
}

// Area list only shows areas the chosen provider serves
function fillAreaSelect() {
  var provider = findProvider(bookingProviders, document.getElementById("provider").value);
  var areas = provider ? provider.areas : AREAS;
  var sel = document.getElementById("area");
  var keep = sel.value;
  sel.innerHTML = '<option value="">' + t("select_area") + '</option>' + areas.map(function (a) { return '<option value="' + a + '">' + a + '</option>'; }).join("");
  if (areas.indexOf(keep) !== -1) sel.value = keep;
}

var NOTE_EXAMPLES = {
  "Home Services": ["AC not cooling, 1.5 ton split unit, 2nd floor", "Need a deep clean for a 3-bedroom flat", "Ceiling fan stopped working, please check today"],
  "Health": ["Fever and cough for 2 days, need a check-up", "Need an injection for my father at home", "Fasting blood sugar and CBC test"],
  "Bills & Top-ups": ["K-Electric bill for this month", "Rs 500 Jazz load for two numbers", "Home internet bill payment"],
  "Education": ["Class 9 Math, 3 days a week", "Beginner Quran for a 7-year-old", "Spoken English practice, evening time"]
};

// Service options come from the chosen provider's own services list
function fillServiceSelect() {
  var provider = findProvider(bookingProviders, document.getElementById("provider").value);
  var sel = document.getElementById("service");
  var keep = sel.value;
  var items = provider ? provider.services : [];
  sel.innerHTML = '<option value="">' + t("select_service") + '</option>' + items.map(function (s) { return '<option value="' + escapeHtml(s) + '">' + escapeHtml(s) + '</option>'; }).join("");
  if (items.indexOf(keep) !== -1) sel.value = keep;
}

function renderNoteChips() {
  var provider = findProvider(bookingProviders, document.getElementById("provider").value);
  var examples = provider ? NOTE_EXAMPLES[provider.category] : [];
  var box = document.getElementById("noteChips");
  box.innerHTML = (examples || []).map(function (text) { return '<button type="button">' + escapeHtml(text) + '</button>'; }).join("");
  box.querySelectorAll("button").forEach(function (b) {
    b.addEventListener("click", function () {
      var notes = document.getElementById("notes");
      notes.value = notes.value ? notes.value + ". " + b.textContent : b.textContent;
      notes.value = notes.value.slice(0, 300);
      notes.dispatchEvent(new Event("input"));
    });
  });
}

// Fills the form with sample values so people can see how a booking looks
function fillExample() {
  var providerSel = document.getElementById("provider");
  if (!providerSel.value) providerSel.value = bookingProviders.length ? bookingProviders[3 % bookingProviders.length].id : "";
  fillAreaSelect(); fillServiceSelect(); renderNoteChips();
  var provider = findProvider(bookingProviders, providerSel.value);
  var d = new Date(); d.setDate(d.getDate() + 1);
  document.getElementById("name").value = "Ayesha Khan";
  document.getElementById("phone").value = "0300-1234567";
  if (provider) {
    document.getElementById("area").value = provider.areas[0];
    document.getElementById("service").value = provider.services[0];
    document.getElementById("notes").value = NOTE_EXAMPLES[provider.category][0];
  }
  document.getElementById("date").value = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  form.querySelector('input[name="time"][value="morning"]').checked = true;
  document.getElementById("notesCount").textContent = document.getElementById("notes").value.length + " / 300";
  Object.keys(rules).forEach(showFieldState);
  renderSummary();
}

function renderSummary() {
  var p = findProvider(bookingProviders, document.getElementById("provider").value);
  var timeVal = (form.querySelector('input[name="time"]:checked') || {}).value;
  var date = document.getElementById("date").value;
  var rows = [
    [t("b_provider"), p ? escapeHtml(p.name) : "–"],
    [t("service"), p ? escapeHtml(p.service) : "–"],
    [t("b_service"), document.getElementById("service").value ? escapeHtml(document.getElementById("service").value) : "–"],
    [t("b_area"), document.getElementById("area").value || "–"],
    [t("b_date"), date ? formatDate(date) : "–"],
    [t("b_time"), timeVal ? t("slot_" + timeVal) : "–"],
    [t("total_from"), p ? formatPKR(p.startingPrice) : "–"]
  ];
  var html = rows.map(function (r) { return '<div class="summary-row"><span>' + r[0] + '</span><span>' + r[1] + '</span></div>'; }).join("");
  if (p) html += '<a class="btn btn-secondary btn-sm btn-block" style="margin-top:16px" href="profile.html?id=' + p.id + '">' + t("view_profile") + '</a>';
  document.getElementById("summary").innerHTML = html;
}

// ----- Validation: each function returns an error message, or "" when the field is fine -----
function validateProvider() { return document.getElementById("provider").value ? "" : t("err_provider"); }
function validateName() {
  var v = document.getElementById("name").value.trim();
  return (v.length >= 3 && /^[A-Za-z\u0600-\u06FF .'-]+$/.test(v)) ? "" : t("err_name");
}
function validatePhone() {
  var v = document.getElementById("phone").value.replace(/[\s-]/g, "");
  return /^(\+92|0092|92|0)3[0-4]\d{8}$/.test(v) ? "" : t("err_phone");
}
function validateArea() {
  var v = document.getElementById("area").value;
  if (!v) return t("err_area");
  var p = findProvider(bookingProviders, document.getElementById("provider").value);
  if (p && p.areas.indexOf(v) === -1) return t("err_area_served");
  return "";
}
function validateDate() {
  var v = document.getElementById("date").value;
  return (v && v >= todayISO()) ? "" : t("err_date");   // ISO dates compare correctly as strings
}
function validateTime() { return form.querySelector('input[name="time"]:checked') ? "" : t("err_time"); }

function validateService() { return document.getElementById("service").value ? "" : t("err_service"); }
var rules = { provider: validateProvider, service: validateService, name: validateName, phone: validatePhone, area: validateArea, date: validateDate, time: validateTime };

function showFieldState(key) {
  var message = rules[key]();
  var field = document.getElementById("f-" + key);
  field.classList.toggle("invalid", message !== "");
  field.classList.toggle("valid", message === "" && key !== "time");
  document.getElementById("e-" + key).textContent = message;
  return message === "";
}

function normalizePhone(raw) {
  var d = raw.replace(/[\s-]/g, "").replace(/^(\+92|0092|92)/, "0");
  return d.slice(0, 4) + "-" + d.slice(4);
}
function makeBookingId(existing) {
  var id;
  do { id = "SHL-" + Math.floor(100000 + Math.random() * 900000); }
  while (existing.some(function (b) { return b.id === id; }));
  return id;
}

function handleSubmit(e) {
  e.preventDefault();
  var allValid = true;
  Object.keys(rules).forEach(function (key) { if (!showFieldState(key)) allValid = false; });
  var box = document.getElementById("formMessage");

  if (!allValid) {
    box.innerHTML = '<div class="alert alert-error"><i class="fa-solid fa-circle-exclamation"></i><span>' + t("form_error") + '</span></div>';
    var firstBad = form.querySelector(".field.invalid input, .field.invalid select");
    if (firstBad) firstBad.focus();
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }

  var provider = findProvider(bookingProviders, document.getElementById("provider").value);
  var bookings = getBookings();
  var booking = {
    id: makeBookingId(bookings),
    providerId: provider.id, providerName: provider.name, service: provider.service, category: provider.category,
    price: provider.startingPrice,
    serviceOption: document.getElementById("service").value,
    customerName: document.getElementById("name").value.trim(),
    phone: normalizePhone(document.getElementById("phone").value),
    area: document.getElementById("area").value,
    date: document.getElementById("date").value,
    timeSlot: form.querySelector('input[name="time"]:checked').value,
    notes: document.getElementById("notes").value.trim(),
    status: "Pending",
    createdAt: new Date().toISOString()
  };
  bookings.unshift(booking);
  saveBookings(bookings);
  updateBookingCount();

  box.innerHTML = '<div class="alert alert-success"><i class="fa-solid fa-circle-check"></i><div><strong>' + t("booking_success") + ' ' + booking.id + '</strong><br>' +
    '<a class="btn btn-primary btn-sm" style="margin-top:8px" href="bookings.html">' + t("view_bookings") + '</a> ' +
    '<a class="btn btn-secondary btn-sm" style="margin-top:8px" href="providers.html">' + t("book_another") + '</a></div></div>';
  form.reset();
  fillProviderSelect(""); fillAreaSelect(); fillServiceSelect(); renderNoteChips();
  form.querySelectorAll(".field").forEach(function (f) { f.classList.remove("invalid", "valid"); });
  document.getElementById("notesCount").textContent = "0 / 300";
  renderSummary();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function onLanguageChange() {
  var chosen = document.getElementById("provider").value;
  fillProviderSelect(chosen); fillAreaSelect(); fillServiceSelect(); renderNoteChips(); renderSummary();
  form.querySelectorAll(".field.invalid").forEach(function (f) { var k = f.id.replace("f-", ""); if (rules[k]) showFieldState(k); });
}

renderLayout("providers");
document.getElementById("date").min = todayISO();
loadProviders().then(function (list) {
  bookingProviders = list;
  fillProviderSelect(getParam("provider"));
  fillAreaSelect(); fillServiceSelect(); renderNoteChips();
  renderSummary();
  applyLanguage();
}).catch(function () {
  document.getElementById("formMessage").innerHTML = '<div class="alert alert-error"><i class="fa-solid fa-triangle-exclamation"></i>' + t("load_error") + '</div>';
});

form.addEventListener("submit", handleSubmit);
document.getElementById("provider").addEventListener("change", function () { fillAreaSelect(); fillServiceSelect(); renderNoteChips(); showFieldState("provider"); renderSummary(); });
["name", "phone", "area", "date", "service"].forEach(function (key) {
  var el = document.getElementById(key);
  el.addEventListener("blur", function () { showFieldState(key); });
  el.addEventListener("input", function () { if (document.getElementById("f-" + key).classList.contains("invalid")) showFieldState(key); renderSummary(); });
  el.addEventListener("change", function () { showFieldState(key); renderSummary(); });
});
form.querySelectorAll('input[name="time"]').forEach(function (r) { r.addEventListener("change", function () { showFieldState("time"); renderSummary(); }); });
document.getElementById("notes").addEventListener("input", function () { document.getElementById("notesCount").textContent = this.value.length + " / 300"; });
document.getElementById("fillExample").addEventListener("click", fillExample);
