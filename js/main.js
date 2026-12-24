// Golden Hands Massage & Spa — Kampot

// Paste your n8n Webhook URL here (Webhook node -> Production URL).
// Until this is set, the booking form will show a friendly message
// instead of trying to send anywhere.
var N8N_WEBHOOK_URL = 'https://n8n.srv873866.hstgr.cloud/webhook/21e3ebeb-3ec7-41d2-814e-a03a1d2a4f2a';

// Booking form status messages, by page language (document.documentElement.lang)
var BOOKING_MESSAGES = {
  en: {
    pastDate: 'We can\'t take same-day or back-dated bookings online — please choose a date from tomorrow onward, or call us at +855 12 847 747 for same-day requests.',
    notConnected: 'Online booking isn\'t connected yet — please call or WhatsApp us at +855 12 847 747 to book.',
    sending: 'Sending your request…',
    success: 'Thank you! Your booking request has been sent — we\'ll confirm by phone or WhatsApp shortly.',
    error: 'Something went wrong sending your request. Please call or WhatsApp us at +855 12 847 747 to book directly.'
  },
  fr: {
    pastDate: 'Nous ne pouvons pas prendre de réservation en ligne le jour même ou pour une date passée — merci de choisir une date à partir de demain, ou appelez-nous au +855 12 847 747 pour une demande le jour même.',
    notConnected: 'La réservation en ligne n\'est pas encore connectée — merci de nous appeler ou nous écrire sur WhatsApp au +855 12 847 747 pour réserver.',
    sending: 'Envoi de votre demande…',
    success: 'Merci ! Votre demande de réservation a été envoyée — nous confirmerons par téléphone ou WhatsApp sous peu.',
    error: 'Un problème est survenu lors de l\'envoi de votre demande. Merci de nous appeler ou nous écrire sur WhatsApp au +855 12 847 747 pour réserver directement.'
  },
  it: {
    pastDate: 'Non possiamo accettare prenotazioni online in giornata o per una data passata — scegli una data a partire da domani, oppure chiamaci al +855 12 847 747 per richieste last minute.',
    notConnected: 'La prenotazione online non è ancora collegata — chiamaci o scrivici su WhatsApp al +855 12 847 747 per prenotare.',
    sending: 'Invio della tua richiesta…',
    success: 'Grazie! La tua richiesta di prenotazione è stata inviata — confermeremo a breve per telefono o WhatsApp.',
    error: 'Si è verificato un problema nell\'invio della richiesta. Chiamaci o scrivici su WhatsApp al +855 12 847 747 per prenotare direttamente.'
  }
};

// Treatment menu, by page language — mirrors the Treatment menu on the page.
var TREATMENT_GROUPS = {
  en: {
    groups: [
      ['Massage & Spa', ['Traditional Khmer Massage', 'Khmer Yoga Massage', 'Traditional Khmer Oil Massage', 'Back & Shoulder Oil Massage', 'Aroma Massage & Face', 'Aromatherapy Oil Massage', 'Deep Tissue Massage', 'Apsara Four Hands Massage', 'Aloe Vera Cream Massage', 'Warm Oil Massage', 'Hot Stone Massage', 'Head Massage', 'Foot Relaxation Massage', 'Foot & Back Relaxation Massage', 'Full Legs Relaxation Massage']],
      ['Face & Body', ['Facial Massage', 'Traditional Khmer Body Scrub', 'Aroma Salt Body Scrub', 'Manicure Treatment', 'Pedicure Treatment', 'Foot SPA Treatment']],
      ['Waxing', ['Waxing (ask in person for area)']],
      ['Combo Packages', ['Combo Package — $52', 'Combo Package — $56']]
    ],
    extra: 'Not sure yet'
  },
  fr: {
    groups: [
      ['Massage & Spa', ['Massage Traditionnel Khmer', 'Massage Khmer Yoga', "Massage à l'Huile Khmer Traditionnel", 'Massage à l\'Huile Dos & Épaules', 'Massage Aromatique & Visage', "Massage à l'Huile Aromathérapie", 'Massage en Profondeur', 'Apsara Four Hands Massage', "Massage à la Crème d'Aloe Vera", "Massage à l'Huile Chaude", 'Massage aux Pierres Chaudes', 'Massage de la Tête', 'Massage Relaxant des Pieds', 'Massage Relaxant Pieds & Dos', 'Massage Relaxant des Jambes Complètes']],
      ['Visage & Corps', ['Massage du Visage', 'Gommage Corporel Khmer Traditionnel', 'Gommage Corporel au Sel Aromatique', 'Manucure', 'Pédicure', 'Soin SPA des Pieds']],
      ['Épilation', ['Épilation (demandez en personne pour la zone)']],
      ['Forfaits Combinés', ['Forfait Combiné — $52', 'Forfait Combiné — $56']]
    ],
    extra: 'Pas encore sûr(e)'
  },
  it: {
    groups: [
      ['Massaggio e Spa', ['Massaggio Tradizionale Khmer', 'Massaggio Khmer Yoga', "Massaggio all'Olio Khmer Tradizionale", "Massaggio all'Olio Schiena e Spalle", 'Massaggio Aromatico e Viso', "Massaggio all'Olio Aromaterapia", 'Massaggio Profondo', 'Apsara Four Hands Massage', 'Massaggio alla Crema di Aloe Vera', "Massaggio all'Olio Caldo", 'Massaggio con Pietre Calde', 'Massaggio alla Testa', 'Massaggio Rilassante ai Piedi', 'Massaggio Rilassante Piedi e Schiena', 'Massaggio Rilassante Gambe Complete']],
      ['Viso e Corpo', ['Massaggio al Viso', 'Scrub Corpo Khmer Tradizionale', 'Scrub Corpo al Sale Aromatico', 'Manicure', 'Pedicure', 'Trattamento SPA Piedi']],
      ['Depilazione', ['Depilazione (chiedi di persona per la zona)']],
      ['Pacchetti Combinati', ['Pacchetto Combinato — $52', 'Pacchetto Combinato — $56']]
    ],
    extra: 'Non ancora sicuro/a'
  }
};

