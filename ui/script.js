(function () {
  var C = window.NOVA_LOADING || {};
  var $ = function (id) { return document.getElementById(id); };
  var T = (C.i18n && C.i18n[C.locale]) || (C.i18n && (C.i18n.en || C.i18n.tr)) || {};

  /* ── Inline SVG ikonlar (CDN'siz, offline güvenli) ── */
  var ICONS = {
    discord:'<svg viewBox="0 0 640 512"><path d="M524.5 69.8a1.5 1.5 0 0 0 -.8-.7A485.1 485.1 0 0 0 404.1 32a1.8 1.8 0 0 0 -1.9 .9 337.5 337.5 0 0 0 -14.9 30.6 447.8 447.8 0 0 0 -134.4 0 309.5 309.5 0 0 0 -15.1-30.6 1.9 1.9 0 0 0 -1.9-.9A483.7 483.7 0 0 0 116.1 69.1a1.7 1.7 0 0 0 -.8 .7C39.1 183.7 18.2 294.7 28.4 404.4a2 2 0 0 0 .8 1.4A487.7 487.7 0 0 0 176 479.9a1.9 1.9 0 0 0 2.1-.7A348.2 348.2 0 0 0 208.1 430.4a1.9 1.9 0 0 0 -1-2.6 321.2 321.2 0 0 1 -45.9-21.9 1.9 1.9 0 0 1 -.2-3.1c3.1-2.3 6.2-4.7 9.1-7.1a1.8 1.8 0 0 1 1.9-.3c96.2 43.9 200.4 43.9 295.5 0a1.8 1.8 0 0 1 1.9 .2c2.9 2.4 6 4.9 9.1 7.2a1.9 1.9 0 0 1 -.2 3.1 301.4 301.4 0 0 1 -45.9 21.8 1.9 1.9 0 0 0 -1 2.6 391.1 391.1 0 0 0 30 48.8 1.9 1.9 0 0 0 2.1 .7A486 486 0 0 0 610.7 405.7a1.9 1.9 0 0 0 .8-1.4C623.7 277.6 590.9 167.5 524.5 69.8zM222.5 337.6c-29 0-52.8-26.6-52.8-59.2S193.1 219.1 222.5 219.1c29.7 0 53.3 26.8 52.8 59.2C275.3 311 251.9 337.6 222.5 337.6zm195.4 0c-29 0-52.8-26.6-52.8-59.2S388.4 219.1 417.9 219.1c29.7 0 53.3 26.8 52.8 59.2C470.7 311 447.5 337.6 417.9 337.6z"/></svg>',
    globe:'<svg viewBox="0 0 512 512"><path d="M352 256c0 22.2-1.2 43.6-3.3 64H163.3c-2.2-20.4-3.3-41.8-3.3-64s1.2-43.6 3.3-64H348.7c2.2 20.4 3.3 41.8 3.3 64zm28.8-64H503.9c5.3 20.5 8.1 41.9 8.1 64s-2.8 43.5-8.1 64H380.8c2.1-20.6 3.2-42 3.2-64s-1.1-43.4-3.2-64zm112.6-32H376.7c-10-63.9-29.8-117.4-55.3-151.6 78.3 20.7 142 77.5 171.9 151.6zm-149.1 0H167.7c6.1-36.4 15.5-68.6 27-94.7 10.5-23.6 22.2-40.7 33.5-51.5C239.4 3.2 248.7 0 256 0s16.6 3.2 27.8 13.8c11.3 10.8 23 27.9 33.5 51.5 11.6 26 20.9 58.2 27 94.7zm-209 0H18.6C48.6 85.9 112.2 29.1 190.6 8.4 165.1 42.6 145.3 96.1 135.3 160zM8.1 192H131.2c-2.1 20.6-3.2 42-3.2 64s1.1 43.4 3.2 64H8.1C2.8 363.5 0 342.1 0 320s2.8-43.5 8.1-64zM194.7 446.6c-11.6-26-20.9-58.2-27-94.6H344.3c-6.1 36.4-15.5 68.6-27 94.6-10.5 23.6-22.2 40.7-33.5 51.5C272.6 508.8 263.3 512 256 512s-16.6-3.2-27.8-13.8c-11.3-10.8-23-27.9-33.5-51.5zM135.3 352c10 63.9 29.8 117.4 55.3 151.6C112.2 482.9 48.6 426.1 18.6 352H135.3zm358.1 0c-30 74.1-93.6 130.9-171.9 151.6 25.5-34.2 45.3-87.7 55.3-151.6H493.4z"/></svg>',
    instagram:'<svg viewBox="0 0 448 512"><path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z"/></svg>',
    youtube:'<svg viewBox="0 0 576 512"><path d="M549.7 124.1c-6.3-23.7-24.8-42.3-48.3-48.6C458.8 64 288 64 288 64S117.2 64 74.6 75.5c-23.5 6.3-42 24.9-48.3 48.6-11.4 42.9-11.4 132.3-11.4 132.3s0 89.4 11.4 132.3c6.3 23.7 24.8 41.5 48.3 47.8C117.2 448 288 448 288 448s170.8 0 213.4-11.5c23.5-6.3 42-24.2 48.3-47.8 11.4-42.9 11.4-132.3 11.4-132.3s0-89.4-11.4-132.3zm-317.5 213.5V175.2l142.7 81.2-142.7 81.2z"/></svg>',
    tiktok:'<svg viewBox="0 0 448 512"><path d="M448 209.9a210.1 210.1 0 0 1 -122.8-39.3V349.4A162.6 162.6 0 1 1 185 188.3V278.2a74.6 74.6 0 1 0 52.2 71.2V0l88 0a121.2 121.2 0 0 0 1.9 22.2h0A122.2 122.2 0 0 0 381 102.4a121.4 121.4 0 0 0 67 20.1z"/></svg>',
    twitter:'<svg viewBox="0 0 512 512"><path d="M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8L200.7 275.5 26.8 48H172.4L272.9 180.9 389.2 48zM364.4 421.8h39.1L151.1 88h-42L364.4 421.8z"/></svg>',
    link:'<svg viewBox="0 0 640 512"><path d="M579.8 267.7c56.5-56.5 56.5-148 0-204.5c-50-50-128.8-56.5-186.3-15.4l-1.6 1.1c-14.4 10.3-17.7 30.3-7.4 44.6s30.3 17.7 44.6 7.4l1.6-1.1c32.1-22.9 76-19.3 103.8 8.6c31.5 31.5 31.5 82.5 0 114L422.3 334.8c-31.5 31.5-82.5 31.5-114 0c-27.9-27.9-31.5-71.8-8.6-103.8l1.1-1.6c10.3-14.4 6.9-34.4-7.4-44.6s-34.4-6.9-44.6 7.4l-1.1 1.6C206.5 251.2 213 330 263 380c56.5 56.5 148 56.5 204.5 0L579.8 267.7zM60.2 244.3c-56.5 56.5-56.5 148 0 204.5c50 50 128.8 56.5 186.3 15.4l1.6-1.1c14.4-10.3 17.7-30.3 7.4-44.6s-30.3-17.7-44.6-7.4l-1.6 1.1c-32.1 22.9-76 19.3-103.8-8.6C74 372 74 321 105.5 289.5L217.7 177.2c31.5-31.5 82.5-31.5 114 0c27.9 27.9 31.5 71.8 8.6 103.9l-1.1 1.6c-10.3 14.4-6.9 34.4 7.4 44.6s34.4 6.9 44.6-7.4l1.1-1.6C433.5 260.8 427 182 377 132c-56.5-56.5-148-56.5-204.5 0L60.2 244.3z"/></svg>',
    lightbulb:'<svg viewBox="0 0 384 512"><path d="M272 384c9.6-31.9 29.5-59.1 49.2-86.2c5.2-7.1 10.4-14.2 15.4-21.4c19.8-28.5 31.4-63 31.4-100.3C368 75.2 292.8 0 200 0S32 75.2 32 176c0 37.3 11.6 71.9 31.4 100.3c5 7.2 10.2 14.3 15.4 21.4c19.8 27.1 39.7 54.4 49.2 86.2L272 384zM192 512c44.2 0 80-35.8 80-80V416H112v16c0 44.2 35.8 80 80 80zM112 176c0 8.8-7.2 16-16 16s-16-7.2-16-16c0-61.9 50.1-112 112-112c8.8 0 16 7.2 16 16s-7.2 16-16 16c-44.2 0-80 35.8-80 80z"/></svg>',
    volume:'<svg viewBox="0 0 640 512"><path d="M533.6 32.5C598.5 85.2 640 165.8 640 256s-41.5 170.7-106.4 223.5c-10.3 8.4-25.4 6.8-33.8-3.5s-6.8-25.4 3.5-33.8C557.5 398.2 592 331.2 592 256s-34.5-142.2-88.7-186.3c-10.3-8.4-11.8-23.5-3.5-33.8s23.5-11.8 33.8-3.5zM473.1 107c43.2 35.2 70.9 88.9 70.9 149s-27.7 113.8-70.9 149c-10.3 8.4-25.4 6.8-33.8-3.5s-6.8-25.4 3.5-33.8C475.3 341.3 496 301.1 496 256s-20.7-85.3-53.2-111.8c-10.3-8.4-11.8-23.5-3.5-33.8s23.5-11.8 33.8-3.5zm-60.5 74.5C434.1 199.1 448 225.9 448 256s-13.9 56.9-35.4 74.5c-10.3 8.4-25.4 6.8-33.8-3.5s-6.8-25.4 3.5-33.8C393.1 284.4 400 271 400 256s-6.9-28.4-17.7-37.3c-10.3-8.4-11.8-23.5-3.5-33.8s23.5-11.8 33.8-3.5zM301.1 34.8C312.6 40 320 51.4 320 64V448c0 12.6-7.4 24-18.9 29.2s-25 3.1-34.4-5.3L131.8 352H64c-35.3 0-64-28.7-64-64V224c0-35.3 28.7-64 64-64h67.8L266.7 40.1c9.4-8.4 22.9-10.4 34.4-5.3z"/></svg>',
    mute:'<svg viewBox="0 0 576 512"><path d="M301.1 34.8C312.6 40 320 51.4 320 64V448c0 12.6-7.4 24-18.9 29.2s-25 3.1-34.4-5.3L131.8 352H64c-35.3 0-64-28.7-64-64V224c0-35.3 28.7-64 64-64h67.8L266.7 40.1c9.4-8.4 22.9-10.4 34.4-5.3zM425 167l55 55 55-55c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9l-55 55 55 55c9.4 9.4 9.4 24.6 0 33.9s-24.6 9.4-33.9 0l-55-55-55 55c-9.4 9.4-24.6 9.4-33.9 0s-9.4-24.6 0-33.9l55-55-55-55c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0z"/></svg>',
    users:'<svg viewBox="0 0 640 512"><path d="M144 0a80 80 0 1 1 0 160A80 80 0 1 1 144 0zM512 0a80 80 0 1 1 0 160A80 80 0 1 1 512 0zM0 298.7C0 239.8 47.8 192 106.7 192h42.7c15.9 0 31 3.5 44.6 9.7c-1.3 7.2-1.9 14.7-1.9 22.3c0 38.2 16.8 72.5 43.3 96c-.2 0-.4 0-.7 0H21.3C9.6 320 0 310.4 0 298.7zM405.3 320c-.2 0-.4 0-.7 0c26.6-23.5 43.3-57.8 43.3-96c0-7.6-.7-15-1.9-22.3c13.6-6.3 28.7-9.7 44.6-9.7h42.7C592.2 192 640 239.8 640 298.7c0 11.8-9.6 21.3-21.3 21.3H405.3zM224 224a96 96 0 1 1 192 0 96 96 0 1 1 -192 0zM128 482.3C128 411.6 185.6 354 256.3 354h127.4C454.4 354 512 411.6 512 482.3c0 16.4-13.3 29.7-29.7 29.7H157.7c-16.4 0-29.7-13.3-29.7-29.7z"/></svg>',
    prev:'<svg viewBox="0 0 320 512"><path d="M267.5 440.6c9.5 7.9 22.8 9.7 34.1 4.4s18.4-16.6 18.4-29V96c0-12.4-7.2-23.7-18.4-29s-24.5-3.6-34.1 4.4l-192 160L64 241V96c0-17.7-14.3-32-32-32S0 78.3 0 96V416c0 17.7 14.3 32 32 32s32-14.3 32-32V271l11.5 9.6 192 160z"/></svg>',
    next:'<svg viewBox="0 0 320 512"><path d="M52.5 440.6c-9.5 7.9-22.8 9.7-34.1 4.4S0 428.4 0 416V96C0 83.6 7.2 72.3 18.4 67s24.5-3.6 34.1 4.4l192 160L256 241V96c0-17.7 14.3-32 32-32s32 14.3 32 32V416c0 17.7-14.3 32-32 32s-32-14.3-32-32V271l-11.5 9.6-192 160z"/></svg>'
  };
  function ico(key) {
    var k = String(key || '').toLowerCase();
    if (ICONS[k]) return ICONS[k];
    if (k.indexOf('discord') > -1) return ICONS.discord;
    if (k.indexOf('insta') > -1) return ICONS.instagram;
    if (k.indexOf('youtube') > -1 || k.indexOf('yt') > -1) return ICONS.youtube;
    if (k.indexOf('tiktok') > -1) return ICONS.tiktok;
    if (k.indexOf('twitter') > -1 || k === 'x' || k.indexOf('fa-x') > -1) return ICONS.twitter;
    if (k.indexOf('globe') > -1 || k.indexOf('web') > -1 || k.indexOf('site') > -1) return ICONS.globe;
    if (k.indexOf('bulb') > -1) return ICONS.lightbulb;
    return ICONS.link;
  }

  /* ── Üst / içerik ── */
  $('sname').textContent = C.serverName || 'NOVA RP';
  if (C.logoImage) {
    $('logo').innerHTML = '<img src="' + C.logoImage + '" alt="">';
  } else {
    $('logo').textContent = (C.logoText || 'N');
  }
  $('title').textContent = C.title || '';
  $('lines').innerHTML = (C.lines || []).map(function (l) {
    return '<p>' + l + '</p>';
  }).join('');
  $('socials').innerHTML = (C.socials || []).map(function (s, i) {
    return '<div class="soc" data-i="' + i + '" title="' + (T.copyHint || 'Click to copy') + '">' +
           ico(s.icon) + '<span>' + (s.label || '') + '</span></div>';
  }).join('');
  if ($('tipIco')) $('tipIco').innerHTML = ico('lightbulb');
  if (!C.showProgress) $('foot').classList.add('hide');

  /* ── Tıklayınca panoya kopyala (+ bildirim) ── */
  function copyText(txt) {
    try {
      var ta = document.createElement('textarea');
      ta.value = txt;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.focus(); ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      return true;
    } catch (e) { return false; }
  }
  var toast = $('toast'), toastT;
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastT);
    toastT = setTimeout(function () { toast.classList.remove('show'); }, 1800);
  }
  Array.prototype.forEach.call(document.querySelectorAll('.soc'), function (el) {
    el.addEventListener('click', function () {
      var s = (C.socials || [])[+el.getAttribute('data-i')] || {};
      var txt = s.copy || s.url || s.label || '';
      if (txt && copyText(txt)) showToast((T.copied || 'Copied: ') + txt);
      else if (txt) showToast(txt);
    });
  });

  /* ── Video arkaplan veya Slideshow ── */
  var bg = $('bg');
  var vid = $('bgvid');
  var videoOn = C.video && C.video.enabled && C.video.file;

  if (videoOn) {
    bg.style.display = 'none';
    vid.classList.add('on');

    var fellBack = false;
    function fallback() {
      if (fellBack) return; fellBack = true;
      vid.classList.remove('on');
      try { vid.pause(); } catch (e) {}
      bg.style.display = '';
      videoOn = false;
      startSlideshow();
    }

    vid.addEventListener('error', fallback);
    vid.addEventListener('stalled', function () { /* bekle, timeout halleder */ });
    vid.addEventListener('loadeddata', function () {
      vid.play().catch(function () {});
    });
    vid.addEventListener('canplay', function () {
      vid.play().catch(function () {});
    });

    vid.src = C.video.file;
    vid.load();
    vid.play().catch(function () {});

    // 4 sn içinde gerçekten oynamıyorsa (codec/erişim) slideshow'a düş
    setTimeout(function () {
      if (!fellBack && (vid.readyState < 2 || vid.videoWidth === 0 || vid.paused)) {
        fallback();
      }
    }, 4000);
  } else {
    startSlideshow();
  }

  function startSlideshow() {
  var imgs = (C.images || []).slice();
  var slides = [];
  var idx = 0;

  function buildSlides(valid) {
    if (!valid.length) { bg.classList.add('empty'); return; }
    valid.forEach(function (src) {
      var d = document.createElement('div');
      d.className = 'slide';
      d.style.backgroundImage = 'url("' + src + '")';
      bg.appendChild(d);
      slides.push(d);
    });
    slides[0].classList.add('on');
    if (slides.length > 1) {
      setInterval(function () {
        slides[idx].classList.remove('on');
        idx = (idx + 1) % slides.length;
        slides[idx].classList.add('on');
      }, C.slideInterval || 7000);
    }
  }

  // Sadece yüklenebilen görselleri kullan (kırık dosyaları atla)
  var checked = 0, ok = [];
  if (!imgs.length) { bg.classList.add('empty'); }
  imgs.forEach(function (src) {
    var im = new Image();
    im.onload = function () { ok.push(src); done(); };
    im.onerror = function () { done(); };
    im.src = src;
  });
  function done() {
    checked++;
    if (checked === imgs.length) {
      // config sırasını koru
      var ordered = imgs.filter(function (s) { return ok.indexOf(s) !== -1; });
      buildSlides(ordered);
    }
  }
  } /* startSlideshow sonu */

  /* ── Müzik: playlist + parça adı + ileri/geri + volume + hafıza ── */
  var bgm = $('bgm'), muteBtn = $('muteBtn'), volR = $('volRange'), abox = $('audiobox');
  var prevBtn = $('prevBtn'), nextBtn = $('nextBtn'), trackName = $('trackName');
  var mus = C.music || {};
  var playlist = (mus.files && mus.files.length) ? mus.files.slice() : (mus.file ? [mus.file] : []);

  function lsGet(k, d){ try { var v = localStorage.getItem(k); return v === null ? d : v; } catch(e){ return d; } }
  function lsSet(k, v){ try { localStorage.setItem(k, v); } catch(e){} }

  function prettify(path){
    var name = String(path || '').split('/').pop().replace(/\.[^.]+$/, '');
    return name.replace(/[_-]+/g, ' ').trim();
  }
  function trackTitle(i){
    var titles = mus.titles || [];
    return titles[i] || prettify(playlist[i]);
  }

  if (mus.enabled && playlist.length) {
    var defVol = (typeof mus.volume === 'number') ? mus.volume : 0.35;
    var vol    = parseFloat(lsGet('nova_ls_vol', defVol));
    var muted  = lsGet('nova_ls_muted', '0') === '1';
    if (isNaN(vol)) vol = defVol;

    var trk = 0;
    function loadTrack(i){
      trk = ((i % playlist.length) + playlist.length) % playlist.length;
      bgm.src = playlist[trk];
      bgm.load();
      if (trackName) trackName.textContent = trackTitle(trk);
    }
    loadTrack(0);
    bgm.loop = (playlist.length === 1);
    bgm.volume = vol;
    bgm.muted = muted;
    volR.value = Math.round(vol * 100);

    function refreshIcon(){ muteBtn.innerHTML = ico((bgm.muted || bgm.volume === 0) ? 'mute' : 'volume'); }
    refreshIcon();

    var tryPlay = function () { bgm.play().catch(function(){}); };
    tryPlay();
    document.addEventListener('click', tryPlay, { once: true }); // CEF gesture fallback

    // İleri / geri kontrolleri (tek parça varsa gizli)
    if (prevBtn) prevBtn.innerHTML = ico('prev');
    if (nextBtn) nextBtn.innerHTML = ico('next');
    if (playlist.length <= 1) {
      if (prevBtn) prevBtn.classList.add('hide');
      if (nextBtn) nextBtn.classList.add('hide');
    } else {
      if (prevBtn) prevBtn.addEventListener('click', function(){ loadTrack(trk - 1); tryPlay(); });
      if (nextBtn) nextBtn.addEventListener('click', function(){ loadTrack(trk + 1); tryPlay(); });
    }

    bgm.addEventListener('ended', function () {
      if (playlist.length > 1) { loadTrack(trk + 1); tryPlay(); }
    });
    bgm.addEventListener('error', function () {
      if (playlist.length > 1) { loadTrack(trk + 1); tryPlay(); }
    });

    muteBtn.addEventListener('click', function () {
      bgm.muted = !bgm.muted;
      lsSet('nova_ls_muted', bgm.muted ? '1' : '0');
      refreshIcon();
    });
    volR.addEventListener('input', function () {
      var v = (+volR.value) / 100;
      bgm.volume = v;
      if (v > 0 && bgm.muted) { bgm.muted = false; lsSet('nova_ls_muted','0'); }
      lsSet('nova_ls_vol', v);
      refreshIcon();
    });
  } else {
    abox.style.display = 'none';
  }

  /* ── İpucu rotasyonu ── */
  var tipBox = $('tip'), tipText = $('tipText');
  var tips = C.tips || [];
  if (tips.length) {
    var ti = 0;
    tipText.textContent = tips[0];
    if (tips.length > 1) {
      setInterval(function () {
        tipBox.classList.add('fade');
        setTimeout(function () {
          ti = (ti + 1) % tips.length;
          tipText.textContent = tips[ti];
          tipBox.classList.remove('fade');
        }, 350);
      }, C.tipInterval || 5000);
    }
  } else { tipBox.classList.add('hide'); }

  /* ── Duyuru / changelog ── */
  var an = C.announce || {};
  if (an.items && an.items.length) {
    $('anTitle').textContent = an.title || 'Duyurular';
    $('anList').innerHTML = an.items.map(function (it) {
      return '<div class="an-item">' +
             (it.date ? '<span class="an-date">' + it.date + '</span>' : '') +
             '<span>' + (it.text || '') + '</span></div>';
    }).join('');
  } else { $('announce').classList.add('hide'); }

  /* ── İlerleme (FiveM olayları) ── */
  var bar = $('barFill'), pct = $('pct'), status = $('status');
  if (T.connecting) status.textContent = T.connecting;
  function setProgress(f) {
    f = Math.max(0, Math.min(1, f));
    bar.style.width = (f * 100).toFixed(0) + '%';
    pct.textContent = (f * 100).toFixed(0) + '%';
  }
  function setStatus(t) { if (t) status.textContent = t; }

  window.addEventListener('message', function (e) {
    var d = e.data || {};
    switch (d.eventName) {
      case 'loadProgress':
        if (typeof d.loadFraction === 'number') setProgress(d.loadFraction);
        break;
      case 'startInitFunctionOrder':
      case 'startDataFileEntries':
        setStatus(T.loadingResources || 'Loading resources...');
        break;
      case 'performMapLoadFunction':
        setStatus(T.preparingMap || 'Preparing map...');
        break;
      case 'onLogLine':
        break;
      case 'initFunctionInvoking':
        setStatus(T.starting || 'Starting...');
        break;
    }
  });

  /* ── Canlı oyuncu sayısı (cfx API veya Handover) ── */
  var liveEl = $('live');
  if (C.cfxId) {
    if (window.nuiHandoverData && typeof window.nuiHandoverData.playerCount !== 'undefined') {
      var cur = window.nuiHandoverData.playerCount;
      var max = window.nuiHandoverData.maxClients || 48;
      liveEl.innerHTML = '<span class="dot"></span>' + ico('users') +
        '<span><b>' + cur + '</b> / ' + max + ' ' + (T.online || 'online') + '</span>';
      liveEl.classList.remove('hide');
    } else {
      var apiUrl = 'https://servers-frontend.fivem.net/api/servers/single/' + C.cfxId;
      function fetchLive() {
        fetch(apiUrl, { cache: 'no-store' }).then(function (r) { return r.json(); })
          .then(function (j) {
            var d = j && j.Data;
            if (!d) return;
            var cur = (typeof d.clients === 'number') ? d.clients : (d.players ? d.players.length : 0);
            var max = d.svMaxclients || d.sv_maxclients || 0;
            liveEl.innerHTML = '<span class="dot"></span>' + ico('users') +
              '<span><b>' + cur + '</b> / ' + max + ' ' + (T.online || 'online') + '</span>';
            liveEl.classList.remove('hide');
          }).catch(function () {});
      }
      fetchLive();
      setInterval(fetchLive, 20000);
    }
  } else {
    liveEl.classList.add('hide');
  }

  /* ── Tarayıcı önizleme (FiveM dışında) ── */
  if (typeof window.GetParentResourceName !== 'function') {
    var p = 0;
    var iv = setInterval(function () {
      p += Math.random() * 0.08;
      setProgress(p);
      if (p >= 1) { clearInterval(iv); setStatus(T.entering || 'Entering the world...'); }
    }, 350);
  }
})();
