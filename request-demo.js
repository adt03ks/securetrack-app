(() => {
  'use strict';
  const endpoint = 'https://gqmwfvezhhyukpvfbjsr.supabase.co/functions/v1/submit-demo-request';
  const sitekey = '0x4AAAAAAGboOkFA79uLkyRk';
  const $ = s => document.querySelector(s);
  const form = $('#demo-form'), stages = [...form.querySelectorAll('.stage')];
  const back = $('#back'), next = $('#next'), submit = $('#submit');
  let step = 0, widget, token = '', busy = false, complete = false;
  const labels = ['YOUR ORGANIZATION','YOUR PRIORITIES','YOUR CONTACT DETAILS'];
  const value = n => form.elements.namedItem(n).value.trim();
  const priorities = () => [...form.querySelectorAll('[name=priority]:checked')].map(x => x.value);
  function error(message = '') { $('#error').textContent = message; $('#error').hidden = !message; }
  function sync() { submit.disabled = busy || !token || complete; back.disabled = busy; next.disabled = busy; }
  function valid(i) { for (const el of stages[i].querySelectorAll('input,select,textarea')) { if (!el.checkValidity()) { el.reportValidity(); return false; } } return true; }
  function summary() {
    const box = $('#summary'); box.replaceChildren();
    for (const [k,v] of [['Organization',value('organization')],['Industry',value('industry')],['Areas of interest',priorities().join(', ') || 'Explore together'],['Timeline',value('timeline')]]) {
      const p = document.createElement('p'), b = document.createElement('strong'); b.textContent = k + ': '; p.append(b,document.createTextNode(v)); box.append(p);
    }
  }
  function verify() {
    if (widget !== undefined) return;
    if (!window.turnstile) { error('Visitor verification could not load. Refresh the page or check your browser settings.'); return; }
    try {
      widget = window.turnstile.render('#turnstile', {
        sitekey, action:'demo_request', theme:'dark', size:'flexible',
        callback: t => { token = t; error(); sync(); },
        'expired-callback': () => { token = ''; sync(); },
        'error-callback': () => { token = ''; sync(); error('Visitor verification failed. Please retry or refresh the page.'); }
      });
    } catch { error('Visitor verification could not start. Please refresh the page.'); }
  }
  function show(i, focus = true) {
    step = i; stages.forEach((s,n) => s.hidden = n !== i);
    back.hidden = i === 0; next.hidden = i === 2; submit.hidden = i !== 2;
    $('#step-label').textContent = `STEP 0${i+1} / 03 — ${labels[i]}`;
    $('#progress-fill').style.width = `${(i+1)/3*100}%`; error();
    if (i === 2) { summary(); verify(); } sync();
    if (focus) stages[i].querySelector('h2').focus();
  }
  next.addEventListener('click', () => { if (!busy && valid(step)) show(step+1); });
  back.addEventListener('click', () => { if (!busy) show(step-1); });
  form.addEventListener('submit', async e => {
    e.preventDefault(); if (busy || complete) return;
    if (step < 2) { if (valid(step)) show(step+1); return; }
    for (let i=0;i<3;i++) { if ([...stages[i].querySelectorAll('input,select,textarea')].some(x=>!x.checkValidity())) { show(i); valid(i); return; } }
    if (!token) { error('Please complete visitor verification.'); return; }
    const payload = Object.fromEntries(['organization','role','industry','size','locations','goals','timeline','name','email','phone','format','availability'].map(n=>[n,value(n)]));
    Object.assign(payload,{priorities:priorities(),consent:form.elements.namedItem('consent').checked,turnstileToken:token});
    busy = true; sync(); error(); submit.textContent = 'Submitting your request…'; form.setAttribute('aria-busy','true');
    const controls = [...form.querySelectorAll('input,select,textarea')]; controls.forEach(x=>x.disabled=true);
    try {
      const response = await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});
      const data = await response.json();
      if (!response.ok || data.success !== true || typeof data.reference !== 'string') {
        error(typeof data.error === 'string' ? data.error : 'Unable to confirm your request. Please contact our team before resubmitting.'); return;
      }
      complete = true; form.hidden = true; $('#step-label').textContent = 'REQUEST COMPLETE';
      $('#reference').textContent = data.reference;
      $('#email-status').textContent = data.confirmationSent === true ? 'Your confirmation email has been submitted for delivery. Please check your inbox.' : 'Your request is saved. Email confirmation could not be verified; please keep your reference number.';
      $('#result').hidden = false; $('#success-title').focus(); $('#result').scrollIntoView({block:'nearest'});
    } catch { error('We could not confirm the result. Your request may have been saved. Please contact our team before resubmitting.'); }
    finally {
      busy = false; form.removeAttribute('aria-busy'); submit.textContent = 'Submit my demo request →';
      controls.forEach(x=>x.disabled=false); token = '';
      if (!complete && widget !== undefined) { try { window.turnstile.reset(widget); } catch {} }
      sync();
    }
  });
  form.noValidate = true; show(0,false);
})();
