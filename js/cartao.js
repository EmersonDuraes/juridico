(function () {
  "use strict";
  var S = window.SITE || {}, id = document.body.getAttribute("data-card");
  var D = (S.cartoes || {})[id]; if (!D) return;
  var $ = function (s) { return document.querySelector(s); };
  var wa = (D.whatsapp || S.whatsapp || "").replace(/\D/g, "");
  var tel = D.telefone || S.telefoneExibicao || "";
  var email = D.email || S.email || "";
  var end = D.endereco || S.endereco || "";
  var site = D.site || "index.html";
  var ic = {
    wa: '<path d="M20 12a8 8 0 0 1-11.9 7L4 20l1.1-4A8 8 0 1 1 20 12z"/><path d="M9 9c.5 2.5 2.5 4.5 5 5l1.2-1.2-1.8-.9-.8.6c-.9-.4-1.6-1.1-2-2l.6-.8-.9-1.8z"/>',
    tel: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    ig: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r=".8"/>',
    pin: '<path d="M12 21s7-6.2 7-11a7 7 0 0 0-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
    web: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
    save: '<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>',
    share: '<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="m8.2 10.8 7.6-3.6M8.2 13.2l7.6 3.6"/>'
  };
  function svg(k) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ic[k] + '</svg>'; }
  document.title = D.nome + " · Martins & Pamplona";
  var nome = D.nome.replace(/^(Dra?\.)\s*/i, ""), fem = /^Dra\./i.test(D.nome);
  $("#cArea").textContent = D.area || "";
  $("#cFrase").textContent = D.frase ? "“" + D.frase + "”" : "";

  /* emblema: imagem própria (se houver) ou monograma desenhado com as iniciais */
  function emblem() {
    if (D.emblema) return '<img src="' + D.emblema + '" alt="">';
    var ini = (D.iniciais || "").split(""), two = ini.length > 1;
    var t = function (ch, x, op) {
      return '<text x="0" y="0" transform="translate(' + x + ' 470) scale(.8 1.12)" text-anchor="middle" font-family="Georgia,\'Times New Roman\',serif" font-size="440" fill="url(#lg)" fill-opacity="' + op + '">' + ch + '</text>';
    };
    return '<svg viewBox="0 0 800 666" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6e7b8"/><stop offset=".45" stop-color="#d8b567"/><stop offset="1" stop-color="#a47d2c"/></linearGradient></defs>' +
      '<image href="img/emblema-base.png" width="800" height="666"/>' +
      (two ? t(ini[0], 345, 1) + t(ini[1], 470, .95) : t(ini[0], 400, 1)) + '</svg>';
  }
  var emb = '<span class="emb">' + emblem() + '</span>';
  var fs1 = Math.min(8.9, 62 / (nome.length * .5)).toFixed(2), fs2 = Math.min(7.6, 66 / (nome.length * .52)).toFixed(2);
  $("#front").innerHTML = emb + '<div class="nm" style="font-size:' + fs1 + 'cqw">' + nome + '</div><div class="sub">ADVOCACIA &amp; ASSESSORIA</div>';
  var tel0 = D.telefone || S.telefoneExibicao || "", end0 = (D.endereco || S.endereco || "").replace(/,\s*(São Paulo\/SP)$/, "<br>$1");
  function li(k, t) { return '<li><i>' + svg(k) + '</i><span>' + t + '</span></li>'; }
  var lis = "";
  if (tel0) lis += li("wa", tel0);
  if (D.instagram) lis += li("ig", "@" + D.instagram);
  if (email) lis += li("mail", email);
  if (end0) lis += li("pin", end0);
  $("#back").innerHTML = '<span class="wm">' + emblem() + '</span><div class="strip"></div><div class="disc">' + emb + '</div>' +
    '<div class="nm" style="font-size:' + fs2 + 'cqw">' + nome + '</div><div class="rl">' + (fem ? "Advogada" : "Advogado") + (D.oab ? " · " + D.oab : "") + '</div><div class="bar"></div><ul>' + lis + '</ul>';

  function act(k, label, val, href, cls, ext) {
    return '<a class="act ' + (cls || "") + '" href="' + href + '"' + (ext ? ' target="_blank" rel="noopener"' : "") + '><i>' + svg(k) + '</i><span><small>' + label + '</small><em>' + val + '</em></span></a>';
  }
  var h = "";
  if (wa) h += act("wa", "WhatsApp", "Falar agora", "https://wa.me/" + wa + "?text=" + encodeURIComponent("Olá, " + D.nome + "! Gostaria de uma orientação jurídica."), "act--main", true);
  if (tel) h += act("tel", "Telefone", tel, "tel:+" + (wa || tel.replace(/\D/g, "")));
  if (email) h += act("mail", "E-mail", email, "mailto:" + email);
  if (D.instagram) h += act("ig", "Instagram", "@" + D.instagram, "https://instagram.com/" + D.instagram, "", true);
  if (end) h += act("pin", "Localização", end, "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(S.mapaBusca || end), "", true);
  h += act("web", "Site do escritório", "Martins &amp; Pamplona", site);
  $("#acts").innerHTML = h;
  $("#row2").innerHTML = '<button class="act" id="bSave" type="button">' + svg("save") + 'Salvar contato</button><button class="act" id="bShare" type="button">' + svg("share") + 'Compartilhar</button>';
  $("#foot").innerHTML = '<img src="img/monograma.png" alt="">Martins &amp; Pamplona Advocacia &amp; Assessoria<br>' + end;

  $("#bSave").addEventListener("click", function () {
    var v = ["BEGIN:VCARD", "VERSION:3.0", "FN:" + D.nome, "ORG:Martins & Pamplona Advocacia & Assessoria", "TITLE:" + (D.cargo || "Advogado(a)")];
    if (wa) v.push("TEL;TYPE=CELL:+" + wa);
    if (email) v.push("EMAIL:" + email);
    if (D.instagram) v.push("URL:https://instagram.com/" + D.instagram);
    if (end) v.push("ADR;TYPE=WORK:;;" + end + ";;;;");
    v.push("END:VCARD");
    var a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([v.join("\r\n")], { type: "text/vcard" }));
    a.download = id + ".vcf"; document.body.appendChild(a); a.click(); a.remove();
  });
  $("#bShare").addEventListener("click", function () {
    var u = location.href;
    if (navigator.share) navigator.share({ title: D.nome, text: "Cartão virtual — " + D.nome, url: u }).catch(function () {});
    else if (navigator.clipboard) navigator.clipboard.writeText(u).then(function () { $("#bShare").lastChild.textContent = "Link copiado"; });
  });

  var fl = $("#flip"), tip = $("#tip");
  function turn() {
    var on = fl.classList.toggle("flipped");
    fl.setAttribute("aria-pressed", on ? "true" : "false");
    tip.textContent = on ? "Toque para ver a frente" : "Toque no cartão para virar";
  }
  fl.addEventListener("click", turn);
  fl.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); turn(); } });
})();
