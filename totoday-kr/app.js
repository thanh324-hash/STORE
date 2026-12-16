const products = window.IMPORTED_PRODUCTS || [];
const app=document.querySelector('#app'), money=(n,currency='VND')=>currency==='KRW'?'₩'+new Intl.NumberFormat('ko-KR').format(n):new Intl.NumberFormat('vi-VN').format(n)+' ₫';
let cart;try{cart=JSON.parse(localStorage.getItem('totoday-kr-cart')||'[]');if(!Array.isArray(cart))cart=[]}catch{cart=[]}
cart=cart.filter(x=>products.some(p=>p.id===x.id)&&Number.isFinite(x.qty)&&x.qty>0);
function save(){localStorage.setItem('totoday-kr-cart',JSON.stringify(cart));document.querySelector('#count').textContent=cart.reduce((n,x)=>n+x.qty,0)}
function cards(items){return items.map(p=>`<article class="card"><a href="#product/${p.id}"><img loading="lazy" src="${p.image}" alt="${p.name}"><h3>${p.name}</h3></a><p>${money(p.price,p.currency)}</p><a href="#product/${p.id}">자세히 보기 →</a></article>`).join('')||'<p>검색 결과가 없습니다.</p>'}
const departments = [
  { id: 'men-jackets', name: '남성 재킷', cover: 'maillard-jacket' },
  { id: 'unisex', name: '유니섹스', cover: 'unisex-1738404036592961256' },
  { id: 'shoes', name: '신발·샌들', cover: 'shoe-1731100053224720889' },
  { id: 'watches', name: '손목시계', cover: 'watch-1733062010505299004' },
];

