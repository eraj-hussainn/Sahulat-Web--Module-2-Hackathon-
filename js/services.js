/* Services page: every category with its service options */
var activeCategory = getParam("category") || "all";

function renderServiceTabs() {
  var html = '<button type="button" class="pill-btn ' + (activeCategory === "all" ? "active" : "") + '" data-cat="all">' + t("all") + '</button>';
  CATEGORIES.forEach(function (c) {
    html += '<button type="button" class="pill-btn ' + (activeCategory === c.key ? "active" : "") + '" data-cat="' + c.key + '"><i class="fa-solid ' + c.icon + '"></i> ' + t(c.tkey) + '</button>';
  });
  var box = document.getElementById("svcTabs");
  box.innerHTML = html;
  box.querySelectorAll("button").forEach(function (b) {
    b.addEventListener("click", function () { activeCategory = b.dataset.cat; renderServices(); });
  });
}

function renderServices() {
  renderServiceTabs();
  var descKeys = { "Home Services": "cat_home_d", "Health": "cat_health_d", "Bills & Top-ups": "cat_bills_d", "Education": "cat_edu_d" };
  var html = "";
  CATEGORIES.forEach(function (cat) {
    if (activeCategory !== "all" && activeCategory !== cat.key) return;
    html += '<section class="svc-section"><div class="svc-head"><div class="icon-tile"><i class="fa-solid ' + cat.icon + '"></i></div>' +
      '<div style="flex:1"><h2 style="font-size:1.4rem">' + t(cat.tkey) + '</h2><p>' + t(descKeys[cat.key]) + '</p></div>' +
      '<a class="btn btn-secondary btn-sm" href="providers.html?category=' + encodeURIComponent(cat.key) + '">' + t("view_all_in") + '</a></div>' +
      '<div class="grid grid-opt">' +
      SERVICE_OPTIONS[cat.key].map(function (o) {
        return '<a class="card opt-card" href="' + optionLink(cat.key, o) + '"><div class="icon-tile"><i class="fa-solid ' + o.icon + '"></i></div>' +
          '<div><h3>' + optionName(o) + '</h3><small>' + countForOption(o) + ' ' + t("providers_n") + '</small></div><i class="fa-solid fa-chevron-right"></i></a>';
      }).join("") + '</div></section>';
  });
  document.getElementById("svcList").innerHTML = html;
}

function onLanguageChange() { renderServices(); }
renderLayout("services");
renderServices();
