/**
 * baaglebaagle — Catalog & Product Detail Application
 * Hash-based client-side routing for instant browsing with zero dependencies.
 */

(function () {
  const appEl = document.getElementById('app');
  const lightboxEl = document.getElementById('imageLightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');
  const countBadge = document.getElementById('headerCountBadge');

  // 신상품 순: number가 큰 제품이 맨 앞에 보입니다
  const products = [...(window.PRODUCTS || [])].sort((a, b) => Number(b.number) - Number(a.number));

  if (countBadge) {
    countBadge.textContent = `${products.length} OBJECTS`;
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // 사진의 남는 여백을 사진 끝줄 색으로 채우기 (새로 올린 사진에도 자동 적용)
  function fillEdges(img) {
    if (!img.clientWidth || !img.clientHeight || !img.naturalWidth) return;
    const wide = img.naturalWidth / img.naturalHeight > img.clientWidth / img.clientHeight;
    const size = 40;
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = size;
    try {
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, size, size);
      // 여백이 위아래면 첫 줄/끝 줄, 좌우면 첫 칸/끝 칸의 평균색
      const color = (pos) => {
        const d = wide ? ctx.getImageData(0, pos, size, 1).data : ctx.getImageData(pos, 0, 1, size).data;
        const sum = [0, 0, 0];
        for (let i = 0; i < d.length; i += 4) for (let c = 0; c < 3; c++) sum[c] += d[i + c];
        return `rgb(${sum.map((v) => Math.round(v / size)).join(',')})`;
      };
      const first = color(0);
      const last = color(size - 1);
      img.style.background = `linear-gradient(${wide ? 'to bottom' : 'to right'}, ${first} 50%, ${last} 50%)`;
    } catch (e) {
      // 색을 읽을 수 없는 환경(파일을 직접 열었을 때 등)에서는 기본 배경 그대로
    }
  }
  document.addEventListener('load', (e) => {
    const img = e.target;
    if (img.tagName === 'IMG' && img.closest('.card-media, .detail-image-frame, .hero-photo')) fillEdges(img);
  }, true);

  function renderProductCard(product, route = 'product') {
    return `
      <a href="#/${route}/${escapeHtml(product.id)}" class="product-card" data-product-id="${escapeHtml(product.id)}">
        <div class="card-media">
          <img src="${escapeHtml(product.image)}" alt="제품 ${escapeHtml(product.number)}" loading="lazy" />
          <span class="card-cta-pill">상세 보기 →</span>
        </div>
        <h3 class="card-title">${escapeHtml(product.name)}</h3>
        <div class="card-en-title">${escapeHtml(product.enName)}</div>
        <p class="card-tagline">${escapeHtml(product.tagline)}</p>
      </a>
    `;
  }

  function renderCatalogPage() {
    const heroSlides = window.HERO_SLIDES || [];
    const heroSlidesHtml = heroSlides
      .map((src) => `<img src="${escapeHtml(src)}" alt="소개 사진" />`)
      .join('');
    const featuredHtml = (window.FEATURED || [])
      .map((number) => {
        const product = products.find((p) => p.number === number);
        return product ? `<div class="pick">${renderProductCard(product)}</div>` : '';
      })
      .join('');
    const slider = (className, label, items) => `
      <div class="slider ${className}" aria-label="${label}">
        <div class="slider-track">${items}</div>
        <button type="button" class="slider-btn is-prev" aria-label="이전">‹</button>
        <button type="button" class="slider-btn is-next" aria-label="다음">›</button>
      </div>`;
    document.title = 'baaglebaagle — 제품 아카이브 카탈로그';

    const gridHtml = `<div class="product-grid">${products.map((p) => renderProductCard(p)).join('')}</div>`;

    appEl.innerHTML = `
      <section class="hero">
        <div class="container hero-grid">
          <div>
            <div class="hero-eyebrow">✦ ✧ ✦</div>
            <h1 class="hero-title">baaglebaagle&nbsp; 바글바글<br /><span class="hero-sub">made in korea</span></h1>
          </div>
          ${slider('hero-photo', '소개 사진', heroSlidesHtml)}
        </div>
        <div class="container">
          <h2 class="picks-title">BEST &amp; NEW</h2>
          ${slider('picks', 'BEST & NEW', featuredHtml)}
        </div>
      </section>

      <section class="catalog-section" id="catalogSection">
        <div class="container">

          <div id="catalogGridContainer">${gridHtml}</div>
        </div>
      </section>
    `;

    bindSliders();
  }

  // 화살표 버튼으로 넘기기 (휴대폰은 손가락으로 밀어도 됩니다)
  function bindSliders() {
    appEl.querySelectorAll('.slider').forEach((slider) => {
      const track = slider.querySelector('.slider-track');
      const move = (dir) => track.scrollBy({ left: dir * track.clientWidth, behavior: 'smooth' });
      if (slider.classList.contains('picks')) return bindDots(slider, track);
      slider.querySelector('.is-prev').addEventListener('click', () => move(-1));
      slider.querySelector('.is-next').addEventListener('click', () => move(1));
    });
  }

  // BEST & NEW: 화살표 대신 점 표시, PC에서는 마우스로 끌어서 넘기기
  function bindDots(slider, track) {
    slider.querySelectorAll('.slider-btn').forEach((b) => b.remove());
    const dots = document.createElement('div');
    dots.className = 'slider-dots';
    slider.appendChild(dots);
    const pages = () => Math.max(1, Math.ceil((track.scrollWidth - 2) / (track.clientWidth || 1)));
    const current = () => {
      const max = track.scrollWidth - track.clientWidth;
      return max > 0 ? Math.round((track.scrollLeft / max) * (dots.children.length - 1)) : 0;
    };
    const mark = () => [...dots.children].forEach((d, i) => d.classList.toggle('is-active', i === current()));
    const build = () => {
      const count = track.clientWidth ? pages() : 1;
      dots.innerHTML = '';
      for (let i = 0; i < count && count > 1; i++) {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.setAttribute('aria-label', `${i + 1}번째 묶음 보기`);
        dot.addEventListener('click', () => track.scrollTo({ left: i * track.clientWidth, behavior: 'smooth' }));
        dots.appendChild(dot);
      }
      mark();
    };
    track.addEventListener('scroll', mark, { passive: true });
    if (window.ResizeObserver) new ResizeObserver(build).observe(track);
    build();

    let startX = null;
    let startLeft = 0;
    let moved = false;
    track.addEventListener('dragstart', (e) => e.preventDefault());
    track.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      startX = e.clientX;
      startLeft = track.scrollLeft;
      moved = false;
    });
    track.addEventListener('pointermove', (e) => {
      if (startX === null) return;
      const dx = e.clientX - startX;
      if (!moved && Math.abs(dx) > 5) {
        moved = true;
        track.classList.add('is-dragging');
        track.setPointerCapture(e.pointerId);
      }
      if (moved) track.scrollLeft = startLeft - dx;
    });
    const end = () => {
      startX = null;
      track.classList.remove('is-dragging');
    };
    track.addEventListener('pointerup', end);
    track.addEventListener('pointercancel', end);
    // 끌었을 때는 상세 페이지가 열리지 않게
    track.addEventListener('click', (e) => {
      if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; }
    }, true);
  }

  function renderDetailPage(productId, route = 'product') {
    const idx = products.findIndex((p) => p.id === productId);
    if (idx === -1) {
      appEl.innerHTML = `
        <section class="detail-page">
          <div class="container">
            <div class="empty-state">
              <h3>요청하신 제품을 찾을 수 없습니다</h3>
              <p>목록으로 돌아가 등록된 ${products.length}종의 제품을 확인해 주세요.</p>
              <a href="#/" class="btn-outline">전체 제품 목록으로</a>
            </div>
          </div>
        </section>
      `;
      return;
    }

    const product = products[idx];
    const picks = (window.FEATURED || []).map((n) => products.find((p) => p.number === n)).filter(Boolean);
    // 하단 추천 3개: BEST & NEW에서 지금 제품 다음 순서대로 (자기 자신은 제외)
    const at = picks.indexOf(product);
    const relatedProducts = [...picks.slice(at + 1), ...picks.slice(0, at + 1)]
      .filter((p) => p !== product)
      .slice(0, 3);
    // 이전/다음은 항상 전체 제품에서 돕니다
    const step = (dir) => `#/product/${encodeURIComponent(products[(idx + dir + products.length) % products.length].id)}`;

    document.title = 'baaglebaagle';

    const specsHtml = product.specs
      .map(
        (spec) => `
          <tr>
            <th scope="row">${escapeHtml(spec.label)}</th>
            <td>${escapeHtml(spec.value)}</td>
          </tr>
        `
      )
      .join('');

    appEl.innerHTML = `
      <article class="detail-page">
        <div class="container">
          <div class="detail-topbar">
            <button type="button" class="btn-outline" onclick="window.goBack()">← 전체목록</button>
            <nav class="detail-nav">
              <a class="btn-outline" href="${step(-1)}">‹ 이전</a>
              <a class="btn-outline" href="${step(1)}">다음 ›</a>
            </nav>
          </div>

          <div class="detail-layout">
            <div class="detail-gallery">
              <div class="detail-image-frame" id="detailZoomTrigger" role="button" tabindex="0" aria-label="제품 사진 크게 보기">
                <img id="detailMainImg" src="${escapeHtml(product.image)}" alt="제품 ${escapeHtml(product.number)}" />
              </div>
              <button type="button" class="zoom-hint" onclick="document.getElementById('detailZoomTrigger').click()">클릭하여 크게 보기 ↗</button>
              ${(product.images && product.images.length > 1) ? `
              <div class="detail-thumbs" role="group" aria-label="제품 사진 목록">
                ${product.images.map((src, i) => `
                <button type="button" class="detail-thumb${i === 0 ? ' is-active' : ''}" data-idx="${i}" aria-label="사진 ${i + 1} 보기">
                  <img src="${escapeHtml(src)}" alt="" loading="lazy" />
                </button>`).join('')}
              </div>` : ''}
            </div>

            <div class="detail-content">
              <div class="detail-info-header">
                <h1 class="detail-title">${escapeHtml(product.name)}</h1>
                <div class="detail-en-title">${escapeHtml(product.enName)}</div>
              </div>

              <div class="detail-block">
                <h2 class="detail-block-title">Specifications</h2>
                <table class="specs-table">
                  <tbody>
                    ${specsHtml}
                  </tbody>
                </table>
              </div>

              <div class="detail-block">
                <h2 class="detail-block-title">Made In Korea</h2>
                <div class="care-box">${escapeHtml(product.care)}</div>
              </div>
            </div>
          </div>

          <section class="related-section">
            <div class="related-header">
              <h2>BEST &amp; NEW</h2>
              <a href="#/" class="header-link">전체 ${products.length}종 보기 →</a>
            </div>
            <div class="related-grid">
              ${relatedProducts.map((p) => renderProductCard(p)).join('')}
            </div>
          </section>
        </div>
      </article>
    `;

    bindDetailEvents(product);
  }

  function bindDetailEvents(product) {
    let currentImg = product.image;
    let currentIdx = 0;
    const mainImg = document.getElementById('detailMainImg');
    const thumbs = document.querySelectorAll('.detail-thumb');
    const imageList = (product.images && product.images.length) ? product.images : [product.image];

    function showImage(idx) {
      currentIdx = (idx + imageList.length) % imageList.length;
      currentImg = imageList[currentIdx];
      if (mainImg) mainImg.src = currentImg;
      thumbs.forEach((b, i) => b.classList.toggle('is-active', i === currentIdx));
    }

    thumbs.forEach((btn) => {
      btn.addEventListener('click', () => showImage(Number(btn.dataset.idx)));
    });

    const zoomTrigger = document.getElementById('detailZoomTrigger');
    if (zoomTrigger) {
      let swiped = false;
      const openZoom = () => {
        lightboxImg.src = currentImg;
        lightboxImg.alt = `제품 ${product.number}`;
        lightboxEl.classList.add('is-open');
      };
      zoomTrigger.addEventListener('click', () => {
        if (swiped) {
          swiped = false;
          return;
        }
        openZoom();
      });
      zoomTrigger.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openZoom();
        } else if (e.key === 'ArrowRight') {
          showImage(currentIdx + 1);
        } else if (e.key === 'ArrowLeft') {
          showImage(currentIdx - 1);
        }
      });

      // 옆으로 넘기기 (터치 스와이프 / 마우스 드래그)
      if (imageList.length > 1) {
        let startX = null;
        let startY = null;
        zoomTrigger.addEventListener('pointerdown', (e) => {
          startX = e.clientX;
          startY = e.clientY;
          swiped = false;
        });
        zoomTrigger.addEventListener('pointerup', (e) => {
          if (startX === null) return;
          const dx = e.clientX - startX;
          const dy = e.clientY - startY;
          startX = null;
          if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
            swiped = true;
            showImage(dx < 0 ? currentIdx + 1 : currentIdx - 1);
          }
        });
        zoomTrigger.addEventListener('pointercancel', () => { startX = null; });
        zoomTrigger.addEventListener('dragstart', (e) => e.preventDefault());
      }
    }
  }

  function handleRoute() {
    const hash = window.location.hash || '#/';

    const match = hash.match(/^#\/(product|pick)\/(.+)$/);
    if (match) {
      renderDetailPage(decodeURIComponent(match[2].trim()), match[1]);
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }

    renderCatalogPage();
  }

  function closeLightbox() {
    lightboxEl.classList.remove('is-open');
    lightboxImg.src = '';
  }

  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }
  if (lightboxEl) {
    lightboxEl.addEventListener('click', (e) => {
      if (e.target === lightboxEl) closeLightbox();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightboxEl.classList.contains('is-open')) {
      closeLightbox();
    }
  });

  // '전체목록'은 항상 전체 목록으로
  window.goBack = () => {
    window.location.hash = '#/';
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  window.addEventListener('hashchange', handleRoute);
  handleRoute();
})();
