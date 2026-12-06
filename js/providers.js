/* Provider listing page: load JSON, filter, sort, render */
var allProviders = [];

function fillSelects() {
  var cat = document.getElementById("fCategory"), area = document.getElementById("fArea");
  var catVal = cat.value, areaVal = area.value;
  cat.innerHTML = '<option value="">' + t("all_categories") + '</option>' + CATEGORIES.map(function (c) { return '<option value="' + c.key + '">' + t(c.tkey) + '</option>'; }).join("");
  area.innerHTML = '<option value="">' + t("all_areas") + '</option>' + AREAS.map(function (a) { return '<option value="' + a + '">' + a + '</option>'; }).join("");
  cat.value = catVal; area.value = areaVal;
}

function renderPills() {
  var current = document.getElementById("fCategory").value;
  var html = '<button type="button" class="pill-btn ' + (current === "" ? "active" : "") + '" data-cat="">' + t("all") + '</button>';
  CATEGORIES.forEach(function (c) {
    html += '<button type="button" class="pill-btn ' + (current === c.key ? "active" : "") + '" data-cat="' + c.key + '"><i class="fa-solid ' + c.icon + '"></i> ' + t(c.tkey) + '</button>';
  });
  var box = document.getElementById("catPills");
  box.innerHTML = html;
  box.querySelectorAll("button").forEach(function (b) {
    b.addEventListener("click", function () { document.getElementById("fCategory").value = b.dataset.cat; applyFilters(); });
  });
}

function getFilteredProviders() {
  var q = document.getElementById("fSearch").value.trim().toLowerCase();
  var category = document.getElementById("fCategory").value;
  var area = document.getElementById("fArea").value;
  var verifiedOnly = document.getElementById("fVerified").checked;
  var savedOnly = document.getElementById("fSaved").checked;
  var favs = getFavourites();
  var sort = document.getElementById("fSort").value;

  var result = allProviders.filter(function (p) {
    var text = providerSearchText(p);
    if (q && text.indexOf(q) === -1) return false;
    if (category && p.category !== category) return false;
    if (area && p.areas.indexOf(area) === -1) return false;
    if (verifiedOnly && !p.verified) return false;
    if (savedOnly && favs.indexOf(p.id) === -1) return false;
    return true;
  });

  result.sort(function (a, b) {
    if (sort === "low") return a.startingPrice - b.startingPrice;
    if (sort === "high") return b.startingPrice - a.startingPrice;
    if (sort === "exp") return b.experienceYears - a.experienceYears;
    return b.rating - a.rating;
  });
  return result;
}

function applyFilters() {
  var list = getFilteredProviders();
  var grid = document.getElementById("providerGrid");
  document.getElementById("resultCount").textContent = list.length + " " + t("results");
  renderPills();
  if (list.length === 0) {
    grid.innerHTML = '<div class="empty" style="grid-column:1/-1"><i class="fa-solid fa-magnifying-glass-location"></i><h3>' + t("no_results") + '</h3><p>' + t("no_results_d") + '</p><button class="btn btn-primary" id="emptyClear" type="button">' + t("clear_filters") + '</button></div>';
    document.getElementById("emptyClear").addEventListener("click", clearFilters);
    return;
  }
  grid.innerHTML = list.map(providerCardHTML).join("");
  bindFavouriteButtons(grid, applyFilters);
  // keep the URL in sync so filters can be shared
  var params = new URLSearchParams();
  var q = document.getElementById("fSearch").value.trim();
  if (q) params.set("q", q);
  if (document.getElementById("fCategory").value) params.set("category", document.getElementById("fCategory").value);
  if (document.getElementById("fArea").value) params.set("area", document.getElementById("fArea").value);
  history.replaceState(null, "", params.toString() ? "?" + params.toString() : "providers.html");
}

function clearFilters() {
  document.getElementById("fSearch").value = "";
  document.getElementById("fCategory").value = "";
  document.getElementById("fArea").value = "";
  document.getElementById("fSort").value = "rating";
  document.getElementById("fVerified").checked = false;
  document.getElementById("fSaved").checked = false;
  applyFilters();
}

function onLanguageChange() { fillSelects(); applyLanguage(); applyFilters(); }

renderLayout("providers");
fillSelects();
applyLanguage();
document.getElementById("fSearch").value = getParam("q") || "";
document.getElementById("fCategory").value = getParam("category") || "";
document.getElementById("fArea").value = getParam("area") || "";

["fSearch", "fCategory", "fArea", "fSort", "fVerified", "fSaved"].forEach(function (id) {
  document.getElementById(id).addEventListener(id === "fSearch" ? "input" : "change", applyFilters);
});
document.getElementById("clearBtn").addEventListener("click", clearFilters);

loadProviders().then(function (list) { allProviders = list; applyFilters(); })
  .catch(function () {
    document.getElementById("providerGrid").innerHTML = '<div class="alert alert-error" style="grid-column:1/-1"><i class="fa-solid fa-triangle-exclamation"></i>' + t("load_error") + '</div>';
  });
