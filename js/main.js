/* =====================================================================
   Mariage Charlène & Guy — Logique du site
   Les données viennent de js/config.js (window.MARIAGE).
   ===================================================================== */
(() => {
  "use strict";

  const C = window.MARIAGE;
  if (!C) {
    console.error("js/config.js est introuvable : le site ne peut pas s'afficher.");
    return;
  }
  document.documentElement.classList.add("js");

  /* ---------------------------------------------------------------
     Utilitaires
     --------------------------------------------------------------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  // Typographie française : espace insécable avant ? ! : ; » et après «
  const fr = (s) => String(s ?? "").replace(/ ([?!:;»])/g, " $1").replace(/« /g, "« ");
  const esc = (s) =>
    fr(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const icon = (id, cls = "icon") => `<svg class="${cls}" aria-hidden="true"><use href="#${id}"/></svg>`;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const couple = `${C.couple.mariee} & ${C.couple.marie}`;
  const waLink = (num, text) => `https://wa.me/${num}?text=${encodeURIComponent(text)}`;
  const mapsLink = (lat, lng) => `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
  const fcfa = (n) => `${Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ")} FCFA`;
  const heureCourte = (h) => h.replace(":00", "h").replace(":", "h");
  const jourCourt = (jour) => jour.split(" ").slice(0, 2).join(" ").replace(/^(\w{3})\w*/, "$1.").toLowerCase();

  let toastTimer;
  function toast(message) {
    const el = $("#toast");
    el.textContent = message;
    el.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-visible"), 3200);
  }

  /* ---------------------------------------------------------------
     Rendu des contenus
     --------------------------------------------------------------- */
  function renderProgramme() {
    const jours = [];
    C.programme.forEach((ev) => {
      let j = jours.find((x) => x.jour === ev.jour);
      if (!j) jours.push((j = { jour: ev.jour, events: [] }));
      j.events.push(ev);
    });

    $("#programme").innerHTML = jours
      .map(
        (j) => `
      <div class="day">
        <p class="day__label smallcaps reveal">${esc(j.jour)}</p>
        ${j.events
          .map(
            (ev) => `
          <article class="event reveal">
            ${icon(ev.icone, "event__icon")}
            <p class="event__time">${esc(heureCourte(ev.heure))}</p>
            <h3 class="event__title">${esc(ev.titre)}</h3>
            <p class="event__place">${esc(ev.lieu)}</p>
            <p class="event__desc">${esc(ev.description)}</p>
            ${ev.repere ? `<p class="event__repere">${esc(ev.repere)}</p>` : ""}
            ${ev.tenue ? `<p class="event__tenue">Tenue : ${esc(ev.tenue)}</p>` : ""}
            <div><a class="event__map" href="${mapsLink(ev.lat, ev.lng)}" target="_blank" rel="noopener">${icon("ic-pin")}S'y rendre</a></div>
          </article>`
          )
          .join("")}
      </div>`
      )
      .join("");
  }

  function renderDressCode() {
    const d = C.dressCode;
    $("#dress-intro").textContent = fr(d.intro);
    $("#swatches").innerHTML = d.couleurs
      .map(
        (c) => `
        <div class="swatch">
          <span class="swatch__chip" style="background:${esc(c.hex)}"></span>
          <span class="swatch__name">${esc(c.nom)}</span>
        </div>`
      )
      .join("");
    $("#dress-tips").innerHTML = d.conseils.map((t) => `<li>${esc(t)}</li>`).join("");
  }

  function renderInfos() {
    $("#routes").innerHTML = C.acces
      .map(
        (r) => `
        <li>
          <strong>${esc(r.depuis)}</strong>
          <span class="route__time">${esc(r.duree)}</span>
          <p>${esc(r.detail)}</p>
        </li>`
      )
      .join("");

    $("#meteo").textContent = fr(C.meteo);

    $("#hotels").innerHTML = C.hotels
      .map((h) => {
        const msg = `Bonjour, je suis invité(e) au mariage de ${couple} (${C.datesTexte}) et je souhaite réserver une chambre : ${h.nom}.`;
        return `
        <article class="hotel reveal">
          <p class="hotel__cat smallcaps">${esc(h.categorie)}</p>
          <h4 class="hotel__name">${esc(h.nom)}</h4>
          <p class="hotel__meta"><span>${esc(h.distance)}</span><span>${esc(h.prix)}</span></p>
          <p class="hotel__note">${esc(h.note)}</p>
          <div class="hotel__actions">
            <a href="${waLink(C.contact.hebergement, msg)}" target="_blank" rel="noopener">${icon("ic-chat")}Réserver</a>
            <a href="${mapsLink(h.lat, h.lng)}" target="_blank" rel="noopener">${icon("ic-pin")}Itinéraire</a>
          </div>
        </article>`;
      })
      .join("");

    $("#hotels-note").innerHTML = `Les réservations sont coordonnées par notre comité d'accueil : <a href="tel:+${esc(
      C.contact.hebergement
    )}">${esc(C.contact.hebergementAffiche)}</a> (WhatsApp).`;
  }

  function renderFaq() {
    $("#faq").innerHTML = C.faq
      .map(
        (f) => `
        <details>
          <summary>${esc(f.q)}</summary>
          <p>${esc(f.r)}</p>
        </details>`
      )
      .join("");
  }

  function renderStory() {
    $("#story-quote").textContent = fr(C.citation);

    if (Array.isArray(C.histoire) && C.histoire.length) {
      const box = $("#story-text");
      box.innerHTML = C.histoire.map((p) => `<p>${esc(p)}</p>`).join("");
      box.hidden = false;
    }

    $("#chapters").innerHTML = C.galerie
      .map(
        (g, i) => `
        <li class="chapter reveal">
          <button class="chapter__photo" type="button" data-photo="${i}" aria-label="Agrandir la photo : ${esc(g.titre)}">
            <img src="${esc(g.src)}" alt="${esc(g.legende)}" loading="lazy" decoding="async" style="object-position:${esc(g.position || "50% 20%")}" />
          </button>
          <div>
            <p class="chapter__label smallcaps">${esc(g.etiquette)}</p>
            <h3 class="chapter__title script">${esc(g.titre)}</h3>
            <p class="chapter__caption">${esc(g.legende)}</p>
          </div>
        </li>`
      )
      .join("");
  }

  function renderGifts() {
    $("#gifts").innerHTML = C.cadeaux
      .map((g) => {
        const msg = `Bonjour ${couple} 🎁 Je souhaite participer au cadeau « ${g.titre} » de votre liste de mariage. Comment puis-je procéder ?`;
        return `
        <article class="gift reveal">
          <img class="gift__img" src="${esc(g.image)}" alt="" loading="lazy" decoding="async" />
          <div class="gift__body">
            <h3 class="gift__title">${esc(g.titre)}</h3>
            <p class="gift__desc">${esc(g.description)}</p>
            <div class="gift__foot">
              ${g.valeur ? `<span class="gift__value">≈ ${fcfa(g.valeur)}</span>` : "<span></span>"}
              <a class="gift__cta" href="${waLink(C.contact.whatsapp, msg)}" target="_blank" rel="noopener">${icon("ic-gift")}Offrir</a>
            </div>
          </div>
        </article>`;
      })
      .join("");

    $("#gift-other-btn").href = waLink(
      C.contact.whatsapp,
      `Bonjour ${couple} 🎁 J'aimerais vous faire un cadeau pour votre mariage. Comment puis-je participer ?`
    );
  }

  function renderRsvpOptions() {
    $$("[data-deadline]").forEach((el) => (el.textContent = C.rsvpDateLimiteTexte));

    $("#events-checks").innerHTML = C.programme
      .map(
        (ev) => `
        <label class="check">
          <input type="checkbox" name="evenements" value="${esc(ev.id)}" checked />
          <span class="check__box">${icon("ic-check")}</span>
          <span class="check__text">${esc(ev.titre)}<small>${esc(ev.jour.replace(/ 2027$/, ""))} · ${esc(heureCourte(ev.heure))}</small></span>
        </label>`
      )
      .join("");

    $("#f-hotel").innerHTML =
      `<option value="Peu importe">Peu importe / à conseiller</option>` +
      C.hotels.map((h) => `<option value="${esc(h.nom)}">${esc(h.nom)} (${esc(h.distance)})</option>`).join("");
    $("#f-nuits").innerHTML = C.nuits.map((n) => `<option value="${esc(n)}">${esc(n)}</option>`).join("");

    $("#rsvp-how").textContent = fr(
      C.rsvp.endpoint
        ? "Votre réponse sera transmise directement aux mariés."
        : "Votre réponse s'ouvrira dans WhatsApp, déjà rédigée : il vous suffira d'appuyer sur « Envoyer »."
    );

    if (Date.now() > new Date(C.rsvpDateLimite).getTime()) {
      const late = $("#rsvp-late");
      late.textContent = fr(
        `La date limite de confirmation (${C.rsvpDateLimiteTexte}) est passée. Vous pouvez tout de même nous répondre : nous ferons notre possible !`
      );
      late.hidden = false;
    }
  }

  /* ---------------------------------------------------------------
     Compte à rebours
     --------------------------------------------------------------- */
  const target = new Date(C.compteARebours).getTime();
  const units = [
    ["j", "Jours"],
    ["h", "Heures"],
    ["m", "Minutes"],
    ["s", "Secondes"],
  ];

  function buildCountdowns() {
    $$("[data-countdown]").forEach((el) => {
      el.innerHTML = units
        .map(
          ([k, lbl], i) =>
            `${i ? '<span class="countdown__sep" aria-hidden="true">:</span>' : ""}<span class="countdown__unit"><span class="countdown__num" data-u="${k}">0</span><span class="countdown__lbl">${lbl}</span></span>`
        )
        .join("");
    });
  }

  function tick() {
    const diff = target - Date.now();
    if (diff <= 0) {
      const afterWedding = diff < -2 * 24 * 3600 * 1000;
      $$("[data-countdown]").forEach((el) => {
        el.innerHTML = `<p class="countdown__done">${afterWedding ? "Merci d'avoir célébré avec nous !" : "C'est le grand jour !"}</p>`;
      });
      return false;
    }
    const s = Math.floor(diff / 1000);
    const v = { j: Math.floor(s / 86400), h: Math.floor((s % 86400) / 3600), m: Math.floor((s % 3600) / 60), s: s % 60 };
    $$(".countdown__num").forEach((n) => {
      const k = n.dataset.u;
      n.textContent = k === "j" ? String(v.j) : String(v[k]).padStart(2, "0");
    });
    return true;
  }

  function startCountdown() {
    buildCountdowns();
    if (tick()) {
      const id = setInterval(() => {
        if (!tick()) clearInterval(id);
      }, 1000);
    }
    $$("[data-countdown]").forEach((el) => {
      const j = Math.max(0, Math.ceil((target - Date.now()) / 86400000));
      el.setAttribute("aria-label", `Plus que ${j} jours avant le mariage`);
    });
  }

  /* ---------------------------------------------------------------
     Ajout à l'agenda (.ics)
     --------------------------------------------------------------- */
  function buildICS() {
    const pad = (n) => String(n).padStart(2, "0");
    const utc = (d) =>
      `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}T${pad(d.getUTCHours())}${pad(d.getUTCMinutes())}00Z`;
    const txt = (s) => String(s).replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");
    const fold = (line) => {
      const out = [];
      while (line.length > 60) {
        out.push(line.slice(0, 60));
        line = " " + line.slice(60);
      }
      out.push(line);
      return out.join("\r\n");
    };
    const now = utc(new Date());
    const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Mariage Charlene et Guy//FR", "CALSCALE:GREGORIAN", "METHOD:PUBLISH"];
    C.programme.forEach((ev) => {
      const start = new Date(`${ev.date}T${ev.heure}:00+01:00`);
      const end = new Date(start.getTime() + (ev.duree || 120) * 60000);
      lines.push(
        "BEGIN:VEVENT",
        `UID:${ev.id}-${ev.date}@mariage-charlene-guy`,
        `DTSTAMP:${now}`,
        `DTSTART:${utc(start)}`,
        `DTEND:${utc(end)}`,
        `SUMMARY:${txt(`${ev.titre} · Mariage ${couple}`)}`,
        `LOCATION:${txt(`${ev.lieu}, ${ev.adresse}`)}`,
        `DESCRIPTION:${txt(`${ev.description}\n${mapsLink(ev.lat, ev.lng)}`)}`,
        `GEO:${ev.lat};${ev.lng}`,
        "END:VEVENT"
      );
    });
    lines.push("END:VCALENDAR");
    return lines.map(fold).join("\r\n");
  }

  function downloadICS() {
    const blob = new Blob([buildICS()], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "mariage-charlene-guy.ics";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    toast("Le programme a été ajouté à vos téléchargements 📅");
  }

  /* ---------------------------------------------------------------
     Musique (facultative)
     --------------------------------------------------------------- */
  let audio = null;
  const musicBtn = $("#music-toggle");

  function setMusicState(playing) {
    musicBtn.setAttribute("aria-pressed", String(playing));
    musicBtn.setAttribute("aria-label", playing ? "Couper la musique" : "Activer la musique");
  }

  function startMusic() {
    if (!C.musique) return;
    if (!audio) {
      audio = new Audio(C.musique);
      audio.loop = true;
      audio.volume = 0.55;
      musicBtn.hidden = false;
      musicBtn.addEventListener("click", () => {
        if (audio.paused) audio.play().then(() => setMusicState(true)).catch(() => {});
        else {
          audio.pause();
          setMusicState(false);
        }
      });
    }
    audio.play().then(() => setMusicState(true)).catch(() => setMusicState(false));
  }

  /* ---------------------------------------------------------------
     Enveloppes
     --------------------------------------------------------------- */
  const envelope = $("#envelope");
  let openingTimer = null;

  envelope.addEventListener("click", () => {
    if (openingTimer) return;
    startMusic();
    envelope.classList.add("is-open");
    document.body.classList.add("is-opening");
    openingTimer = setTimeout(() => {
      openingTimer = null;
      location.hash = "#/invitation";
    }, reduceMotion ? 80 : 2300);
  });

  function resetEnvelope() {
    clearTimeout(openingTimer);
    openingTimer = null;
    envelope.classList.remove("is-open");
    document.body.classList.remove("is-opening");
  }

  const storyEnv = $("#story-env");
  let storyTimer;
  storyEnv.addEventListener("click", () => storyEnv.classList.toggle("is-open"));

  function playStoryEnvelope() {
    clearTimeout(storyTimer);
    storyEnv.classList.remove("is-open");
    storyTimer = setTimeout(() => storyEnv.classList.add("is-open"), reduceMotion ? 0 : 600);
  }

  /* ---------------------------------------------------------------
     Apparition au défilement
     --------------------------------------------------------------- */
  const io =
    "IntersectionObserver" in window && !reduceMotion
      ? new IntersectionObserver(
          (entries) => {
            entries.forEach((e) => {
              if (e.isIntersecting) {
                e.target.classList.add("is-visible");
                io.unobserve(e.target);
              }
            });
          },
          { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
        )
      : null;

  function observeReveals(root) {
    $$(".reveal:not(.is-visible)", root).forEach((el) => (io ? io.observe(el) : el.classList.add("is-visible")));
  }

  /* ---------------------------------------------------------------
     Navigation (#/details, #/rsvp, …)
     --------------------------------------------------------------- */
  const views = new Map($$(".view").map((v) => [v.dataset.view, v]));
  const ROUTES = { "": "accueil", invitation: "invitation", details: "details", rsvp: "rsvp", histoire: "histoire", cadeaux: "cadeaux" };
  const baseTitle = document.title;
  let current = null;

  const parseHash = () => ROUTES[location.hash.replace(/^#\/?/, "").split(/[?#/]/)[0]] || "accueil";

  function show(name) {
    if (name === current) return;
    const next = views.get(name);
    const isFirst = current === null;

    views.forEach((v, key) => {
      if (key !== name) {
        v.hidden = true;
        v.classList.remove("is-active", "is-entering");
      }
    });

    next.hidden = false;
    next.classList.add("is-active");
    next.classList.remove("is-entering");
    if (!reduceMotion) {
      void next.offsetWidth; // relance l'animation d'entrée
      next.classList.add("is-entering");
    }

    document.body.dataset.view = name;
    document.body.classList.toggle("is-intro", name === "accueil");
    $("#topbar-title").textContent = next.dataset.title || "";
    document.title = name === "accueil" ? baseTitle : `${next.dataset.title} · ${baseTitle}`;
    window.scrollTo(0, 0);

    if (!isFirst) {
      const h1 = $("h1", next);
      if (h1) h1.focus({ preventScroll: true });
    }

    current = name;
    observeReveals(next);
    updateTopbar();

    if (name === "accueil") resetEnvelope();
    if (name === "histoire") playStoryEnvelope();
    if (name === "rsvp") prepareRsvpView();
  }

  window.addEventListener("hashchange", () => show(parseHash()));

  /* Barre du haut : visible après un peu de défilement sur les pages intérieures */
  const INNER = new Set(["details", "rsvp", "histoire", "cadeaux"]);
  function updateTopbar() {
    document.body.classList.toggle("show-topbar", INNER.has(current) && window.scrollY > 140);
  }
  window.addEventListener("scroll", updateTopbar, { passive: true });

  /* ---------------------------------------------------------------
     Formulaire RSVP
     --------------------------------------------------------------- */
  const form = $("#rsvp-form");
  const STORE_KEY = "cg-mariage-rsvp";
  const done = $("#rsvp-done");

  const radioValue = (name) => (form.querySelector(`input[name="${name}"]:checked`) || {}).value || "";

  function syncConditional() {
    const yes = radioValue("presence") === "oui";
    $("#if-yes").hidden = !yes;
    $("#field-accomp").hidden = !(yes && radioValue("places") === "2");
    $("#heb-group").hidden = !(yes && $("#f-heb").checked);
  }
  function clearError(e) {
    const field = e.target.closest(".field");
    if (field) field.classList.remove("is-invalid");
    if (!form.querySelector(".field.is-invalid")) $("#form-error").hidden = true;
  }
  form.addEventListener("change", (e) => {
    syncConditional();
    clearError(e);
  });
  form.addEventListener("input", clearError);

  function collect() {
    const presence = radioValue("presence");
    const yes = presence === "oui";
    const evIds = yes ? $$('input[name="evenements"]:checked', form).map((i) => i.value) : [];
    return {
      nom: $("#f-nom").value.trim(),
      telephone: $("#f-tel").value.trim(),
      presence,
      places: yes ? radioValue("places") : "0",
      accompagnant: yes && radioValue("places") === "2" ? $("#f-accomp").value.trim() : "",
      evenements: evIds,
      hebergement: yes && $("#f-heb").checked,
      hotel: yes && $("#f-heb").checked ? $("#f-hotel").value : "",
      nuits: yes && $("#f-heb").checked ? $("#f-nuits").value : "",
      regime: yes ? $("#f-regime").value.trim() : "",
      message: $("#f-message").value.trim(),
    };
  }

  function validate(d) {
    const errors = [];
    const mark = (el, msg) => {
      el.closest(".field").classList.add("is-invalid");
      errors.push({ el, msg });
    };
    if (d.nom.length < 2) mark($("#f-nom"), "votre nom");
    if (d.telephone.replace(/\D/g, "").length < 8) mark($("#f-tel"), "un numéro de téléphone valide");
    if (!d.presence) mark($('input[name="presence"]', form), "si vous serez présent(e)");
    if (d.presence === "oui" && !["1", "2"].includes(d.places)) mark($('input[name="places"]', form), "le nombre de places");
    if (d.presence === "oui" && !d.evenements.length) mark($('input[name="evenements"]', form), "au moins un moment de la fête");
    return errors;
  }

  const eventLabel = (id) => {
    const ev = C.programme.find((e) => e.id === id);
    return ev ? `${ev.titre} (${jourCourt(ev.jour)} ${heureCourte(ev.heure)})` : id;
  };
  const placesLabel = (p) => (p === "2" ? "Deux places" : "Une place");

  function buildMessage(d) {
    const lines = [`💌 RSVP – Mariage ${couple}`, "", `Nom : ${d.nom}`, `Téléphone : ${d.telephone}`];
    if (d.presence === "oui") {
      lines.push(`Présence : ✅ Oui – ${placesLabel(d.places)}`);
      if (d.accompagnant) lines.push(`Accompagné(e) de : ${d.accompagnant}`);
      lines.push(`Je serai présent(e) à : ${d.evenements.map(eventLabel).join(", ")}`);
      if (d.hebergement) lines.push(`Hébergement souhaité : ${d.hotel} – ${d.nuits}`);
      if (d.regime) lines.push(`Régime / allergies : ${d.regime}`);
    } else {
      lines.push("Présence : ❌ Je ne pourrai malheureusement pas être là");
    }
    if (d.message) lines.push("", `Mot pour les mariés : ${d.message}`);
    return lines.join("\n");
  }

  function summaryRows(d) {
    const rows = [
      ["Nom", d.nom],
      ["Présence", d.presence === "oui" ? `Oui · ${placesLabel(d.places)}` : "Non"],
    ];
    if (d.accompagnant) rows.push(["Avec", d.accompagnant]);
    if (d.presence === "oui") rows.push(["Moments", d.evenements.map((id) => eventLabel(id)).join(", ")]);
    if (d.hebergement) rows.push(["Hébergement", `${d.hotel} – ${d.nuits}`]);
    return rows.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("");
  }

  function fillForm(d) {
    $("#f-nom").value = d.nom || "";
    $("#f-tel").value = d.telephone || "";
    $$('input[name="presence"]', form).forEach((i) => (i.checked = i.value === d.presence));
    $$('input[name="places"]', form).forEach((i) => (i.checked = i.value === d.places));
    $("#f-accomp").value = d.accompagnant || "";
    if (Array.isArray(d.evenements) && d.presence === "oui") {
      $$('input[name="evenements"]', form).forEach((i) => (i.checked = d.evenements.includes(i.value)));
    }
    $("#f-heb").checked = !!d.hebergement;
    if (d.hotel) $("#f-hotel").value = d.hotel;
    if (d.nuits) $("#f-nuits").value = d.nuits;
    $("#f-regime").value = d.regime || "";
    $("#f-message").value = d.message || "";
    syncConditional();
  }

  function readStored() {
    try {
      return JSON.parse(localStorage.getItem(STORE_KEY) || "null");
    } catch {
      return null;
    }
  }

  function prepareRsvpView() {
    const stored = readStored();
    if (stored && stored.data && form.hidden === false) {
      const date = new Date(stored.date).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
      const d = stored.data;
      const etat = d.presence === "oui" ? `présent(e), ${placesLabel(d.places).toLowerCase()}` : "absent(e)";
      $("#rsvp-already-text").textContent = `Vous avez déjà répondu le ${date} (${etat}). Vous pouvez modifier votre réponse ci-dessous.`;
      $("#rsvp-already").hidden = false;
    }
  }

  $("#rsvp-edit").addEventListener("click", () => {
    $("#rsvp-already").hidden = true;
    $("#f-nom").focus();
  });

  $("#rsvp-again").addEventListener("click", () => {
    done.hidden = true;
    form.hidden = false;
    $("#rsvp-already").hidden = true;
    window.scrollTo(0, 0);
    $("#f-nom").focus();
  });

  function showDone(d, { sent, viaWhatsApp, failed, wa }) {
    form.hidden = true;
    $("#rsvp-already").hidden = true;
    done.hidden = false;

    const firstName = d.nom.split(/\s+/)[0];
    $("#rsvp-done-title").textContent = fr(d.presence === "oui" ? `Merci ${firstName} !` : `Merci ${firstName}`);

    let text;
    if (failed) {
      text = "L'envoi automatique n'a pas abouti. Pas d'inquiétude : envoyez simplement votre réponse aux mariés sur WhatsApp grâce au bouton ci-dessous.";
    } else if (viaWhatsApp) {
      text = "Votre réponse est prête dans WhatsApp : il ne vous reste plus qu'à appuyer sur « Envoyer ». Si WhatsApp ne s'est pas ouvert, utilisez le bouton ci-dessous.";
    } else if (sent) {
      text =
        d.presence === "oui"
          ? "Votre présence est bien enregistrée. Nous avons hâte de célébrer ce grand moment avec vous !"
          : "Votre réponse est bien enregistrée. Vous nous manquerez, merci d'avoir pris le temps de nous répondre.";
    }
    $("#rsvp-done-text").textContent = fr(text);
    $("#rsvp-summary").innerHTML = summaryRows(d);

    const waBtn = $("#rsvp-wa");
    waBtn.href = wa;
    $("#rsvp-wa-label").textContent = sent ? "Prévenir aussi sur WhatsApp" : "Envoyer sur WhatsApp";
    waBtn.classList.toggle("btn--ghost", !!sent);

    window.scrollTo(0, 0);
    done.focus({ preventScroll: true });
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    $$(".field.is-invalid", form).forEach((f) => f.classList.remove("is-invalid"));
    const errBox = $("#form-error");
    const d = collect();
    const errors = validate(d);

    if (errors.length) {
      errBox.textContent = `Merci d'indiquer ${errors.map((x) => x.msg).join(", ")}.`;
      errBox.hidden = false;
      errors[0].el.focus();
      return;
    }
    errBox.hidden = true;

    const wa = waLink(C.contact.whatsapp, buildMessage(d));
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify({ data: d, date: new Date().toISOString() }));
    } catch {
      /* stockage indisponible : sans conséquence */
    }

    if (!C.rsvp.endpoint) {
      // Ouverture immédiate de WhatsApp (dans le geste de l'utilisateur, pour éviter le blocage des pop-ups)
      const win = window.open(wa, "_blank");
      if (win) win.opener = null;
      showDone(d, { viaWhatsApp: true, wa });
      return;
    }

    const btn = $("#rsvp-submit");
    btn.disabled = true;
    btn.textContent = "Envoi en cours…";
    try {
      const payload = new URLSearchParams({
        date: new Date().toISOString(),
        nom: d.nom,
        telephone: d.telephone,
        presence: d.presence,
        places: d.places,
        accompagnant: d.accompagnant,
        evenements: d.evenements.map(eventLabel).join(" | "),
        hebergement: d.hebergement ? `${d.hotel} – ${d.nuits}` : "",
        regime: d.regime,
        message: d.message,
      });
      await fetch(C.rsvp.endpoint, { method: "POST", mode: "no-cors", body: payload });
      showDone(d, { sent: true, wa });
    } catch {
      showDone(d, { failed: true, wa });
    } finally {
      btn.disabled = false;
      btn.textContent = "Envoyer ma réponse";
    }
  });

  /* ---------------------------------------------------------------
     Visionneuse photo
     --------------------------------------------------------------- */
  const lb = $("#lightbox");
  let lbIndex = 0;

  function lbShow(i) {
    const n = C.galerie.length;
    lbIndex = (i + n) % n;
    const g = C.galerie[lbIndex];
    const img = $("#lb-img");
    img.src = g.src;
    img.alt = g.legende;
    $("#lb-label").textContent = g.etiquette;
    $("#lb-title").textContent = g.titre;
    $("#lb-caption").textContent = fr(g.legende);
  }

  function lbOpen(i) {
    lbShow(i);
    if (typeof lb.showModal === "function") lb.showModal();
    else lb.setAttribute("open", "");
  }

  function lbClose() {
    if (typeof lb.close === "function") lb.close();
    else lb.removeAttribute("open");
  }

  $("#chapters").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-photo]");
    if (btn) lbOpen(Number(btn.dataset.photo));
  });

  lb.addEventListener("click", (e) => {
    const action = e.target.closest("[data-lb]")?.dataset.lb;
    if (action === "close") lbClose();
    else if (action === "prev") lbShow(lbIndex - 1);
    else if (action === "next") lbShow(lbIndex + 1);
    else if (e.target === lb) lbClose();
  });

  lb.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") lbShow(lbIndex - 1);
    if (e.key === "ArrowRight") lbShow(lbIndex + 1);
  });

  let touchX = null;
  lb.addEventListener("touchstart", (e) => (touchX = e.changedTouches[0].clientX), { passive: true });
  lb.addEventListener("touchend", (e) => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 45) lbShow(lbIndex + (dx < 0 ? 1 : -1));
    touchX = null;
  });

  /* ---------------------------------------------------------------
     Initialisation
     --------------------------------------------------------------- */
  renderProgramme();
  renderDressCode();
  renderInfos();
  renderFaq();
  renderStory();
  renderGifts();
  renderRsvpOptions();

  $$(".collage .piece").forEach((p, i) => p.style.setProperty("--i", i));
  $("#btn-ics").addEventListener("click", downloadICS);

  const stored = readStored();
  if (stored && stored.data) fillForm(stored.data);

  startCountdown();
  show(parseHash());
})();