function home() {
  const productsById = new Map(products.map(product => [product.id, product]));
  const categoryNames = new Map(departments.map(({ id, name }) => [id, name]));
  const featured = [
    'sherpa-denim', 'shoe-1735641918763271764', 'unisex-1737911406860600691',
    'shoe-1731410963558532277', 'knit-cardigan', 'unisex-1737266426020398087',
    'shoe-1729890344796588537', 'halley-w21', 'unisex-1731994539159880771',
    'shoe-1732573844132758709', 'retro-flight', 'unisex-1733693039826404831',
  ].map(id => productsById.get(id)).filter(Boolean);
  const heroProducts = ['navy-flight', 'shoe-1731788827132397174']
    .map(id => productsById.get(id)).filter(Boolean);

  app.innerHTML = `
    <div class="wrap storefront-home">
      <section class="home-hero" aria-labelledby="home-heading">
        <div class="home-hero-copy">
          <h1 id="home-heading">매일의 스타일,<br> 나답게.</h1>
          <p>아우터부터 슈즈까지, 취향에 맞는 데일리 룩을 찾아보세요.</p>
          <a class="home-hero-cta" href="#catalog">전체 상품 보기 <span aria-hidden="true">→</span></a>
        </div>
        <div class="home-hero-media">
          ${heroProducts.map(({ id, name, image }, index) => `
            <a href="#product/${id}"><img src="${image}" alt="${name}" ${index === 0 ? 'fetchpriority="high"' : ''}></a>
          `).join('')}
        </div>
      </section>
      <section class="home-section" id="collections" aria-labelledby="departments-heading">
        <div class="home-section-heading">
          <h2 id="departments-heading">카테고리</h2>
          <a href="#catalog">전체 보기 <span aria-hidden="true">→</span></a>
        </div>
        <div class="home-departments">
          ${departments.map(({ id, name, cover }) => `
            <a class="home-department" href="#catalog/${id}">
              ${productsById.has(cover) ? `<img src="${productsById.get(cover).image}" alt="" loading="lazy">` : ''}
              <span>${name}</span>
            </a>
          `).join('')}
        </div>
      </section>
      <section class="home-section" aria-labelledby="featured-heading">
        <div class="home-section-heading">
          <h2 id="featured-heading">추천 상품</h2>
        </div>
        <div class="home-featured">
          ${featured.map(({ id, image, name, category, price, currency }) => `
            <article class="home-product">
              <a href="#product/${id}">
                <img src="${image}" alt="" loading="lazy">
                <div class="home-product-copy">
                  <p class="home-product-category">${categoryNames.get(category)}</p>
                  <h3>${name}</h3>
                  <p class="home-product-price">${money(price, currency)}</p>
                </div>
              </a>
            </article>
          `).join('')}
        </div>
      </section>
    </div>`;
}
function catalog(filter='all',page=1){let items=filter.startsWith('search:')?products.filter(p=>(p.name+' '+p.originalName).toLowerCase().includes(decodeURIComponent(filter.slice(7)).toLowerCase())):products.filter(p=>filter==='all'||p.category===filter);let pages=Math.max(1,Math.ceil(items.length/40));page=Math.max(1,Math.min(pages,Number(page)||1));app.innerHTML=`<section class="wrap"><h1>${departments.find(({ id }) => id === filter)?.name || '전체 상품'}</h1><p>${items.length.toLocaleString()}개 상품 · 가격과 재고는 원본 매장에서 확인해 주세요.</p><div class="grid">${cards(items.slice((page-1)*40,page*40))}</div><p style="text-align:center;padding:30px">${page>1?`<a href="#catalog/${filter}/${page-1}">← 이전</a>`:''} &nbsp; ${page} / ${pages} &nbsp; ${page<pages?`<a href="#catalog/${filter}/${page+1}">다음 →</a>`:''}</p></section>`}
function renderImportedProduct(p) {
  const detailImages = p.detailImages || p.images;
  const photos = [...new Set([...p.images, ...detailImages])];
  const initialPhoto = Math.max(0, photos.indexOf(p.image));
  const desktopOpen = matchMedia('(max-width: 700px)').matches ? '' : ' open';
  const chart = p.chart ? `
    <details class="product-panel"${desktopOpen}>
      <summary>사이즈 가이드</summary>
      <div class="panel-content">
        <div class="size-table-wrap" role="region" aria-label="사이즈 표" tabindex="0">
          <table class="size-table">
            <thead><tr>${(p.chartHeaders || ['사이즈', '권장 키 (cm)', '권장 몸무게 (kg)']).map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead>
            <tbody>${p.chart.map(row => `<tr>${row.map(cell => `<td>${cell}</td>`).join('')}</tr>`).join('')}</tbody>
          </table>
        </div>
        <p class="size-note">${p.chartNote || '위 수치는 참고용 권장 사이즈이며, 체형과 원하는 핏에 따라 차이가 있을 수 있습니다.'}</p>
      </div>
    </details>` : '';
  const video = p.video || p.hasSourceVideo ? `
    <details class="product-panel product-video"${desktopOpen}>
      <summary>상품 영상</summary>
      <div class="panel-content">
        ${p.video ? `<video controls playsinline preload="none" poster="${p.image}" aria-label="${p.name} 상품 영상"><source src="${p.video}" type="video/mp4"></video>` : ''}
        ${p.hasSourceVideo ? `<p><a href="${p.source}" target="_blank" rel="noopener noreferrer">TikTok에서 판매처 영상 보기 ↗</a></p>` : ''}
      </div>
    </details>` : '';

  app.innerHTML = `
    <section class="wrap product-page">
      <p class="product-path"><a href="#home">홈</a> / <a href="#catalog">상품</a> / ${p.name}</p>
      <div class="product">
        <div class="product-media">
          <div class="photo-frame">
            <img id="main-photo" src="${p.image}" alt="${p.name} 사진 ${initialPhoto + 1}">
            ${photos.length > 1 ? `
              <button type="button" class="photo-step photo-prev" aria-label="이전 사진">‹</button>
              <button type="button" class="photo-step photo-next" aria-label="다음 사진">›</button>
              <span class="photo-count" aria-live="polite">${initialPhoto + 1} / ${photos.length}</span>` : ''}
          </div>
          ${photos.length > 1 ? `
            <div class="gallery" role="group" aria-label="상품 사진">
              ${photos.map((image, i) => `<button type="button" data-image="${i}" aria-label="상품 사진 ${i + 1}" aria-pressed="${i === initialPhoto}"><img src="${image}" alt="" loading="lazy"></button>`).join('')}
            </div>` : ''}
          ${p.imageNote ? `<p class="size-note">${p.imageNote}</p>` : ''}
        </div>
        <div class="product-info">
          <h1>${p.name}</h1>
          <p class="product-price">${money(p.price, p.currency)}</p>
          <p>상품에 안내된 색상: ${p.colors.join(' · ')}</p>
          ${chart}
          ${video}
          ${p.specs ? `<h3>상품 사양</h3><ul>${p.specs.map(item => `<li>${item}</li>`).join('')}</ul>` : ''}
          <h3>상품 안내</h3>
          <p class="product-description">${p.description || '사진과 상품명은 제공된 자료를 바탕으로 작성되었습니다. 상세 정보는 확인 후 안내해 드립니다.'}</p>
          <p class="warning">${p.chart ? '상세 소재와 재고는 확인 중입니다.' : '사이즈, 소재 상세 및 재고 확인 중입니다.'} 현재 주문과 결제는 지원하지 않습니다.</p>
          <button type="button" disabled>상품 정보 확인 중</button>
        </div>
      </div>
      ${detailImages.length > 1 ? `<details class="product-panel detail-images">
        <summary>상품 상세 이미지 (${detailImages.length})</summary>
        <div class="panel-content">
          <p class="size-note">판매처에서 제공한 상세 사진입니다.</p>
          <div class="detail-image-grid">
            ${detailImages.map((image, i) => `<figure><img src="${image}" alt="${p.name} 상세 이미지 ${i + 1}" loading="lazy"><figcaption>${i + 1} / ${detailImages.length}</figcaption></figure>`).join('')}
          </div>
        </div>
      </details>` : ''}
    </section>`;

  const videoPlayer = app.querySelector('.product-video video');
  if (videoPlayer) {
    const videoPanel = videoPlayer.closest('details');
    videoPanel.addEventListener('toggle', () => {
      if (!videoPanel.open) videoPlayer.pause();
    });
  }

  const gallery = app.querySelector('.gallery');
  if (!gallery) return;
  const photo = app.querySelector('#main-photo');
  const count = app.querySelector('.photo-count');
  const thumbnails = [...gallery.querySelectorAll('[data-image]')];
  let current = initialPhoto;

  function showPhoto(index) {
    thumbnails[current].setAttribute('aria-pressed', 'false');
    current = (index + thumbnails.length) % thumbnails.length;
    const selected = thumbnails[current];
    selected.setAttribute('aria-pressed', 'true');
    photo.src = photos[current];
    photo.alt = `${p.name} 사진 ${current + 1}`;
    count.textContent = `${current + 1} / ${thumbnails.length}`;
    const thumbnail = selected.getBoundingClientRect();
    const strip = gallery.getBoundingClientRect();
    if (thumbnail.left < strip.left) gallery.scrollLeft += thumbnail.left - strip.left;
    if (thumbnail.right > strip.right) gallery.scrollLeft += thumbnail.right - strip.right;
  }

  thumbnails.forEach((button, index) => button.addEventListener('click', () => showPhoto(index)));
  app.querySelector('.photo-prev').addEventListener('click', () => showPhoto(current - 1));
  app.querySelector('.photo-next').addEventListener('click', () => showPhoto(current + 1));
}

