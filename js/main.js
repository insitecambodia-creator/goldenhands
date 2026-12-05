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

document.addEventListener('DOMContentLoaded', function () {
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

  // Booking form -> n8n webhook
  var bookingForm = document.getElementById('bookingForm');
  var bookingStatus = document.getElementById('bookingStatus');
  if (bookingForm && bookingStatus) {
    var pageLang = (document.documentElement.lang || 'en').slice(0, 2);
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

          window.dataLayer = window.dataLayer || [];
          window.dataLayer.push({
            event: 'booking_request',
            booking_treatment: data.treatment,
            booking_guests: data.guests,
            booking_date: data.date,
            booking_time: data.time
          });

          bookingForm.reset();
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
