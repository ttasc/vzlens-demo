// Inline search: one input, local suggestions and filtered product grid.
(()=>{
 const form=$('#header-search'), input=$('#header-search-input'), results=$('#header-search-results'), clear=$('#search-clear');
 function hide(){results.hidden=true;input.setAttribute('aria-expanded','false');}
 function suggest(){const q=input.value.trim();clear.hidden=!input.value;if(!q){hide();return;} const matches=products.filter(p=>matchesSearch(p,q));
 results.innerHTML=`<div class="search-result-heading">${matches.length} sản phẩm phù hợp</div>`+(matches.length?matches.slice(0,5).map(p=>`<button type="button" class="search-result-item" data-product="${p.id}"><img src="${asset(p.img)}" alt=""><span><strong>${p.name}</strong><small>${p.brand} · ${money(p.price)}</small></span><span class="search-result-arrow" aria-hidden="true">→</span></button>`).join(''):'<p class="search-no-results">Không tìm thấy sản phẩm. Hãy thử tên hoặc thương hiệu khác.</p>')+`<button class="search-all-results" type="submit">Xem kết quả tìm kiếm →</button>`;
 results.hidden=false;input.setAttribute('aria-expanded','true');closeMega();}
 input.addEventListener('input',suggest);input.addEventListener('focus',suggest);
 clear.addEventListener('click',()=>{input.value='';hide();clear.hidden=true;input.focus();});
 form.addEventListener('submit',e=>{e.preventDefault();searchQuery=input.value.trim();filter='all';brandFilter=null;shadeFilter=null;showAll=true;renderProducts();hide();input.blur();closeMega();scrollProducts();});
 results.addEventListener('click',e=>{if(e.target.closest('[data-product]'))hide();});
 form.addEventListener('keydown',e=>{if(e.key==='Escape'){input.focus();hide();e.stopPropagation();}if(e.key==='ArrowDown'&&e.target===input&&!results.hidden){const first=results.querySelector('button');if(first){e.preventDefault();first.focus();}}});
 form.addEventListener('focusout',()=>setTimeout(()=>{if(!form.contains(document.activeElement))hide();},0));
 document.addEventListener('pointerdown',e=>{if(!form.contains(e.target))hide();});
})();
