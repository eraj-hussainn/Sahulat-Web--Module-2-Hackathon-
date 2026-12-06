/* Provider profile page: shows one provider chosen by ?id= */
var currentProvider = null;
var allForProfile = [];

function renderProfile() {
  var box = document.getElementById("profile");
  if (!currentProvider) {
    box.innerHTML = '<div class="empty"><i class="fa-solid fa-user-slash"></i><h3>' + t("provider_missing") + '</h3><p></p><a class="btn btn-primary" href="providers.html">' + t("back_list") + '</a></div>';
    return;
  }
  var p = currentProvider;
  var isFav = getFavourites().indexOf(p.id) !== -1;
  var related = allForProfile.filter(function (o) { return o.category === p.category && o.id !== p.id; }).slice(0, 3);
  document.title = p.name + " – Sahulat";

  box.innerHTML =
    '<p class="crumbs"><a href="providers.html">' + t("nav_providers") + '</a> / ' + escapeHtml(categoryLabel(p.category)) + ' / ' + escapeHtml(p.name) + '</p>' +
    '<div class="layout-2"><div>' +
    '<div class="card"><div class="profile-head"><div class="avatar" aria-hidden="true">' + initials(p.name) + '</div>' +
    '<div style="flex:1;min-width:200px"><h1 style="font-size:1.75rem">' + escapeHtml(p.name) + '</h1>' +
    '<p class="p-cat" style="font-size:1rem"><i class="fa-solid ' + categoryIcon(p.category) + '"></i> ' + escapeHtml(categoryLabel(p.category)) + ' · ' + escapeHtml(p.service) + '</p>' +
    '<p style="margin-top:6px">' + (p.verified ? '<span class="verified"><i class="fa-solid fa-circle-check"></i>' + t("verified") + '</span>' : '<span class="verified unverified">' + t("not_verified") + '</span>') + '</p></div>' +
    '<button class="icon-btn" id="favBtn" aria-pressed="' + isFav + '" aria-label="Save provider" style="color:' + (isFav ? "var(--heart)" : "inherit") + '"><i class="fa-' + (isFav ? "solid" : "regular") + ' fa-heart"></i></button></div>' +
    '<div class="info-grid">' +
    '<div class="info-box"><strong style="color:var(--star)"><i class="fa-solid fa-star"></i> ' + p.rating.toFixed(1) + '</strong><span>' + p.reviews + ' ' + t("reviews") + '</span></div>' +
    '<div class="info-box"><strong>' + p.experienceYears + ' ' + t("years").split(" ")[0] + '</strong><span>' + t("experience") + '</span></div>' +
    '<div class="info-box"><strong>' + formatPKR(p.startingPrice) + '</strong><span>' + t("starting") + '</span></div>' +
    '<div class="info-box"><strong>' + p.areas.length + '</strong><span>' + t("areas_served") + '</span></div></div>' +
    '<h3>' + t("about") + '</h3><p style="margin:6px 0 20px">' + escapeHtml(p.description) + '</p>' +
    '<h3>' + t("services_offered") + '</h3><ul class="check-list" style="margin:6px 0 20px">' + p.services.map(function (s) { return '<li><i class="fa-solid fa-check"></i>' + escapeHtml(s) + '</li>'; }).join("") + '</ul>' +
    '<h3>' + t("areas_served") + '</h3><div class="areas-list" style="margin-top:8px">' + p.areas.map(function (a) { return '<a class="tag" href="providers.html?area=' + encodeURIComponent(a) + '"><i class="fa-solid fa-location-dot"></i> ' + escapeHtml(a) + '</a>'; }).join("") + '</div>' +
    '</div></div>' +
    '<aside class="card sticky"><h3>' + t("price_range") + '</h3>' +
    '<p style="font-size:1.5rem;font-weight:700;color:var(--ink);margin:6px 0 16px">' + formatPKR(p.startingPrice) + ' – ' + Number(p.maxPrice).toLocaleString("en-PK") + '</p>' +
    '<div class="summary-row"><span>' + t("availability") + '</span><span>' + escapeHtml(p.availability) + '</span></div>' +
    '<div class="summary-row"><span>' + t("languages") + '</span><span>' + escapeHtml(p.languages.join(", ")) + '</span></div>' +
    '<a class="btn btn-primary btn-lg btn-block" style="margin-top:20px" href="booking.html?provider=' + p.id + '"><i class="fa-solid fa-calendar-check"></i>' + t("book_now") + '</a>' +
    '</aside></div>' +
    (related.length ? '<h2 style="margin:48px 0 16px;font-size:1.4rem">' + t("similar") + '</h2><div class="grid grid-3" id="related">' + related.map(providerCardHTML).join("") + '</div>' : "");

  document.getElementById("favBtn").addEventListener("click", function () { toggleFavourite(p.id); renderProfile(); });
  var rel = document.getElementById("related");
  if (rel) bindFavouriteButtons(rel, renderProfile);
}

function onLanguageChange() { renderProfile(); }

renderLayout("providers");
loadProviders().then(function (list) {
  allForProfile = list;
  currentProvider = findProvider(list, getParam("id"));
  renderProfile();
}).catch(function () {
  document.getElementById("profile").innerHTML = '<div class="alert alert-error"><i class="fa-solid fa-triangle-exclamation"></i>' + t("load_error") + '</div>';
});
