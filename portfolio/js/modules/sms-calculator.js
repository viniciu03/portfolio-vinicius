/* =========================================================================
   SMS CALCULATOR — counts characters and segments (GSM 03.38 / UCS-2)
   for the "SMS, SMPP e o limite de 160 caracteres" case.
   The sample message follows the page language until the reader types.
   ========================================================================= */
(function (Portfolio) {
  'use strict';

  var GSM = '@£$¥èéùìòÇ\nØø\rÅåΔ_ΦΓΛΩΠΨΣΘΞÆæßÉ !"#¤%&\'()*+,-./0123456789:;<=>?¡ABCDEFGHIJKLMNOPQRSTUVWXYZÄÖÑÜ§¿abcdefghijklmnopqrstuvwxyzäöñüà';
  var EXT = '^{}\\[~]|€\f';
  var MAP = { '—': '-', '–': '-', '“': '"', '”': '"', '‘': "'", '’': "'", '…': '...', '«': '"', '»': '"', ' ': ' ' };
  var DEFAULTS = {
    pt: 'Olá, Ana! Seu pedido 4821 saiu para entrega e chega hoje entre 14h e 18h. Acompanhe pelo app ou responda SAIR para não receber mais avisos.',
    en: 'Hi Ana! Your order 4821 is out for delivery and arrives today between 2pm and 6pm. Track it in the app — reply STOP to opt out.'
  };

  var ta, out, edited = false;

  function esc(s) {
    return s.replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; })
            .replace(/\n/g, '\\n').replace(/\r/g, '\\r');
  }

  function analyze(text) {
    var units = 0, gsm = true, bad = [];
    Array.from(text).forEach(function (ch) {
      if (GSM.indexOf(ch) !== -1) units += 1;
      else if (EXT.indexOf(ch) !== -1) units += 2;
      else { gsm = false; if (bad.indexOf(ch) === -1 && bad.length < 6) bad.push(ch); }
    });
    if (!gsm) units = text.length; /* UTF-16 code units */
    var single = gsm ? 160 : 70, multi = gsm ? 153 : 67;
    var segments = units === 0 ? 0 : (units <= single ? 1 : Math.ceil(units / multi));
    var capacity = segments <= 1 ? single : segments * multi;
    return { gsm: gsm, units: units, segments: segments, left: capacity - units, bad: bad, single: single, multi: multi };
  }

  function toGsm(text) {
    return Array.from(text).map(function (ch) {
      if (GSM.indexOf(ch) !== -1 || EXT.indexOf(ch) !== -1) return ch;
      if (MAP[ch]) return MAP[ch];
      var base = ch.normalize ? ch.normalize('NFD').replace(/[̀-ͯ]/g, '') : ch;
      if (base && Array.from(base).every(function (c) { return GSM.indexOf(c) !== -1; })) return base;
      return '?';
    }).join('');
  }

  function render() {
    var a = analyze(ta.value);
    out.enc.textContent = a.gsm ? 'GSM-7' : 'UCS-2';
    out.enc.classList.toggle('alert', !a.gsm);
    out.len.textContent = a.units;
    out.seg.textContent = a.segments;
    out.left.textContent = a.left;
    out.fix.disabled = a.gsm;

    var html = '';
    var shown = Math.min(a.segments, 8);
    for (var i = 0; i < shown; i++) {
      var size = a.segments === 1 ? a.single : a.multi;
      var used = i < a.segments - 1 ? size : a.units - (a.segments - 1) * a.multi;
      var pct = Math.max(4, Math.min(100, Math.round(used / size * 100)));
      html += '<span><i style="width:' + pct + '%"></i></span>';
    }
    if (a.segments > 8) html += '<em>+' + (a.segments - 8) + '</em>';
    out.bar.innerHTML = html;
    out.bar.classList.toggle('ucs', !a.gsm);

    var pt, en;
    if (a.units === 0) {
      pt = 'Escreva uma mensagem para ver quantos segmentos ela ocupa.';
      en = 'Type a message to see how many segments it takes.';
    } else if (!a.gsm) {
      var list = a.bad.map(function (c) { return '<code>' + esc(c) + '</code>'; }).join(' ');
      pt = 'Fora do GSM-7: ' + list + '. Basta um caractere assim para a mensagem ir em UCS-2, e o limite cai de 160 para 70 caracteres (67 por parte).';
      en = 'Not in GSM-7: ' + list + '. One character like this switches the message to UCS-2, and the limit drops from 160 to 70 characters (67 per part).';
    } else if (a.segments === 1) {
      pt = 'Cabe em um SMS. Em GSM-7 o limite é de 160 caracteres.';
      en = 'Fits in one SMS. GSM-7 allows 160 characters.';
    } else {
      pt = 'Acima de 160, a mensagem é dividida em partes de 153 caracteres, porque 7 ficam para o cabeçalho que junta as partes no celular.';
      en = 'Above 160, the message is split into 153-character parts, because 7 go to the header that reassembles them on the phone.';
    }
    out.hint.innerHTML = '<span lang="pt-BR">' + pt + '</span><span lang="en">' + en + '</span>';
  }

  function useSample() {
    if (!edited) { ta.value = DEFAULTS[Portfolio.lang()]; render(); }
  }

  Portfolio.modules.smsCalculator = {
    init: function () {
      ta = document.getElementById('sms-text');
      if (!ta) return;
      out = {
        enc: document.getElementById('sms-enc'),
        len: document.getElementById('sms-len'),
        seg: document.getElementById('sms-seg'),
        left: document.getElementById('sms-left'),
        bar: document.getElementById('sms-bar'),
        hint: document.getElementById('sms-hint'),
        fix: document.getElementById('sms-fix')
      };
      ta.addEventListener('input', function () { edited = true; render(); });
      out.fix.addEventListener('click', function () { ta.value = toGsm(ta.value); edited = true; render(); });
      Portfolio.on('lang', useSample);
      useSample();
    },
    analyze: analyze
  };
})(window.Portfolio);
