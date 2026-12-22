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

  const products = window.PRODUCTS || [];

  const state = {
    search: ''
  };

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

  function getFilteredProducts() {
    const query = state.search.trim().toLowerCase();
    return products.filter((item) => {
      if (!query) return true;

      const haystack = [
        item.name,
        item.enName,
        item.tagline,
        ...item.specs.map((s) => s.value)
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(query);
    });
  }

  function renderProductCard(product) {
    return `
      <a href="#/product/${escapeHtml(product.id)}" class="product-card" data-product-id="${escapeHtml(product.id)}">
        <div class="card-media">
          <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" loading="lazy" />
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
      .map(
        (src) =>
          `<img src="${escapeHtml(src)}" alt="" onerror="this.style.visibility='hidden'" />`
      )
      .join('');
    document.title = 'baaglebaagle — 제품 아카이브 카탈로그';

    const filtered = getFilteredProducts();
    const gridHtml =
      filtered.length > 0
        ? `<div class="product-grid">${filtered.map(renderProductCard).join('')}</div>`
        : `
          <div class="empty-state">
            <h3>조건에 맞는 제품이 없습니다</h3>
            <p>검색어를 변경하여 다른 리본핀을 살펴보세요.</p>
            <button type="button" class="btn-outline" id="resetFilterBtn">전체 제품 보기</button>
          </div>
        `;

    appEl.innerHTML = `
      <section class="hero">
        <div class="container hero-grid">
          <div>
            <div class="hero-eyebrow">✦ ✧ ✦</div>
            <h1 class="hero-title">바글바글 baaglebaagle<br />Made In Korea</h1>
          </div>
          <div class="hero-strip" aria-label="소개 사진">${heroSlidesHtml}</div>
        </div>
      </section>

      <section class="catalog-section" id="catalogSection">
        <div class="container">

          <div id="catalogGridContainer">${gridHtml}</div>
        </div>
      </section>
    `;

    bindCatalogEvents();
  }

  function updateCatalogGridOnly() {
    const container = document.getElementById('catalogGridContainer');
    const resultsBar = document.querySelector('.results-bar span:first-child');
    if (!container) return;

    const filtered = getFilteredProducts();
    if (resultsBar) {
      resultsBar.innerHTML = `표시 중인 제품 <strong>${filtered.length}</strong>개 / 전체 ${products.length}개`;
    }

    container.innerHTML =
      filtered.length > 0
        ? `<div class="product-grid">${filtered.map(renderProductCard).join('')}</div>`
        : `
          <div class="empty-state">
            <h3>조건에 맞는 제품이 없습니다</h3>
            <p>검색어를 변경하여 다른 리본핀을 살펴보세요.</p>
            <button type="button" class="btn-outline" id="resetFilterBtn">전체 제품 보기</button>
          </div>
        `;

    const resetBtn = document.getElementById('resetFilterBtn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        state.search = '';
        window.location.hash = '#/';
        renderCatalogPage();
      });
    }
  }

  function bindCatalogEvents() {
    const searchInput = document.getElementById('catalogSearchInput');
    const clearBtn = document.getElementById('clearSearchBtn');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        state.search = e.target.value;
        if (clearBtn) {
          clearBtn.style.display = state.search ? 'flex' : 'none';
        }
        updateCatalogGridOnly();
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        state.search = '';
        if (searchInput) searchInput.value = '';
        clearBtn.style.display = 'none';
        updateCatalogGridOnly();
        if (searchInput) searchInput.focus();
      });
    }

    const resetBtn = document.getElementById('resetFilterBtn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        state.search = '';
        window.location.hash = '#/';
        renderCatalogPage();
      });
    }
  }

  function renderDetailPage(productId) {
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
    // 목록에서 현재 제품 바로 앞의 3개 (앞이 모자라면 맨 뒤에서 이어서)
    const relatedProducts = [3, 2, 1].map((n) => products[(idx - n + products.length) % products.length]);

    document.title = `${product.name} — baaglebaagle`;

    const featuresHtml = product.features
      .map((feat) => `<li>${escapeHtml(feat)}</li>`)
      .join('');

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
          </div>

          <div class="detail-layout">
            <div class="detail-gallery">
              <div class="detail-image-frame" id="detailZoomTrigger" role="button" tabindex="0" aria-label="제품 사진 크게 보기">
                <img id="detailMainImg" src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" />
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
                <p class="detail-tagline">✦ ✧ ✦</p>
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
              <h2>함께 살펴볼 만한 제품</h2>
              <a href="#/" class="header-link">전체 ${products.length}종 보기 →</a>
            </div>
            <div class="related-grid">
              ${relatedProducts.map(renderProductCard).join('')}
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
        lightboxImg.alt = product.name;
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

    if (hash.startsWith('#/product/')) {
      const productId = decodeURIComponent(hash.replace('#/product/', '').trim());
      renderDetailPage(productId);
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
