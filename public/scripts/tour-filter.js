(function () {
  'use strict';

  // Mapping from FilterBar display labels to category slugs
  var LABEL_TO_SLUG = {
    'All': 'All',
    'Tours & Sightseeing': 'tours',
    'Culture & Local Experiences': 'experiences',
    'Activities & Adventures': 'activities',
    'Food & Culinary Experiences': 'culinary',
    'Workshops & Classes': 'crafted',
    'Retreats & Wellness': 'retreats',
    'Transfers & Private Transport': 'mobility',
    'In-Villa & Hotel Services': 'hospitality',
    'Nature & Landscapes': 'nature'
  };

  // Initial filter state
  var state = {
    category: 'All',
    where: '',
    when: '',
    what: '',
    who: ''
  };

  var grid = document.getElementById('tour-grid');
  if (!grid) return;

  var cards = grid.querySelectorAll('.TourCard');

  function readInputs() {
    var forms = document.querySelectorAll('form[aria-label="Search"]');
    if (forms.length === 0) return;
    var values = {};
    ['where', 'when', 'what', 'who'].forEach(function (key) {
      var input = null;
      forms.forEach(function (f) {
        var inp = f.querySelector('input[name="' + key + '"]');
        if (inp && (!input || input.value.trim().length === 0)) {
          input = inp;
        }
      });
      if (input) {
        values[key] = input.value.trim().toLowerCase();
      }
    });
    state.where = values.where || '';
    state.when = values.when || '';
    state.what = values.what || '';
    state.who = values.who || '';
  }

  function matches(card) {
    var searchable = card.dataset.search || '';
    var haystack = searchable.toLowerCase();

    // Category filter
    if (state.category !== 'All' && card.dataset.category !== state.category) {
      return false;
    }

    // Search term filters
    if (state.where && haystack.indexOf(state.where) === -1) return false;
    if (state.when && haystack.indexOf(state.when) === -1) return false;
    if (state.what && haystack.indexOf(state.what) === -1) return false;
    if (state.who && haystack.indexOf(state.who) === -1) return false;

    return true;
  }

  function render() {
    cards.forEach(function (card) {
      var show = matches(card);
      card.style.display = show ? '' : 'none';
    });
  }

  function setCategoryFromLabel(label) {
    var key = (label || 'All').trim();
    state.category = LABEL_TO_SLUG[key] || 'All';
    var filterBar = document.querySelector('[aria-label="tour filters"]');
    if (filterBar) {
      filterBar.querySelectorAll('button').forEach(function (b) {
        b.classList.toggle('font-semibold', b.textContent.trim() === key);
      });
    }
    render();
  }

  function initFilterBar() {
    var filterBar = document.querySelector('[aria-label="tour filters"]');
    if (!filterBar) return;
    filterBar.querySelectorAll('button').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        setCategoryFromLabel(btn.textContent.trim());
      });
    });
  }

  function initSearchForm() {
    var form = document.querySelector('form[aria-label="Search"]');
    if (!form) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      readInputs();
      render();
    });
  }

  function handleSearchFilters(event) {
    var detail = event.detail || {};
    state.where = (detail.where || '').toLowerCase();
    state.when = (detail.when || '').toLowerCase();
    state.what = (detail.what || '').toLowerCase();
    state.who = (detail.who || '').toLowerCase();
    render();
  }

  // Initialize on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      initFilterBar();
      initSearchForm();
      window.addEventListener('search-filters', handleSearchFilters);
      render();
    });
  } else {
    initFilterBar();
    initSearchForm();
    window.addEventListener('search-filters', handleSearchFilters);
    render();
  }
})();
