/* My Bookings: read LocalStorage, filter, cancel, delete */
var activeFilter = "all";
var pendingCancelId = null;

function renderStats(all) {
  var counts = { all: all.length };
  STATUS_KEYS.forEach(function (s) { counts[s] = all.filter(function (b) { return b.status.toLowerCase() === s; }).length; });
  var keys = ["all"].concat(STATUS_KEYS);
  document.getElementById("stats").innerHTML = keys.map(function (k) { return '<div class="stat"><strong>' + counts[k] + '</strong><span>' + t(k) + '</span></div>'; }).join("");
  document.getElementById("tabs").innerHTML = keys.map(function (k) {
    return '<button type="button" class="pill-btn ' + (activeFilter === k ? "active" : "") + '" data-tab="' + k + '">' + t(k) + ' (' + counts[k] + ')</button>';
  }).join("");
  document.querySelectorAll("[data-tab]").forEach(function (b) {
    b.addEventListener("click", function () { activeFilter = b.dataset.tab; renderBookings(); });
  });
  document.getElementById("clearCancelled").style.display = counts.cancelled ? "inline-flex" : "none";
}

function bookingCardHTML(b) {
  var key = b.status.toLowerCase();
  var actions = "";
  if (key === "pending") actions += '<button class="btn btn-danger btn-sm" data-cancel="' + b.id + '"><i class="fa-solid fa-ban"></i>' + t("cancel_booking") + '</button>';
  if (key === "cancelled" || key === "completed") actions += '<a class="btn btn-secondary btn-sm" href="booking.html?provider=' + b.providerId + '">' + t("book_now") + '</a><button class="btn btn-danger btn-sm" data-delete="' + b.id + '"><i class="fa-solid fa-trash"></i>' + t("delete") + '</button>';
  actions += '<a class="btn btn-secondary btn-sm" href="profile.html?id=' + b.providerId + '">' + t("view_profile") + '</a>';
  return '<article class="card b-card"><div class="b-head"><div><div class="b-id">' + escapeHtml(b.id) + '</div><h3>' + escapeHtml(b.providerName) + '</h3></div><span class="status ' + key + '">' + t(key) + '</span></div>' +
    '<div class="b-body">' +
    '<div><span>' + t("service") + '</span><b>' + escapeHtml(b.service) + (b.serviceOption ? ' – ' + escapeHtml(b.serviceOption) : '') + '</b></div>' +
    '<div><span>' + t("customer") + '</span><b>' + escapeHtml(b.customerName) + '</b></div>' +
    '<div><span>' + t("date") + '</span><b>' + formatDate(b.date) + '</b></div>' +
    '<div><span>' + t("time") + '</span><b>' + t("slot_" + b.timeSlot) + '</b></div>' +
    '<div><span>' + t("area") + '</span><b>' + escapeHtml(b.area) + '</b></div>' +
    '<div><span>' + t("b_phone") + '</span><b dir="ltr">' + escapeHtml(b.phone) + '</b></div>' +
    (b.notes ? '<div style="grid-column:1/-1"><span>' + t("b_notes") + '</span><b>' + escapeHtml(b.notes) + '</b></div>' : "") +
    '</div><div class="b-actions">' + actions + '</div></article>';
}

function renderBookings() {
  var all = getBookings();
  renderStats(all);
  var q = document.getElementById("bSearch").value.trim().toLowerCase();
  var list = all.filter(function (b) {
    if (activeFilter !== "all" && b.status.toLowerCase() !== activeFilter) return false;
    if (q && (b.id + " " + b.providerName + " " + b.service).toLowerCase().indexOf(q) === -1) return false;
    return true;
  });
  var grid = document.getElementById("bookingGrid");
  if (all.length === 0) {
    grid.innerHTML = '<div class="empty" style="grid-column:1/-1"><i class="fa-regular fa-calendar-xmark"></i><h3>' + t("no_bookings") + '</h3><p>' + t("no_bookings_d") + '</p><a class="btn btn-primary" href="providers.html">' + t("cta_btn") + '</a></div>';
    return;
  }
  if (list.length === 0) {
    grid.innerHTML = '<div class="empty" style="grid-column:1/-1"><i class="fa-solid fa-filter-circle-xmark"></i><h3>' + t("no_filtered") + '</h3></div>';
    return;
  }
  grid.innerHTML = list.map(bookingCardHTML).join("");
  grid.querySelectorAll("[data-cancel]").forEach(function (b) { b.addEventListener("click", function () { openModal(b.dataset.cancel); }); });
  grid.querySelectorAll("[data-delete]").forEach(function (b) { b.addEventListener("click", function () { deleteBooking(b.dataset.delete); }); });
}

function openModal(id) { pendingCancelId = id; document.getElementById("modal").classList.add("open"); document.getElementById("mKeep").focus(); }
function closeModal() { pendingCancelId = null; document.getElementById("modal").classList.remove("open"); }

function cancelBooking(id) {
  var list = getBookings();
  list.forEach(function (b) { if (b.id === id && b.status === "Pending") b.status = "Cancelled"; });
  saveBookings(list);
  updateBookingCount(); renderBookings(); showToast(t("booking_cancelled"));
}
function deleteBooking(id) {
  saveBookings(getBookings().filter(function (b) { return b.id !== id; }));
  updateBookingCount(); renderBookings(); showToast(t("booking_deleted"));
}

function onLanguageChange() { renderBookings(); }

renderLayout("bookings");
renderBookings();
document.getElementById("bSearch").addEventListener("input", renderBookings);
document.getElementById("mKeep").addEventListener("click", closeModal);
document.getElementById("mYes").addEventListener("click", function () { if (pendingCancelId) cancelBooking(pendingCancelId); closeModal(); });
document.getElementById("modal").addEventListener("click", function (e) { if (e.target === this) closeModal(); });
document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeModal(); });
document.getElementById("clearCancelled").addEventListener("click", function () {
  saveBookings(getBookings().filter(function (b) { return b.status !== "Cancelled"; }));
  updateBookingCount(); renderBookings(); showToast(t("booking_deleted"));
});
// keep the page in sync if bookings change in another tab
window.addEventListener("storage", function (e) { if (e.key === "sahulat_bookings") { renderBookings(); updateBookingCount(); } });
