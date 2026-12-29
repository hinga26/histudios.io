// Joins the waitlist without leaving the page, then draws the tick
(() => {
  const form = document.querySelector('form');
  const done = document.querySelector('.done');
  const button = form.querySelector('button');
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    button.disabled = true;
    button.textContent = 'One moment';
    try {
      const reply = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      const { status } = await reply.json();
      if (status !== 'success') throw 0;
      done.querySelector('.to').textContent = form.email.value;
      document.querySelector('.join').hidden = true;
      done.hidden = false;
      done.focus({ preventScroll: true });
      done.scrollIntoView({ block: 'center', behavior: 'smooth' });
    } catch {
      form.submit(); // the ordinary way, which ends on joined.html
    }
  });
})();
