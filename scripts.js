// scripts.js - UX helpers: smooth scroll, collapse navbar, scrollspy, and accessible form validation/feedback
(function(){
  'use strict'

  // Smooth scroll for internal links (adjust for offset)
  const OFFSET = 72; // matches data-bs-offset
  document.querySelectorAll('a[href^="#"]').forEach(link=>{
    link.addEventListener('click', function(e){
      const targetId = this.getAttribute('href');
      if(!targetId || targetId === '#') return;
      const el = document.querySelector(targetId);
      if(!el) return;
      e.preventDefault();
      const rect = el.getBoundingClientRect();
      const top = window.pageYOffset + rect.top - OFFSET;
      window.scrollTo({top,behavior:'smooth'});

      // collapse navbar if open (mobile)
      const navbarToggler = document.querySelector('.navbar-toggler');
      const navbarCollapse = document.querySelector('.navbar-collapse');
      if(navbarToggler && getComputedStyle(navbarToggler).display !== 'none' && navbarCollapse && navbarCollapse.classList.contains('show')){
        const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse) || new bootstrap.Collapse(navbarCollapse);
        bsCollapse.hide();
      }
    });
  });

  // Initialize scrollspy programmatically
  try{
    bootstrap.ScrollSpy.getOrCreateInstance(document.body, { target: document.querySelector('.navbar-collapse') });
  }catch(e){ /* ignore */ }

  // --- Form validation & accessible feedback ---
  function setInvalid(el, msg){
    el.classList.add('is-invalid');
    let feedback = el.nextElementSibling;
    if(!feedback || !feedback.classList.contains('invalid-feedback')){
      feedback = document.createElement('div');
      feedback.className = 'invalid-feedback';
      el.parentNode.insertBefore(feedback, el.nextSibling);
    }
    feedback.textContent = msg;
  }

  function clearInvalid(el){
    el.classList.remove('is-invalid');
    const feedback = el.nextElementSibling;
    if(feedback && feedback.classList.contains('invalid-feedback')) feedback.textContent = '';
  }

  document.querySelectorAll('form[aria-label]').forEach(form =>{
    // remove invalid state on input
    form.querySelectorAll('input,textarea,select').forEach(inp=>{
      inp.addEventListener('input', ()=> clearInvalid(inp));
    });

    form.addEventListener('submit', function(e){
      e.preventDefault();
      let valid = true;
      const name = form.querySelector('[id=name]');
      const email = form.querySelector('[id=email]');

      // Clear previous invalids
      form.querySelectorAll('.is-invalid').forEach(el=> clearInvalid(el));

      if(name && !name.value.trim()){
        setInvalid(name, 'Veuillez indiquer votre nom.');
        valid = false;
      }

      if(email){
        const re = /^\S+@\S+\.\S+$/;
        if(!re.test(email.value.trim())){
          setInvalid(email, 'Veuillez saisir une adresse email valide.');
          valid = false;
        }
      }

      if(!valid){
        const firstInvalid = form.querySelector('.is-invalid');
        if(firstInvalid) firstInvalid.focus();
        return;
      }

      // Show accessible success message
      const alert = form.parentElement.querySelector('#contactAlert');
      if(alert){
        alert.textContent = 'Merci ! Votre message a bien été envoyé.';
        alert.classList.remove('visually-hidden');
        alert.setAttribute('aria-hidden','false');
        alert.tabIndex = -1;
        alert.focus();
      }

      form.reset();
    });
  });

  // Populate menu modal dynamically
  const menuModalEl = document.getElementById('menuModal');
  if(menuModalEl){
    menuModalEl.addEventListener('show.bs.modal', function (event) {
      const button = event.relatedTarget;
      const title = button.getAttribute('data-title');
      const desc = button.getAttribute('data-desc');
      const price = button.getAttribute('data-price');
      menuModalEl.querySelector('#menuModalLabel').textContent = title;
      menuModalEl.querySelector('#menuModalDesc').textContent = desc;
      menuModalEl.querySelector('#menuModalPrice').textContent = price;
    });
  }

  // Populate destination modal dynamically
  const destModalEl = document.getElementById('destModal');
  if(destModalEl){
    destModalEl.addEventListener('show.bs.modal', function (event) {
      const button = event.relatedTarget;
      const title = button.getAttribute('data-title');
      const desc = button.getAttribute('data-desc');
      const img = button.getAttribute('data-img');
      destModalEl.querySelector('#destModalLabel').textContent = title;
      const imgEl = destModalEl.querySelector('#destModalImg');
      if(imgEl){ imgEl.src = img; imgEl.alt = title; }
      destModalEl.querySelector('#destModalDesc').textContent = desc;
    });
  }

})();