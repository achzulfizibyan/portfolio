(() => {
  const K = window.KONTEN || {};
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const isi = (url) => (url && url !== '#' ? url : '');
  const tautan = (url, teks, label) =>
    isi(url) ? `<a class="link" href="${esc(url)}" target="_blank" rel="noopener" aria-label="${esc(label)}">${esc(teks)}</a>` : '';

  /* Profil dan keahlian: HTML berisi versi bawaan, data dari dashboard menggantikannya */
  if (K.profil?.kalimat) $('kalimat').textContent = K.profil.kalimat;
  if (K.profil?.foto && $('foto').getAttribute('src') !== K.profil.foto) $('foto').src = K.profil.foto;
  if (K.keahlian) {
    $('keahlian').hidden = !K.keahlian.length;
    $('skills').innerHTML = K.keahlian.map((k) => `<div>
      <dt>${esc(k.judul)}${k.keterangan ? ` <span>${esc(k.keterangan)}</span>` : ''}</dt>
      <dd><p>${esc(k.deskripsi)}</p>${k.alat ? `<p class="tools">${esc(k.alat)}</p>` : ''}</dd></div>`).join('');
  }

  const desain = (K.desain || []).filter((d) => d.gambar);
  $('desain').hidden = !desain.length;
  const previews = window.PREVIEWS || {};
  $('galeri').innerHTML = desain.map((d) => {
    const preview = previews[d.gambar];
    const {width, height} = preview || d;
    const size = width && height ? `data-pswp-width="${Number(width)}" data-pswp-height="${Number(height)}"` : '';
    return `<figure>
      <a href="${esc(d.gambar)}" ${size} target="_blank" rel="noopener" aria-label="Perbesar ${esc(d.judul)} di tab baru">
        <img data-src="${esc(preview?.src || d.gambar)}" decoding="async" alt="${esc(d.alt || d.judul)}">
      </a>
      <figcaption><h3>${esc(d.judul)}</h3>${esc(d.jenis)}</figcaption>
    </figure>`;
  }).join('');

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
    lihatKarya.textContent = 'Lihat proyek';
  }
  $('works').innerHTML = (K.proyek || []).map((p) => {
    const aksi = tautan(p.demo, 'Buka website', `Buka website ${p.judul}`) + tautan(p.video, 'Tonton video', `Tonton video ${p.judul}`) + tautan(p.github, 'Lihat kode', `Lihat kode ${p.judul}`);
    return `<article class="work">
      ${p.gambar ? `<img src="${esc(previews[p.gambar]?.src || p.gambar)}" alt="Tampilan ${esc(p.judul)}" width="1376" height="768" loading="lazy" decoding="async">` : ''}
      <div class="work-text">
        <div><h3>${esc(p.judul)}</h3><p class="kind">${esc(p.jenis)}</p></div>
        <div><p class="desc">${esc(p.deskripsi)}</p><p class="tools">${esc((p.teknologi || []).join(', '))}</p>
        ${aksi ? `<div class="actions">${aksi}</div>` : ''}</div>
      </div></article>`;
  }).join('');

  /* Desain siap pakai: products.json saat online, products.js saat dibuka langsung dari folder */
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
  const cadangan = window.PRODUCTS_DATA || [];
  if (location.protocol === 'file:') tampilkanProduk(cadangan);
  else fetch('data/products.json').then((r) => (r.ok ? r.json() : cadangan)).catch(() => cadangan).then(tampilkanProduk);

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
    ...Object.entries(K.sosial || {}).filter(([, u]) => isi(u)).map(([n, u]) => [u, n]),
  ].filter(Boolean).map(([u, n]) => `<li><a href="${esc(u)}"${u.startsWith('mailto:') ? '' : ' target="_blank" rel="noopener"'}>${esc(n)}</a></li>`).join('');

  $('send').textContent = wa ? 'Lanjut ke WhatsApp' : 'Lanjut ke email';
  $('form').addEventListener('submit', (e) => {
    e.preventDefault();
    const kosong = ['nama', 'pesan'].map($).filter((el) => {
      const salah = !el.value.trim();
      el.setAttribute('aria-invalid', salah);
      return salah;
    });
    if (kosong.length) {
      $('status').textContent = `Isi ${kosong.map((el) => el.name).join(' dan ')} terlebih dahulu.`;
      kosong[0].focus();
      return;
    }
    const nama = $('nama').value.trim();
    const pesan = $('pesan').value.trim();
    if (wa) {
      window.open(`https://wa.me/${wa}?text=${encodeURIComponent(`${pesan}\n\n${nama}`)}`, '_blank', 'noopener');
      $('status').textContent = 'WhatsApp terbuka di tab baru. Tekan kirim di sana.';
    } else {
      location.href = `mailto:${email}?subject=${encodeURIComponent(`Proyek dari ${nama}`)}&body=${encodeURIComponent(`${pesan}\n\n${nama}`)}`;
      $('status').textContent = `Aplikasi emailmu akan terbuka. Jika tidak, tulis langsung ke ${email}.`;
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
    btn.textContent = buka ? 'Tutup' : 'Menu';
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

  $('year').textContent = new Date().getFullYear();
})();
