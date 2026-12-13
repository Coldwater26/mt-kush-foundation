(() => {
  const root = document.getElementById('mk-grant-draft');
  const form = root.querySelector('#mk-application');
  const review = root.querySelector('#mk-review');
  const summary = root.querySelector('#mk-summary');
  const send = root.querySelector('#mk-preview-submit');
  const edit = root.querySelector('#mk-edit');
  const status = root.querySelector('#mk-submit-status');
  let sending = false;
  let accepted = false;
  let reference = '';
  const answers = () => [...new FormData(form)].filter(([key]) => !key.startsWith('_'));
  const focusReview = () => {
    review.scrollIntoView({ behavior: 'smooth', block: 'start' });
    root.querySelector('#mk-review-title').focus({ preventScroll: true });
  };
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (sending || accepted || !form.reportValidity()) return;
    reference ||= 'MKCF-' + crypto.randomUUID();
    summary.replaceChildren();
    for (const [name, value] of answers()) {
      const term = document.createElement('dt');
      const description = document.createElement('dd');
      term.textContent = name === 'email' ? 'Email address' : name;
      description.textContent = value === 'on' ? 'Confirmed' : String(value || 'Not provided');
      summary.append(term, description);
    }
    form.hidden = true;
    review.hidden = false;
    focusReview();
  });
  edit.addEventListener('click', () => {
    if (sending || accepted) return;
    review.hidden = true;
    form.hidden = false;
    form.querySelector('input:not([type="hidden"]):not([name="_honey"])').focus();
  });
  root.querySelector('#mk-download').addEventListener('click', () => {
    const text = ['Montana Kush Community Foundation grant application', 'Reference: ' + reference,
      accepted ? 'FormSubmit accepted this application for delivery.' : 'Delivery has not been confirmed.', '',
      ...answers().map(([key, value]) => key + ': ' + (value === 'on' ? 'Confirmed' : value))].join('\r\n\r\n');
    const url = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Montana-Kush-application.txt';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
  send.addEventListener('click', async () => {
    if (sending || accepted) return;
    if (!form.checkValidity()) {
      review.hidden = true;
      form.hidden = false;
      form.reportValidity();
      return;
    }
    if (form.elements.namedItem('_honey').value) return;
    sending = true;
    send.disabled = edit.disabled = true;
    send.textContent = 'Sending…';
    status.textContent = 'Sending your application. Please keep this page open.';
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 30000);
    try {
      const data = Object.fromEntries(new FormData(form));
      delete data._next;
      data['Application reference'] = reference;
      const response = await fetch('https://formsubmit.co/ajax/pepper@montanakush.org', {
        method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data), signal: controller.signal
      });
      const result = await response.json();
      if (!response.ok || !(result.success === true || result.success === 'true')) throw new Error('Not accepted');
      accepted = true;
      send.textContent = 'Application submitted';
      status.textContent = 'FormSubmit accepted your application for delivery to pepper@montanakush.org. Reference: ' + reference + '. Please save a copy below. This is not a grant award.';
    } catch {
      status.textContent = 'We could not confirm delivery. Your answers are still here. To avoid a duplicate, download your application and email it to pepper@montanakush.org with reference ' + reference + ', noting that online delivery was uncertain. You can also try submitting again.';
      send.textContent = 'Try submission again';
    } finally {
      clearTimeout(timeout);
      sending = false;
      send.disabled = edit.disabled = accepted;
    }
  });
})();
