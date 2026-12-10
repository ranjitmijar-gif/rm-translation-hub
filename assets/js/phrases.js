/* RM Translation Hub — floating click-to-translate phrases.
   Everyday spoken phrases. Edit the text here if the translators suggest changes.
   Order of languages a phrase cycles through on each click: */
var RM_LANGS = [
  ['en', 'English'], ['hi', 'Hindi'], ['mr', 'Marathi'], ['gu', 'Gujarati'],
  ['bn', 'Bengali'], ['as', 'Assamese'], ['or', 'Odia'], ['pa', 'Punjabi'],
  ['ta', 'Tamil'], ['te', 'Telugu'], ['kn', 'Kannada'], ['ml', 'Malayalam']
];

var RM_PHRASES = [
  { en: 'It tastes good.', hi: 'स्वाद अच्छा है।', mr: 'चव छान आहे.', gu: 'સ્વાદ સારો છે.', bn: 'খেতে ভালো।', as: 'খাবলৈ ভাল।', or: 'ଖାଇବାକୁ ଭଲ ଲାଗୁଛି।', pa: 'ਸੁਆਦ ਵਧੀਆ ਹੈ।', ta: 'சுவை நல்லா இருக்கு.', te: 'రుచి బాగుంది.', kn: 'ರುಚಿ ಚೆನ್ನಾಗಿದೆ.', ml: 'നല്ല രുചിയുണ്ട്.' },
  { en: 'I like it.', hi: 'मुझे पसंद है।', mr: 'मला हे आवडतं.', gu: 'મને ગમે છે.', bn: 'আমার ভালো লাগে।', as: 'মোৰ ভাল লাগে।', or: 'ମୋତେ ଭଲ ଲାଗେ।', pa: 'ਮੈਨੂੰ ਪਸੰਦ ਹੈ।', ta: 'எனக்கு பிடிச்சிருக்கு.', te: 'నాకు నచ్చింది.', kn: 'ನನಗೆ ಇದು ಇಷ್ಟ.', ml: 'എനിക്ക് ഇഷ്ടമായി.' },
  { en: 'Very nice!', hi: 'बहुत बढ़िया!', mr: 'खूप छान!', gu: 'ખૂબ સરસ!', bn: 'খুব সুন্দর!', as: 'বৰ ধুনীয়া!', or: 'ବହୁତ ସୁନ୍ଦର!', pa: 'ਬਹੁਤ ਵਧੀਆ!', ta: 'ரொம்ப நல்லா இருக்கு!', te: 'చాలా బాగుంది!', kn: 'ತುಂಬಾ ಚೆನ್ನಾಗಿದೆ!', ml: 'വളരെ നന്നായിട്ടുണ്ട്!' },
  { en: 'Thank you.', hi: 'धन्यवाद!', mr: 'धन्यवाद!', gu: 'આભાર!', bn: 'ধন্যবাদ!', as: 'ধন্যবাদ!', or: 'ଧନ୍ୟବାଦ!', pa: 'ਧੰਨਵਾਦ!', ta: 'நன்றி!', te: 'ధన్యవాదాలు!', kn: 'ಧನ್ಯವಾದಗಳು!', ml: 'നന്ദി!' },
  { en: 'I will buy this.', hi: 'मुझे यह लेना है।', mr: 'मी हे घेणार.', gu: 'હું આ લઈશ.', bn: 'আমি এটা কিনব।', as: 'মই এইটো কিনিম।', or: 'ମୁଁ ଏହା କିଣିବି।', pa: 'ਮੈਨੂੰ ਇਹ ਲੈਣਾ ਹੈ।', ta: 'நான் இதை வாங்குவேன்.', te: 'నేను ఇది కొంటాను.', kn: 'ನಾನು ಇದನ್ನು ತಗೊಳ್ತೀನಿ.', ml: 'ഞാൻ ഇത് വാങ്ങും.' },
  { en: 'It is too expensive.', hi: 'यह बहुत महँगा है।', mr: 'हे खूप महाग आहे.', gu: 'આ બહુ મોંઘું છે.', bn: 'এটা খুব দামি।', as: 'এইটো বহুত দামী।', or: 'ଏହା ବହୁତ ମହଙ୍ଗା।', pa: 'ਇਹ ਬਹੁਤ ਮਹਿੰਗਾ ਹੈ।', ta: 'இது ரொம்ப விலை அதிகம்.', te: 'ఇది చాలా ఖరీదు.', kn: 'ಇದು ತುಂಬಾ ದುಬಾರಿ.', ml: 'ഇതിന് വളരെ വിലയാണ്.' },
  { en: 'My family likes it.', hi: 'मेरे घरवालों को पसंद है।', mr: 'माझ्या घरच्यांना आवडतं.', gu: 'મારા ઘરના લોકોને ગમે છે.', bn: 'আমার বাড়ির সবার ভালো লাগে।', as: 'মোৰ ঘৰৰ সকলোৰে ভাল লাগে।', or: 'ମୋ ଘର ଲୋକଙ୍କୁ ଭଲ ଲାଗେ।', pa: 'ਮੇਰੇ ਘਰਦਿਆਂ ਨੂੰ ਪਸੰਦ ਹੈ।', ta: 'என் வீட்டுல எல்லாருக்கும் பிடிக்கும்.', te: 'మా ఇంట్లో అందరికీ నచ్చింది.', kn: 'ನಮ್ಮ ಮನೆಯವರಿಗೆ ಇಷ್ಟ.', ml: 'എന്റെ വീട്ടുകാർക്ക് ഇഷ്ടമാണ്.' },
  { en: 'I use it every day.', hi: 'हम इसे रोज़ इस्तेमाल करते हैं।', mr: 'आम्ही हे रोज वापरतो.', gu: 'હું આ રોજ વાપરું છું.', bn: 'আমি এটা রোজ ব্যবহার করি।', as: 'মই এইটো সদায় ব্যৱহাৰ কৰোঁ।', or: 'ମୁଁ ଏହାକୁ ରୋଜ ବ୍ୟବହାର କରେ।', pa: 'ਅਸੀਂ ਇਹ ਰੋਜ਼ ਵਰਤਦੇ ਹਾਂ।', ta: 'நான் இதை தினமும் பயன்படுத்துறேன்.', te: 'నేను దీన్ని రోజూ వాడతాను.', kn: 'ನಾನು ಇದನ್ನ ದಿನಾ ಬಳಸ್ತೀನಿ.', ml: 'ഞാൻ ഇത് ദിവസവും ഉപയോഗിക്കും.' },
  { en: 'It smells nice.', hi: 'इसकी खुशबू अच्छी है।', mr: 'याचा वास छान आहे.', gu: 'આની સુગંધ સરસ છે.', bn: 'গন্ধটা খুব সুন্দর।', as: 'গোন্ধটো বৰ ভাল।', or: 'ଏହାର ବାସ୍ନା ଭଲ।', pa: 'ਇਸਦੀ ਖੁਸ਼ਬੂ ਵਧੀਆ ਹੈ।', ta: 'வாசனை நல்லா இருக்கு.', te: 'వాసన బాగుంది.', kn: 'ವಾಸನೆ ಚೆನ್ನಾಗಿದೆ.', ml: 'നല്ല മണമുണ്ട്.' }
];