// All therapists are female — labels below are deliberately feminine (FR/IT).
var THERAPISTS = ['Chanmey', 'Somnang', 'Kunthea', 'Kanha', 'Muy', 'Lisa', 'Neang', 'Rath'];

var GUEST_FIELD_UI = {
  en: { guestLabel: 'Guest', treatmentLabel: 'Treatment', therapistLabel: 'Preferred Therapist', noPreference: 'No preference', note: 'Therapist choice is subject to availability — we\'ll confirm by phone or WhatsApp. For groups larger than 6, please call us directly.' },
  fr: { guestLabel: 'Personne', treatmentLabel: 'Soin', therapistLabel: 'Thérapeute Préférée', noPreference: 'Sans préférence', note: 'Le choix de la thérapeute dépend de sa disponibilité — nous confirmerons par téléphone ou WhatsApp. Pour un groupe de plus de 6 personnes, merci de nous appeler directement.' },
  it: { guestLabel: 'Persona', treatmentLabel: 'Trattamento', therapistLabel: 'Terapista Preferita', noPreference: 'Nessuna preferenza', note: 'La scelta della terapista dipende dalla disponibilità — confermeremo per telefono o WhatsApp. Per un gruppo di più di 6 persone, chiamaci direttamente.' }
};

function buildTreatmentOptionsHtml(lang, selected) {
  var data = TREATMENT_GROUPS[lang] || TREATMENT_GROUPS.en;
  var html = '';
  data.groups.forEach(function (group) {
    html += '<optgroup label="' + group[0] + '">';
    group[1].forEach(function (opt) {
      html += '<option' + (opt === selected ? ' selected' : '') + '>' + opt + '</option>';
    });
    html += '</optgroup>';
  });
  html += '<option' + (data.extra === selected ? ' selected' : '') + '>' + data.extra + '</option>';
  return html;
}

function buildTherapistOptionsHtml(lang, selected) {
  var ui = GUEST_FIELD_UI[lang] || GUEST_FIELD_UI.en;
  var html = '<option value=""' + (!selected ? ' selected' : '') + '>' + ui.noPreference + '</option>';
  THERAPISTS.forEach(function (name) {
    html += '<option' + (name === selected ? ' selected' : '') + '>' + name + '</option>';
  });
  return html;
}

function buildGuestBlockHtml(lang, index, selectedTreatment, selectedTherapist) {
  var ui = GUEST_FIELD_UI[lang] || GUEST_FIELD_UI.en;
  return '<div class="guest-block">' +
    '<p class="guest-block-title">' + ui.guestLabel + ' ' + index + '</p>' +
    '<div class="form-row">' +
    '<label>' + ui.treatmentLabel + '<select name="treatment_' + index + '">' + buildTreatmentOptionsHtml(lang, selectedTreatment) + '</select></label>' +
    '<label>' + ui.therapistLabel + '<select name="therapist_' + index + '">' + buildTherapistOptionsHtml(lang, selectedTherapist) + '</select></label>' +
    '</div>' +
    '</div>';
}

