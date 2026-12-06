/* Contact page: info cards, map, and a form that opens the visitor's email app */
function renderContact() {
  document.getElementById("contactCards").innerHTML =
    '<a class="card" href="mailto:' + SITE.email + '"><div class="icon-tile"><i class="fa-solid fa-envelope"></i></div><h3>' + t("email_us") + '</h3><p>' + SITE.email + '</p></a>' +
    '<a class="card" href="tel:' + SITE.phoneRaw + '"><div class="icon-tile blue"><i class="fa-solid fa-phone"></i></div><h3>' + t("call_us") + '</h3><p dir="ltr">' + SITE.phone + '</p></a>' +
    '<a class="card" href="https://wa.me/' + SITE.whatsapp + '" target="_blank" rel="noopener"><div class="icon-tile"><i class="fa-brands fa-whatsapp"></i></div><h3>' + t("whatsapp") + '</h3><p dir="ltr">' + SITE.phone + '</p></a>';
  document.getElementById("visitBox").innerHTML = locationHTML();
}

function setError(field, message) {
  var box = document.getElementById("c-" + field);
  box.classList.toggle("invalid", message !== "");
  document.getElementById("ce-" + field).textContent = message;
  return message === "";
}
function validateContact() {
  var name = document.getElementById("cName").value.trim();
  var email = document.getElementById("cEmail").value.trim();
  var msg = document.getElementById("cMessage").value.trim();
  var a = setError("name", name.length >= 2 ? "" : t("err_c_name"));
  var b = setError("email", /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "" : t("err_c_email"));
  var c = setError("message", msg.length >= 10 ? "" : t("err_c_message"));
  return a && b && c;
}

function onLanguageChange() { renderContact(); }
renderLayout("contact");
renderContact();

document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();
  if (!validateContact()) return;
  var subject = "Sahulat message from " + document.getElementById("cName").value.trim();
  var body = document.getElementById("cMessage").value.trim() + "\n\nReply to: " + document.getElementById("cEmail").value.trim();
  showToast(t("c_opening"));
  window.location.href = "mailto:" + SITE.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
});
["cName", "cEmail", "cMessage"].forEach(function (id) {
  document.getElementById(id).addEventListener("blur", validateContact);
});