function product(id){const p=products.find(x=>x.id===id);if(!p)return catalog();if(p.imported)return renderImportedProduct(p);
  app.innerHTML=`<section class="wrap"><p><a href="#home">홈</a> / <a href="#catalog">상품</a> / ${p.name}</p><div class="product"><img src="${p.image}" alt="${p.name}"><div><h1>${p.name}</h1><h2 style="text-align:left">${money(p.price)}</h2><p>색상과 사이즈는 예시입니다. 실제 옵션과 재고는 원본 매장에서 확인해 주세요.</p><label for="color">색상</label><select id="color"><option value="">색상 선택</option><option>베이지</option><option>블랙</option><option>블루</option></select><label for="size">사이즈</label><select id="size"><option value="">사이즈 선택</option><option>S</option><option>M</option><option>L</option><option>XL</option></select><label for="qty">수량</label><input id="qty" type="number" min="1" max="99" value="1"><p><button id="add" class="primary">장바구니에 담기</button></p><p>30일 교환 · 최대 90일 보증</p><hr><h3>상품 상세</h3><p>일상에 어울리는 TOTODAY의 편안한 스타일.</p><p class="warning">색상과 사이즈의 재고는 원본 매장에서 확인해 주세요. <a href="${p.source}" target="_blank" rel="noopener">원본 상품 보기 ↗</a></p></div></div></section>`;document.querySelector('#add').onclick=()=>{let color=document.querySelector('#color').value,size=document.querySelector('#size').value,qty=Math.max(1,Math.min(99,Number(document.querySelector('#qty').value)||1));if(!color||!size){alert('색상과 사이즈를 선택해 주세요.');return}let found=cart.find(x=>x.id===id&&x.color===color&&x.size===size);if(found)found.qty+=qty;else cart.push({id,color,size,qty});save();location.hash='cart'}}
