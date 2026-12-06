/* Landing page: categories, search, top providers, live stats */
var homeProviders = [];

function renderCategories() {
  var descKeys = { "Home Services": "cat_home_d", "Health": "cat_health_d", "Bills & Top-ups": "cat_bills_d", "Education": "cat_edu_d" };
  var html = "";
  CATEGORIES.forEach(function (cat, i) {
    var chips = SERVICE_OPTIONS[cat.key].slice(0, 4).map(function (o) {
      return '<a class="opt-chip" href="' + optionLink(cat.key, o) + '"><i class="fa-solid ' + o.icon + '"></i>' + optionName(o) + '</a>';
    }).join("");
    html += '<article class="card cat-card">' +
      '<div class="icon-tile ' + (i % 2 ? "blue" : "") + '"><i class="fa-solid ' + cat.icon + '"></i></div>' +
      '<h3>' + t(cat.tkey) + '</h3><p>' + t(descKeys[cat.key]) + '</p>' +
      '<div class="opt-list">' + chips + '</div>' +
      '<a class="go" href="providers.html?category=' + encodeURIComponent(cat.key) + '">' + t("explore") + ' <i class="fa-solid fa-arrow-' + (currentLang === "ur" ? "left" : "right") + '"></i></a></article>';
  });
  document.getElementById("categoryGrid").innerHTML = html;
}

function renderTopProviders() {
  var box = document.getElementById("topProviders");
  var top = homeProviders.slice().sort(function (a, b) { return b.rating - a.rating; }).slice(0, 3);
  box.innerHTML = top.map(providerCardHTML).join("");
  bindFavouriteButtons(box, renderTopProviders);
}

function renderStats() {
  var total = 0, areaList = [];
  homeProviders.forEach(function (p) {
    total += p.rating;
    p.areas.forEach(function (a) { if (areaList.indexOf(a) === -1) areaList.push(a); });
  });
  document.getElementById("statProviders").textContent = homeProviders.length;
  document.getElementById("statAreas").textContent = areaList.length;
  document.getElementById("statRating").textContent = (total / homeProviders.length).toFixed(1);
}

function onLanguageChange() { renderCategories(); document.getElementById("visitBox").innerHTML = locationHTML(); if (homeProviders.length) renderTopProviders(); }

renderLayout("home");
renderCategories();
applyLanguage();
document.getElementById("visitBox").innerHTML = locationHTML();

document.getElementById("heroSearch").addEventListener("submit", function (e) {
  e.preventDefault();
  var q = document.getElementById("heroInput").value.trim();
  window.location.href = "providers.html" + (q ? "?q=" + encodeURIComponent(q) : "");
});

loadProviders().then(function (list) {
  homeProviders = list;
  renderStats(); renderTopProviders();
  // search suggestions from real data
  var seen = [], opts = "";
  list.forEach(function (p) { [p.service, p.name].forEach(function (s) { if (seen.indexOf(s) === -1) { seen.push(s); opts += '<option value="' + escapeHtml(s) + '">'; } }); });
  document.getElementById("suggest").innerHTML = opts;
}).catch(function () {
  document.getElementById("topProviders").innerHTML = '<div class="alert alert-error" style="grid-column:1/-1"><i class="fa-solid fa-triangle-exclamation"></i>' + t("load_error") + '</div>';
});