(function () {
  var codes = RM_LANGS.map(function (l) { return l[0]; });
  var names = {};
  RM_LANGS.forEach(function (l) { names[l[0]] = l[1]; });
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Slow "magic wand" sparkle from the clicked phrase
  function sparkle(el) {
    if (reduce || !el.animate) return;
    var r = el.getBoundingClientRect();
    var cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    var layer = document.createElement('div');
    layer.className = 'spark-layer';
    document.body.appendChild(layer);
    var waves = [0, 220, 460];
    var total = 0;
    waves.forEach(function (delay, wi) {
      var count = wi === 0 ? 14 : 8;
      for (var i = 0; i < count; i++) {
        var star = Math.random() < 0.28;
        var sp = document.createElement('i');
        if (star) {
          sp.className = 'spark star' + (Math.random() < 0.35 ? ' w' : '');
          sp.textContent = '\u2726';
          sp.style.fontSize = (10 + Math.random() * 10) + 'px';
        } else {
          var size = 3 + Math.random() * 4;
          sp.className = 'spark' + (Math.random() < 0.35 ? ' w' : '');
          sp.style.width = sp.style.height = size + 'px';
        }
        var sx = cx + (Math.random() - 0.5) * r.width * 0.6;
        var sy = cy + (Math.random() - 0.5) * r.height * 0.5;
        sp.style.left = sx + 'px';
        sp.style.top = sy + 'px';
        sp.style.opacity = 0;
        layer.appendChild(sp);
        var ang = Math.random() * Math.PI * 2;
        var dist = 30 + Math.random() * (60 + wi * 15);
        var dx = Math.cos(ang) * dist, dy = Math.sin(ang) * dist * 0.6 - 20;
        var fall = 30 + Math.random() * 40;
        var dur = 1700 + Math.random() * 900;
        var rot = (Math.random() - 0.5) * 180;
        var T = function (x, y, sc, rt) { return 'translate(calc(-50% + ' + x + 'px), calc(-50% + ' + y + 'px)) scale(' + sc + ') rotate(' + rt + 'deg)'; };
        sp.animate([
          { transform: T(0, 0, 0.2, 0), opacity: 0 },
          { transform: T(dx * 0.35, dy * 0.35, 1, rot * 0.3), opacity: 1, offset: 0.12 },
          { transform: T(dx * 0.6, dy * 0.6 + fall * 0.15, 0.8, rot * 0.5), opacity: 0.35, offset: 0.3 },
          { transform: T(dx * 0.75, dy * 0.75 + fall * 0.35, 1.05, rot * 0.7), opacity: 1, offset: 0.45 },
          { transform: T(dx * 0.88, dy * 0.88 + fall * 0.6, 0.75, rot * 0.85), opacity: 0.4, offset: 0.65 },
          { transform: T(dx * 0.95, dy * 0.95 + fall * 0.8, 0.9, rot * 0.95), opacity: 0.85, offset: 0.8 },
          { transform: T(dx, dy + fall, 0.2, rot), opacity: 0 }
        ], { duration: dur, delay: delay + Math.random() * 120, easing: 'cubic-bezier(.22,.61,.36,1)', fill: 'forwards' });
        total = Math.max(total, dur + delay + 120);
      }
    });
    setTimeout(function () { layer.remove(); }, total + 100);
  }

  document.querySelectorAll('[data-phrases]').forEach(function (field) {
    var ids = field.getAttribute('data-phrases').split(',').map(Number);
    var starts = (field.getAttribute('data-start') || '').split(',');
    ids.forEach(function (id, n) {
      var phrase = RM_PHRASES[id];
      if (!phrase) return;
      var lang = starts[n] && phrase[starts[n]] ? starts[n] : 'en';

      var slot = document.createElement('div');
      slot.className = 'ph-slot ph-' + n;
      slot.style.setProperty('--dur', (7 + (n % 4) * 1.6) + 's');
      slot.style.setProperty('--delay', (-n * 1.3) + 's');
      slot.style.setProperty('--dx', ((n % 2 ? 1 : -1) * (6 + (n % 3) * 3)) + 'px');
      slot.style.setProperty('--dy', (10 + (n % 3) * 4) + 'px');

      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'phrase';
      var text = document.createElement('span');
      text.className = 'ph-text';
      text.setAttribute('aria-live', 'polite');
      var tag = document.createElement('span');
      tag.className = 'ph-lang';

      function show(l) {
        text.textContent = phrase[l];
        text.lang = l;
        tag.textContent = names[l];
        btn.setAttribute('aria-label', phrase[l] + ' (' + names[l] + '). Click to translate into the next language.');
      }
      show(lang);

      var busy = false;
      btn.addEventListener('click', function () {
        if (busy) return;
        var next = codes[(codes.indexOf(lang) + 1) % codes.length];
        lang = next;
        btn.classList.remove('pulse');
        void btn.offsetWidth;
        btn.classList.add('pulse');
        sparkle(btn);
        if (reduce) { show(next); return; }
        busy = true;
        text.classList.add('out');
        tag.classList.add('out');
        setTimeout(function () {
          show(next);
          text.classList.remove('out');
          tag.classList.remove('out');
          text.classList.add('in');
          tag.classList.add('in');
          requestAnimationFrame(function () {
            requestAnimationFrame(function () {
              text.classList.remove('in');
              tag.classList.remove('in');
              busy = false;
            });
          });
        }, 380);
      });

      btn.appendChild(text);
      btn.appendChild(tag);
      slot.appendChild(btn);
      field.appendChild(slot);
    });
  });
})();