function cartView(){let rows=cart.map((x,i)=>{let p=products.find(y=>y.id===x.id);return p?`<div class="cart-row"><img src="${p.image}" alt=""><div><b>${p.name}</b><p>${x.color} / ${x.size} · ${money(p.price)}</p><label>수량 <input type="number" min="1" max="99" value="${x.qty}" data-qty="${i}"></label> <button data-remove="${i}">삭제</button></div><strong>${money(p.price*x.qty)}</strong></div>`:''}).join('');let total=cart.reduce((n,x)=>n+(products.find(p=>p.id===x.id)?.price||0)*x.qty,0);app.innerHTML=`<section class="wrap"><h1>장바구니</h1>${rows||'<p>장바구니가 비어 있습니다.</p>'}<h2>합계 ${money(total)}</h2><p style="text-align:center"><a class="primary" href="#checkout">주문하기</a></p></section>`;app.querySelectorAll('[data-remove]').forEach(b=>b.onclick=()=>{cart.splice(+b.dataset.remove,1);save();cartView()});app.querySelectorAll('[data-qty]').forEach(el=>el.onchange=()=>{cart[+el.dataset.qty].qty=Math.max(1,Math.min(99,Number(el.value)||1));save();cartView()})}
function checkout(){if(!cart.length){location.hash='cart';return}let total=cart.reduce((n,x)=>n+(products.find(p=>p.id===x.id)?.price||0)*x.qty,0);app.innerHTML=`<section class="wrap"><h1>주문하기</h1><div class="checkout"><div><h2>배송 정보</h2><p class="warning">현재 주문 접수 및 결제 연결을 준비 중입니다. 이 화면에서는 주문이 접수되거나 결제되지 않습니다.</p><label>이름<input autocomplete="name" disabled></label><label>전화번호<input autocomplete="tel" disabled></label><label>이메일<input type="email" disabled></label><label>배송 주소<input autocomplete="street-address" disabled></label></div><div><h2>주문 내역</h2>${cart.map(x=>{let p=products.find(p=>p.id===x.id);return p?`<p>${p.name} · ${x.color} / ${x.size} × ${x.qty} — ${money(p.price*x.qty)}</p>`:''}).join('')}<hr><h3>상품 합계 ${money(total)}</h3><p>배송비 및 결제 수단은 확인이 필요합니다.</p><button disabled>주문 접수 준비 중</button></div></div></section>`}
function route() {
  const [page, arg, number] = location.hash.slice(1).split('/');
  if (page === 'product') product(arg);
  else if (page === 'cart') cartView();
  else if (page === 'checkout') checkout();
  else if (page === 'catalog') catalog(arg, number);
  else home();

  if (page === 'collections' || page === 'footer') {
    document.getElementById(page).scrollIntoView();
  } else {
    window.scrollTo(0, 0);
  }
}
document.querySelector('#cartButton').onclick=()=>location.hash='cart';document.querySelector('#search').onsubmit=e=>{e.preventDefault();location.hash='catalog/search:'+encodeURIComponent(e.target.querySelector('input').value)};window.addEventListener('hashchange',route);save();route();
