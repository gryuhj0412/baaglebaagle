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
  const categories = window.CATALOG_CATEGORIES || [];

  const state = {
    category: 'all',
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

  function getCategoryCount(catId) {
    if (catId === 'all') return products.length;
    return products.filter((item) => item.category === catId).length;
  }

  function getFilteredProducts() {
    const query = state.search.trim().toLowerCase();
    return products.filter((item) => {
      const matchCategory = state.category === 'all' || item.category === state.category;
      if (!matchCategory) return false;
      if (!query) return true;

      const haystack = [
        item.name,
        item.enName,
        item.categoryLabel,
        item.tagline,
        ...item.specs.map((s) => s.value)
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(query);
    });
  }

  function updateHeaderNav(activeKey) {
    document.querySelectorAll('.header-link[data-nav]').forEach((link) => {
      const key = link.getAttribute('data-nav');
      link.classList.toggle('is-active', key === activeKey);
    });
  }

  function renderProductCard(product) {
    const swatchesHtml = product.finishes
      .map(
        (f) =>
          `<span class="swatch-dot" style="background-color:${escapeHtml(f.hex)}" title="${escapeHtml(f.name)}"></span>`
      )
      .join('');

    return `
      <a href="#/product/${escapeHtml(product.id)}" class="product-card" data-product-id="${escapeHtml(product.id)}">
        <div class="card-media">
          <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" loading="lazy" />
          <span class="card-cta-pill">상세 보기 →</span>
        </div>
        <div class="card-meta-row">
          <span class="card-category">${escapeHtml(product.categoryLabel)}</span>
          <div class="swatch-dots" aria-label="마감 옵션">${swatchesHtml}</div>
        </div>
        <h3 class="card-title">${escapeHtml(product.name)}</h3>
        <div class="card-en-title">${escapeHtml(product.enName)}</div>
        <p class="card-tagline">${escapeHtml(product.tagline)}</p>
      </a>
    `;
  }

  function renderCatalogPage() {
    updateHeaderNav(state.category === 'all' ? 'catalog' : state.category);
    document.title = 'baaglebaagle — 제품 아카이브 카탈로그';

    const filtered = getFilteredProducts();
    const tabsHtml = categories
      .map((cat) => {
        const activeClass = state.category === cat.id ? 'is-active' : '';
        return `
          <button type="button" class="cat-tab ${activeClass}" data-cat="${escapeHtml(cat.id)}">
            <span>${escapeHtml(cat.label)}</span>
            <span class="cat-count">${getCategoryCount(cat.id)}</span>
          </button>
        `;
      })
      .join('');

    const gridHtml =
      filtered.length > 0
        ? `<div class="product-grid">${filtered.map(renderProductCard).join('')}</div>`
        : `
          <div class="empty-state">
            <h3>조건에 맞는 제품이 없습니다</h3>
            <p>검색어나 카테고리를 변경하여 다른 오브제를 살펴보세요.</p>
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
          <div class="hero-meta-card" aria-label="컬렉션 요약">
            <div>
              <div class="hero-stat-label">등록 제품</div>
              <div class="hero-stat-value">${products.length}종</div>
            </div>
            <div>
              <div class="hero-stat-label">카테고리</div>
              <div class="hero-stat-value">${categories.length - 1}개 섹션</div>
            </div>
            <div class="hero-stat-note">
              <span>카탈로그 열람 전용 (쇼케이스)</span>
            </div>
          </div>
        </div>
      </section>

      <section class="catalog-section" id="catalogSection">
        <div class="container">
          <div class="catalog-controls">
            <div class="category-tabs" role="tablist" aria-label="제품 카테고리 필터">
              ${tabsHtml}
            </div>
            <div class="search-box" id="searchBox">
              <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <circle cx="11" cy="11" r="7"></circle>
                <path d="M20 20l-3.5-3.5"></path>
              </svg>
              <input
                type="search"
                id="catalogSearchInput"
                class="search-input"
                placeholder="제품명, 소재, 모델명 검색..."
                value="${escapeHtml(state.search)}"
                aria-label="제품 검색"
              />
              <button
                type="button"
                class="search-clear"
                id="clearSearchBtn"
                aria-label="검색어 지우기"
                style="display:${state.search ? 'flex' : 'none'}"
              >×</button>
            </div>
          </div>

          <div class="results-bar">
            <span>표시 중인 제품 <strong>${filtered.length}</strong>개 / 전체 ${products.length}개</span>
            <span>제품을 선택하면 상세 페이지로 이동합니다</span>
          </div>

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
            <p>검색어나 카테고리를 변경하여 다른 오브제를 살펴보세요.</p>
            <button type="button" class="btn-outline" id="resetFilterBtn">전체 제품 보기</button>
          </div>
        `;

    const resetBtn = document.getElementById('resetFilterBtn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        state.category = 'all';
        state.search = '';
        window.location.hash = '#/';
        renderCatalogPage();
      });
    }
  }

  function bindCatalogEvents() {
    document.querySelectorAll('.cat-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextCat = btn.getAttribute('data-cat');
        state.category = nextCat;
        window.location.hash = nextCat === 'all' ? '#/' : `#/category/${nextCat}`;
      });
    });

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
        state.category = 'all';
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
    const prevProduct = products[(idx - 1 + products.length) % products.length];
    const nextProduct = products[(idx + 1) % products.length];
    const relatedProducts = products
      .filter((p) => p.id !== product.id && p.category === product.category)
      .concat(products.filter((p) => p.id !== product.id && p.category !== product.category))
      .slice(0, 3);

    updateHeaderNav(product.category);
    document.title = `${product.name} — baaglebaagle`;

    const finishesHtml = product.finishes
      .map(
        (f, i) => `
          <button type="button" class="finish-chip ${i === 0 ? 'is-selected' : ''}" data-finish-index="${i}">
            <span class="finish-swatch" style="background-color:${escapeHtml(f.hex)}"></span>
            <span>${escapeHtml(f.name)}</span>
          </button>
        `
      )
      .join('');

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
            <nav class="breadcrumb" aria-label="현재 위치">
              <a href="#/">전체 컬렉션</a>
              <span>/</span>
              <a href="#/category/${escapeHtml(product.category)}">${escapeHtml(product.categoryLabel)}</a>
              <span>/</span>
              <span class="breadcrumb-current">${escapeHtml(product.name)}</span>
            </nav>
            <div class="detail-topbar-actions">
              <button type="button" class="back-btn" id="copyProductLinkBtn">제품 링크 복사</button>
              <a href="#/" class="back-btn">← 목록으로 돌아가기</a>
            </div>
          </div>

          <div class="detail-layout">
            <div class="detail-gallery">
              <div class="detail-image-frame" id="detailZoomTrigger" role="button" tabindex="0" aria-label="제품 사진 크게 보기">
                <img id="detailMainImg" src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" />
                <span class="zoom-hint">클릭하여 크게 보기 ↗</span>
              </div>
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
                <div class="detail-tag-row">
                  <span class="detail-cat-pill">${escapeHtml(product.categoryLabel)}</span>
                </div>
                <h1 class="detail-title">${escapeHtml(product.name)}</h1>
                <div class="detail-en-title">${escapeHtml(product.enName)}</div>
                <p class="detail-tagline">✦ ✧ ✦</p>
              </div>

              <div class="detail-block">
                <h2 class="detail-block-title">Color &amp; Material Finish</h2>
                <div class="finish-selector" id="finishSelector">
                  ${finishesHtml}
                </div>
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

          <nav class="detail-pager" aria-label="이전 및 다음 제품">
            <a href="#/product/${escapeHtml(prevProduct.id)}" class="pager-link">
              <span class="pager-dir">← Previous</span>
              <span class="pager-name">${escapeHtml(prevProduct.name)}</span>
            </a>
            <a href="#/product/${escapeHtml(nextProduct.id)}" class="pager-link is-next">
              <span class="pager-dir">Next →</span>
              <span class="pager-name">${escapeHtml(nextProduct.name)}</span>
            </a>
          </nav>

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
    const copyBtn = document.getElementById('copyProductLinkBtn');
    if (copyBtn) {
      copyBtn.addEventListener('click', () => {
        const url = window.location.href;
        const markCopied = () => {
          copyBtn.textContent = '링크 복사됨 ✓';
          copyBtn.classList.add('is-copied');
          setTimeout(() => {
            copyBtn.textContent = '제품 링크 복사';
            copyBtn.classList.remove('is-copied');
          }, 1800);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(url).then(markCopied).catch(() => {});
        } else {
          const tempInput = document.createElement('input');
          tempInput.value = url;
          document.body.appendChild(tempInput);
          tempInput.select();
          try {
            document.execCommand('copy');
            markCopied();
          } catch (_) {}
          document.body.removeChild(tempInput);
        }
      });
    }

    document.querySelectorAll('#finishSelector .finish-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        document.querySelectorAll('#finishSelector .finish-chip').forEach((c) => c.classList.remove('is-selected'));
        chip.classList.add('is-selected');
      });
    });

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

    if (hash.startsWith('#/category/')) {
      const catId = decodeURIComponent(hash.replace('#/category/', '').trim());
      const validCat = categories.some((c) => c.id === catId);
      state.category = validCat ? catId : 'all';
      renderCatalogPage();
      return;
    }

    state.category = 'all';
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

  window.addEventListener('hashchange', handleRoute);
  handleRoute();
})();
