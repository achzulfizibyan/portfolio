(() => {
  const K = window.KONTEN || {};
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const isi = (url) => (url && url !== '#' ? url : '');
  const tautan = (url, teks, label) =>
    isi(url) ? `<a class="link" href="${esc(url)}" target="_blank" rel="noopener" aria-label="${esc(label)}">${esc(teks)}</a>` : '';

  const english = new URLSearchParams(location.search).get('lang') === 'en';
  const tr = text => english ? window.EN?.[text] ?? text : text;
  const ui = (id, en) => english ? en : id;
  const lang = $('language');
  if (english) {
    document.documentElement.lang = 'en';
    document.title = 'Ach Zulfi Zibyan, Web Developer & Graphic Designer';
    lang.lang = 'id';
    lang.textContent = 'ID';
    lang.setAttribute('aria-label', 'ID · Bahasa Indonesia');
    $('menu').setAttribute('aria-label', 'Main navigation');
    $('theme').setAttribute('aria-label', 'Dark mode');
    $('filters').setAttribute('aria-label', 'Design categories');
    $('foto').alt = 'Portrait of Ach Zulfi Zibyan';
    const labels = {
      '.skip':'Skip to content', '[href="#tentang"]':'About', '[href="#layanan"]':'Services',
      '.menu [href="#proyek"]':'Projects', '.menu [href="#desain"]':'Design',
      '[href="#keahlian"]':'Skills', '.menu [href="#kontak"]':'Contact',
      '.hero .btn':'Contact me', '#lihatKarya':'View my work',
      '#tentang h2':'About me', '#layanan h2':'Services', '#proyek h2':'Web projects',
      '#desain h2':'Graphic design', '#keahlian h2':'Skills & technology',
      '#keahlian .lead':'I handle both design and development, so the finished website matches the design you approve.',
      '#pengalaman h2':'Experience', '#testimoni h2':'Client feedback', '#faq h2':'Frequently asked questions',
      '#kontak h2':'Have a project in mind?', '#kontak h2 + p':'Tell me what you need, who it’s for and when you need it.',
      '[for="nama"]':'Name', '[for="pesan"]':'Message', '.foot > a':'Back to top ↑'
    };
    for (const [selector, label] of Object.entries(labels)) document.querySelector(selector).textContent = label;
    for (const entry of [K.profil, ...['layanan','pengalaman','faq','desain','keahlian','proyek'].flatMap(key => K[key] || [])]) {
      if (!entry) continue;
      for (const key of ['status','kalimat','tentang','judul','jenis','kategori','alt','deskripsi','periode','keterangan','detail']) {
        if (entry[key]) entry[key] = tr(entry[key]);
      }
    }
  }
  const switchUrl = () => { lang.href = location.pathname + (english ? '' : '?lang=en') + location.hash; };
  switchUrl();
  window.addEventListener('hashchange', switchUrl);

  const root = document.documentElement;
  function theme(dark) {
    root.dataset.theme = dark ? 'dark' : 'light';
    $('theme').setAttribute('aria-pressed', dark);
    document.querySelector('meta[name="theme-color"]').content = dark ? '#0c1429' : '#ffffff';
  }
  theme(root.dataset.theme === 'dark');
  $('theme').onclick = () => {
    theme(root.dataset.theme !== 'dark');
    try { localStorage.theme = root.dataset.theme; } catch {}
  };

  const showText = (section, id, text) => {
    $(section).hidden = !text;
    $(id).textContent = text || '';
  };
  showText('tentang','bio',K.profil?.tentang);
  showText('availability','availability',K.profil?.status);
  const render = (section, id, template) => {
    const items = K[section] || [];
    $(section).hidden = !items.length;
    $(id).innerHTML = items.map(template).join('');
  };
  render('layanan','services', s => `<article data-icon="${esc(s.ikon)}"><h3>${esc(s.judul)}</h3><p>${esc(s.deskripsi)}</p></article>`);
  render('pengalaman','timeline', s => `<article><strong>${esc(s.periode)}</strong><h3>${esc(s.judul)}</h3><p>${esc(s.deskripsi)}</p></article>`);
  render('faq','questions', s => `<details><summary>${esc(s.judul)}</summary><p>${esc(s.deskripsi)}</p></details>`);
  const logos = {'Next.js':'nextjs','Node.js':'nodejs','Tailwind CSS':'tailwindcss','Adobe Photoshop':'photoshop'};
  function tools(list) {
    return list.split(',').map(name => {
      const label = name.trim();
      const file = logos[label] || label.toLowerCase();
      const logo = /^(laravel|react|nextjs|typescript|nodejs|tailwindcss|firebase|git|photoshop|figma)$/.test(file)
        ? `<img loading="lazy" alt="" src="assets/tech/${file}.svg" width="22" height="22">` : '';
      return `<span>${logo}${esc(label)}</span>`;
    }).join('');
  }

  /* Profil dan keahlian: HTML berisi versi bawaan, data dari dashboard menggantikannya */
  if (K.profil?.kalimat) $('kalimat').textContent = K.profil.kalimat;
  if (K.profil?.foto && $('foto').getAttribute('src') !== K.profil.foto) $('foto').src = K.profil.foto;
  if (K.keahlian) {
    $('keahlian').hidden = !K.keahlian.length;
    $('skills').innerHTML = K.keahlian.map((k) => `<div>
      <dt>${esc(k.judul)}${k.keterangan ? ` <span>${esc(k.keterangan)}</span>` : ''}</dt>
      <dd><p>${esc(k.deskripsi)}</p>${k.alat ? `<p class="tools">${tools(k.alat)}</p>` : ''}</dd></div>`).join('');
  }

  const desain = (K.desain || []).filter((d) => d.gambar);
  $('desain').hidden = !desain.length;
  const previews = window.PREVIEWS || {};
  $('galeri').innerHTML = desain.map((d) => {
    const preview = previews[d.gambar];
    const {width, height} = preview || d;
    const size = width && height ? `data-pswp-width="${Number(width)}" data-pswp-height="${Number(height)}"` : '';
    return `<figure>
      <a href="${esc(d.gambar)}" ${size} target="_blank" rel="noopener" aria-label="${ui('Perbesar','Enlarge')} ${esc(d.judul)}">
        <img data-src="${esc(preview?.src || d.gambar)}" decoding="async" alt="${esc(d.alt || d.judul)}">
      </a>
      <figcaption><h3>${esc(d.judul)}</h3>${esc(d.jenis)}</figcaption>
    </figure>`;
  }).join('');

  const categories = [...new Set(desain.map(d => d.kategori).filter(Boolean))];
  $('filters').hidden = !categories.length;
  for (const category of ['', ...categories]) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = category || ui('Semua','All');
    button.setAttribute('aria-pressed', !category);
    button.onclick = () => {
      for (const item of $('filters').children) item.setAttribute('aria-pressed', item === button);
      desain.forEach((d, i) => { $('galeri').children[i].hidden = !!category && d.kategori !== category; });
    };
    $('filters').append(button);
  }

  const loadPreview = img => {
    img.src = img.dataset.src;
    img.removeAttribute('data-src');
  };
  const nearby = 'IntersectionObserver' in window && new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      loadPreview(entry.target);
      nearby.unobserve(entry.target);
    }
  }, {rootMargin: '450px 0px'});
  $('galeri').querySelectorAll('img').forEach(img => nearby ? nearby.observe(img) : loadPreview(img));

  /* Proyek */
  $('proyek').hidden = !(K.proyek || []).length;
  const lihatKarya = $('lihatKarya');
  lihatKarya.hidden = $('proyek').hidden && $('desain').hidden;
  if (!$('proyek').hidden) {
    lihatKarya.href = '#proyek';
  }
  $('works').innerHTML = (K.proyek || []).map((p) => {
    const aksi = [[p.demo,ui('Buka website','Visit website')],[p.video,ui('Tonton video','Watch video')],[p.github,ui('Lihat kode','View code')]].map(([url,label]) => tautan(url,label,label+' '+p.judul)).join('');
    return `<article class="work">
      ${p.gambar ? `<div class="devices"><img class="laptop" src="${esc(previews[p.gambar]?.src || p.gambar)}" alt="${esc(p.judul)}" width="1376" height="768" loading="lazy" decoding="async">
        ${p.gambar === "assets/images/website-nurul-furqon.jpg" ? '<img class="phone" src="assets/previews/nurul-mobile.jpg" width="250" height="500" loading="lazy" alt="">' : ""}</div>` : ''}
      <div class="work-text">
        <div><h3>${esc(p.judul)}</h3><p class="kind">${esc(p.jenis)}</p></div>
        <div><p class="desc">${esc(p.deskripsi)}</p>
        ${p.detail ? `<details><summary>${ui("Detail proyek","Project details")}</summary><p>${esc(p.detail)}</p></details>` : ""}
        <p class="tools">${esc((p.teknologi || []).join(', '))}</p>
        ${aksi ? `<div class="actions">${aksi}</div>` : ''}</div>
      </div></article>`;
  }).join('');

  /* Tampilkan katalog hanya setelah ada produk di dashboard. */
  const tampilkanProduk = (daftar) => {
    $('toko').hidden = !daftar.length;
    document.querySelector('.menu a[href="#toko"]').hidden = !daftar.length;
    $('shop').innerHTML = daftar.map((p) => `<li>
      <div><h3>${esc(p.title)}</h3><p>${esc(p.categoryLabel || p.category)}</p></div>
      <p class="feat">${esc((p.features || []).join(', '))}</p>
      <p class="price">${esc(p.price)}</p>
      <div class="buy">${isi(p.buyUrl)
        ? tautan(p.buyUrl, 'Beli', `Beli ${p.title}`)
        : `<a class="link" href="#kontak" data-pesan="${esc(p.title)}" aria-label="Pesan ${esc(p.title)}">Pesan</a>`}
        ${tautan(p.previewUrl, 'Pratinjau', `Pratinjau ${p.title}`)}</div></li>`).join('');
  };
  tampilkanProduk(window.PRODUCTS_DATA || []);

  $('shop').addEventListener('click', (e) => {
    const a = e.target.closest('[data-pesan]');
    if (a) $('pesan').value = `Halo, saya tertarik dengan ${a.dataset.pesan}.`;
  });

  /* Testimoni */
  if ((K.testimoni || []).length) {
    $('testimoni').hidden = false;
    $('quotes').innerHTML = K.testimoni.map((t) =>
      `<figure><blockquote>“${esc(t.kutipan)}”</blockquote><figcaption>${esc(t.nama)}${t.peran ? `<br>${esc(t.peran)}` : ''}</figcaption></figure>`).join('');
  }

  /* Kontak */
  const wa = String(K.kontak?.whatsapp || '').replace(/\D/g, '');
  const email = K.kontak?.email || '';
  $('contactLinks').innerHTML = [
    wa && [`https://wa.me/${wa}`, 'WhatsApp'],
    email && [`mailto:${email}`, email],
  ].filter(Boolean).map(([u, n]) => `<li><a href="${esc(u)}"${u.startsWith('mailto:') ? '' : ' target="_blank" rel="noopener"'}>${esc(n)}</a></li>`).join('');

  $('social').innerHTML = Object.entries(K.sosial || {}).filter(([,url]) => isi(url))
    .map(([name,url]) => tautan(url,name,name)).join('');
  $('send').textContent = wa ? 'Lanjut ke WhatsApp' : ui('Lanjut ke email','Continue to email');
  $('form').addEventListener('submit', (e) => {
    e.preventDefault();
    const kosong = ['nama', 'pesan'].map($).filter((el) => {
      const salah = !el.value.trim();
      el.setAttribute('aria-invalid', salah);
      return salah;
    });
    if (kosong.length) {
      $('status').textContent = english ? 'Please complete the required fields.' : `Isi ${kosong.map((el) => el.name).join(' dan ')} terlebih dahulu.`;
      kosong[0].focus();
      return;
    }
    const nama = $('nama').value.trim();
    const pesan = $('pesan').value.trim();
    if (wa) {
      window.open(`https://wa.me/${wa}?text=${encodeURIComponent(`${pesan}\n\n${nama}`)}`, '_blank', 'noopener');
      $('status').textContent = 'WhatsApp terbuka di tab baru. Tekan kirim di sana.';
    } else {
      location.href = `mailto:${email}?subject=${encodeURIComponent(`${ui('Proyek dari','Project from')} ${nama}`)}&body=${encodeURIComponent(`${pesan}\n\n${nama}`)}`;
      $('status').textContent = english ? `If your email app does not open, write to ${email}.` : `Aplikasi emailmu akan terbuka. Jika tidak, tulis langsung ke ${email}.`;
    }
  });

  /* Sembunyikan menu untuk bagian yang kosong */
  const rapikanMenu = () => document.querySelectorAll('.menu a').forEach((a) => { a.hidden = $(a.hash.slice(1)).hidden; });
  rapikanMenu();

  /* Menu HP */
  const menu = $('menu');
  const btn = $('menuBtn');
  const setMenu = (buka) => {
    menu.classList.toggle('open', buka);
    btn.setAttribute('aria-expanded', buka);
    btn.textContent = buka ? ui('Tutup','Close') : 'Menu';
  };
  btn.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  menu.addEventListener('click', (e) => e.target.closest('a') && setMenu(false));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); btn.focus(); }
  });

  /* Tandai menu bagian yang sedang dilihat */
  const pantau = new IntersectionObserver((entri) => entri.forEach((e) => {
    const a = menu.querySelector(`a[href="#${e.target.id}"]`);
    if (a) e.isIntersecting ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current');
  }), { rootMargin: '-45% 0px -54% 0px' });
  document.querySelectorAll('main section[id]').forEach((s) => pantau.observe(s));

  // Statistik hanya setelah pemilik mengisi kode dan situs terbit.
  const site = K.profil?.goatcounter;
  if (location.hostname === 'achzulfizibyan.github.io' && site && /^[a-z0-9-]+$/.test(site) && navigator.doNotTrack !== '1') {
    const counter = document.createElement('script');
    counter.async = true;
    counter.dataset.goatcounter = 'https://' + site + '.goatcounter.com/count';
    counter.src = 'https://gc.zgo.at/count.js';
    document.head.append(counter);
  }
  $('year').textContent = new Date().getFullYear();
})();