document.addEventListener('DOMContentLoaded', function () {
  var pageLang = (document.documentElement.lang || 'en').slice(0, 2);
  if (!GUEST_FIELD_UI[pageLang]) pageLang = 'en';

  // Mobile nav toggle
  var burger = document.getElementById('burger');
  var nav = document.getElementById('siteNav');
  if (burger && nav) {
    burger.addEventListener('click', function () {
      var isOpen = nav.classList.toggle('open');
      burger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Menu tab switching
  var tabs = document.querySelectorAll('.menu-tab');
  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var target = tab.getAttribute('data-tab');

      tabs.forEach(function (t) { t.classList.remove('active'); });
      tab.classList.add('active');

      document.querySelectorAll('.menu-panel').forEach(function (panel) {
        panel.classList.toggle('active', panel.id === 'panel-' + target);
      });
    });
  });

  // Scroll reveal
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    revealEls.forEach(function (el) { observer.observe(el); });

    // Safety net: if a renderer executes JS but never scrolls (e.g. a
    // crawler or automated screenshot tool), don't leave content hidden
    // forever — reveal everything after a short grace period.
    setTimeout(function () {
      revealEls.forEach(function (el) { el.classList.add('in'); });
    }, 2500);
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  // Footer year
  var yr = document.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();

  // Booking date: no same-day bookings, earliest selectable day is tomorrow
  var bookingDate = document.getElementById('bookingDate');
  var minBookingDate = null;
  if (bookingDate) {
    var tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    minBookingDate = formatLocalDate(tomorrow);
    bookingDate.min = minBookingDate;
  }

  function formatLocalDate(d) {
    var y = d.getFullYear();
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + day;
  }

  // Booking form: one treatment + therapist choice per guest
  var guestCountSelect = document.getElementById('guestCount');
  var guestFieldsContainer = document.getElementById('guestFields');

  function renderGuestFields() {
    var count = parseInt(guestCountSelect.value, 10) || 1;

    var existing = [];
    guestFieldsContainer.querySelectorAll('.guest-block').forEach(function (block) {
      var tSel = block.querySelector('select[name^="treatment_"]');
      var thSel = block.querySelector('select[name^="therapist_"]');
      existing.push({
        treatment: tSel ? tSel.value : '',
        therapist: thSel ? thSel.value : ''
      });
    });

    var html = '';
    for (var i = 1; i <= count; i++) {
      var prev = existing[i - 1] || {};
      html += buildGuestBlockHtml(pageLang, i, prev.treatment, prev.therapist);
    }
    guestFieldsContainer.innerHTML = html;
  }

  if (guestCountSelect && guestFieldsContainer) {
    renderGuestFields();
    guestCountSelect.addEventListener('change', renderGuestFields);
  }

  // Booking form -> n8n webhook
  var bookingForm = document.getElementById('bookingForm');
  var bookingStatus = document.getElementById('bookingStatus');
  if (bookingForm && bookingStatus) {
    var msg = BOOKING_MESSAGES[pageLang] || BOOKING_MESSAGES.en;

    bookingForm.addEventListener('submit', function (e) {
      e.preventDefault();

      if (bookingDate && bookingDate.value && minBookingDate && bookingDate.value < minBookingDate) {
        setStatus('error', msg.pastDate);
        bookingDate.focus();
        return;
      }

      if (!N8N_WEBHOOK_URL || N8N_WEBHOOK_URL.indexOf('REPLACE_WITH') === 0) {
        setStatus('error', msg.notConnected);
        return;
      }

      var submitBtn = bookingForm.querySelector('button[type="submit"]');
      var data = Object.fromEntries(new FormData(bookingForm).entries());
      data.source = 'goldenhands-website';
      data.pageLanguage = pageLang;
      data.submittedAt = new Date().toISOString();

      submitBtn.disabled = true;
      setStatus('pending', msg.sending);

      fetch(N8N_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      })
        .then(function (res) {
          if (!res.ok) throw new Error('Request failed with status ' + res.status);
          setStatus('success', msg.success);

          var guestCount = parseInt(data.guests, 10) || 1;
          var treatments = [];
          var therapists = [];
          for (var gi = 1; gi <= guestCount; gi++) {
            if (data['treatment_' + gi]) treatments.push(data['treatment_' + gi]);
            if (data['therapist_' + gi]) therapists.push(data['therapist_' + gi]);
          }

          window.dataLayer = window.dataLayer || [];
          window.dataLayer.push({
            event: 'booking_request',
            booking_treatment: treatments.join(', '),
            booking_therapist: therapists.join(', '),
            booking_guests: data.guests,
            booking_date: data.date,
            booking_time: data.time
          });

          bookingForm.reset();
          if (guestCountSelect && guestFieldsContainer) renderGuestFields();
        })
        .catch(function () {
          setStatus('error', msg.error);
        })
        .finally(function () {
          submitBtn.disabled = false;
        });
    });
  }

  function setStatus(kind, message) {
    bookingStatus.textContent = message;
    bookingStatus.className = 'form-status ' + kind;
  }
});
