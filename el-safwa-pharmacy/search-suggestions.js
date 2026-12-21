function catalogNameText(product) {
  return normAr([product.name, product.brand, SEARCH_BRANDS[product.brand] || ''].join(' '));
}

/* Shared catalog search text, including Arabic spellings and category names. */
function catalogSearchText(product) {
  return normAr([
    catalogNameText(product),
    CATMAP[product.cat] ? CATMAP[product.cat].name : '', SEARCH_CATS[product.cat] || '',
    product.desc || ''
  ].join(' '));
}

function catalogMatches(text, names, tokens) {
  return tokens.every(function (token) {
    return (token.length === 1 ? names : text).includes(token);
  });
}

(function () {
  'use strict';
  var form = document.querySelector('.nav-search');
  var input = form && form.querySelector('input[type="search"]');
  if (!input || typeof PRODUCTS === 'undefined') return;

  var popup = document.createElement('div');
  popup.className = 'search-suggestions';
  popup.hidden = true;
  var count = document.createElement('div');
  count.className = 'suggestion-count';
  count.setAttribute('role', 'status');
  var list = document.createElement('div');
  list.id = 'searchSuggestions';
  list.className = 'suggestion-list';
  list.setAttribute('role', 'listbox');
  list.setAttribute('aria-label', 'اقتراحات البحث');
  popup.append(count, list);
  form.appendChild(popup);

  input.setAttribute('role', 'combobox');
  input.setAttribute('aria-autocomplete', 'list');
  input.setAttribute('aria-controls', list.id);
  input.setAttribute('aria-expanded', 'false');
  var options = [];
  var active = -1;

  function close() {
    popup.hidden = true;
    input.setAttribute('aria-expanded', 'false');
    input.removeAttribute('aria-activedescendant');
    active = -1;
  }

  function select(index) {
    if (!options.length) return;
    active = (index + options.length) % options.length;
    options.forEach(function (option, i) {
      option.setAttribute('aria-selected', String(i === active));
    });
    input.setAttribute('aria-activedescendant', options[active].id);
    var optionBounds = options[active].getBoundingClientRect();
    var listBounds = list.getBoundingClientRect();
    if (optionBounds.top < listBounds.top) list.scrollTop -= listBounds.top - optionBounds.top;
    if (optionBounds.bottom > listBounds.bottom) list.scrollTop += optionBounds.bottom - listBounds.bottom;
  }

  function render() {
    var query = normAr(input.value.trim());
    var tokens = query.split(/\s+/).filter(Boolean);
    if (!tokens.length) { close(); return; }
    var matches = PRODUCTS.filter(function (product) {
      var text = catalogSearchText(product);
      return catalogMatches(text, catalogNameText(product), tokens);
    });
    matches.sort(function (a, b) {
      function rank(p) {
        var name = normAr(p.name), brand = normAr(p.brand);
        return name.startsWith(query) ? 0 : brand.startsWith(query) ? 1 :
          tokens.every(function (t) { return (name + ' ' + brand).includes(t); }) ? 2 : 3;
      }
      return rank(a) - rank(b);
    });

    list.replaceChildren();
    options = [];
    active = -1;
    input.removeAttribute('aria-activedescendant');
    count.textContent = matches.length ? 'نتائج البحث (' + matches.length + ')' : 'لا توجد نتائج مطابقة';
    matches.forEach(function (product, index) {
      var option = document.createElement('a');
      option.className = 'suggestion-option';
      option.id = 'searchSuggestion-' + index;
      option.href = 'product.html?p=' + encodeURIComponent(product.id);
      option.setAttribute('role', 'option');
      option.setAttribute('aria-selected', 'false');
      option.tabIndex = -1;
      var title = document.createElement('strong');
      title.textContent = product.name;
      var detail = document.createElement('span');
      detail.textContent = product.brand + ' · ' + (CATMAP[product.cat] ? CATMAP[product.cat].name : '');
      option.append(title, detail);
      option.addEventListener('pointerdown', function (event) { event.preventDefault(); });
      list.appendChild(option);
      options.push(option);
    });
    popup.hidden = false;
    input.setAttribute('aria-expanded', 'true');
    list.scrollTop = 0;
  }

  input.addEventListener('input', render);
  input.addEventListener('search', render);
  input.addEventListener('focus', render);
  input.addEventListener('keydown', function (event) {
    if (event.isComposing || popup.hidden) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopImmediatePropagation();
      close();
    } else if ((event.key === 'ArrowDown' || event.key === 'ArrowUp') && options.length) {
      event.preventDefault();
      select(active < 0 ? (event.key === 'ArrowDown' ? 0 : options.length - 1) :
        active + (event.key === 'ArrowDown' ? 1 : -1));
    } else if (event.key === 'Enter' && active >= 0) {
      event.preventDefault();
      options[active].click();
    }
  });
  form.addEventListener('submit', close);
  form.addEventListener('focusout', function (event) {
    if (!form.contains(event.relatedTarget)) close();
  });
  document.addEventListener('pointerdown', function (event) {
    if (!form.contains(event.target)) close();
  });
})();
