// formulario.js — navegación por bloques (uno a la vez) + envío por correo

document.addEventListener('DOMContentLoaded', () => {
  const steps = Array.from(document.querySelectorAll('.step'));
  const total = steps.length;
  let current = 0;

  // ---- Barra de "resortes" en el header: un resorte por bloque ----
  const rail = document.getElementById('springs');
  steps.forEach((_, i) => {
    const coil = document.createElement('div');
    coil.className = 'coil';
    coil.style.height = (10 + (i % 4) * 4) + 'px';
    rail.appendChild(coil);
  });
  const coils = rail.querySelectorAll('.coil');

  // ---- Barra de navegación inferior ----
  const nav = document.createElement('div');
  nav.className = 'stepnav';
  nav.innerHTML = `
    <button type="button" class="btn-prev" id="prevBtn">Atrás</button>
    <span class="stepnav-info" id="stepInfo"></span>
    <button type="button" class="btn-next" id="nextBtn">Siguiente</button>
  `;
  const form = document.getElementById('studioForm');
  form.appendChild(nav);

  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const stepInfo = document.getElementById('stepInfo');

  function showStep(i){
    steps.forEach((s, idx) => s.classList.toggle('active', idx === i));
    coils.forEach((c, idx) => c.classList.toggle('done', idx <= i));
    prevBtn.disabled = (i === 0);

    const isLast = (i === total - 1);
    nextBtn.textContent = isLast ? 'Enviar carpeta por correo' : 'Siguiente';
    nextBtn.className = isLast ? 'btn-submit' : 'btn-next';
    nextBtn.type = isLast ? 'submit' : 'button';

    stepInfo.textContent = `Bloque ${i + 1} de ${total}`;
    window.scrollTo({ top: form.offsetTop - 20, behavior: 'smooth' });
  }

  prevBtn.addEventListener('click', () => {
    if (current > 0) { current--; showStep(current); }
  });

  nextBtn.addEventListener('click', () => {
    // Si es el botón "Siguiente" (no el de submit), avanzamos de bloque
    if (nextBtn.type !== 'submit' && current < total - 1) {
      current++;
      showStep(current);
    }
    // Si es el último bloque, nextBtn.type === 'submit' y el propio
    // submit del <form> se encarga de disparar el envío.
  });

  showStep(current);

  // ---- Envío por correo (FormSubmit) vía AJAX ----
  const statusMsg = document.getElementById('statusMsg');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    nextBtn.disabled = true;
    nextBtn.textContent = 'Enviando…';
    statusMsg.className = 'status';
    statusMsg.textContent = '';
    try {
      const formData = new FormData(form);
      const res = await fetch(form.action, {
        method: 'POST',
        body: formData,
        headers: { 'Accept': 'application/json' }
      });
      if (res.ok) {
        statusMsg.className = 'status ok';
        statusMsg.textContent = '¡Listo! La carpeta fue enviada por correo.';
        nextBtn.textContent = 'Enviada ✓';
      } else {
        throw new Error('Respuesta no OK');
      }
    } catch (err) {
      statusMsg.className = 'status err';
      statusMsg.textContent = 'No se pudo enviar automáticamente. Si es el primer envío, revisá que el correo gptrainner57@gmail.com haya confirmado la activación de FormSubmit (llega un mail para confirmar la primera vez).';
      nextBtn.disabled = false;
      nextBtn.textContent = 'Reintentar envío';
    }
  });
});