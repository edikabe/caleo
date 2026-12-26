// Vue commune au parcours guidé et aux réglages de la maquette. Affichage uniquement.
function caleoDiagram(diagram) {
  const garden = diagram.querySelector('.garden');
  garden.insertAdjacentHTML(
    'beforeend',
    `
    <span class="display"></span>
    <span class="inside">Caléo<span> sous le capot</span></span>
    <div class="link wifi"><span>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="2.5">
        <path d="M2 8q10-8 20 0M5.5 12q6.5-5 13 0M9 16q3-2.5 6 0M12 19.5v.1" />
        <path class="cut" d="M2 2l20 20" />
      </svg> Wi-Fi
    </span></div>
    <div class="link wire"><span>Câble</span></div>
    <span class="probe">?</span>
    <span class="packet"></span>`,
  );
  garden.insertAdjacentHTML(
    'afterend',
    `
    <div class="protocol">
      <span><strong>Protocole à l’étude.</strong> Nous cherchons encore quels messages envoyer à la pompe et comment lire ses réponses.</span>
    </div>
    <div class="devices">
      <p><strong>Téléphone</strong><span id="telephone"></span></p>
      <p><strong>Boîtier Caléo</strong><span id="consigne"></span></p>
      <p><strong>Pompe<span> à chaleur</span></strong><span id="mesure"></span></p>
    </div>`,
  );

  const packet = garden.querySelector('.packet');
  let animation;
  function travel(points, value) {
    if (!packet.animate || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    packet.textContent = value;
    animation = packet.animate(
      points.map((left, i) => ({ left: `${left}%`, opacity: i === 0 || i === points.length - 1 ? 0 : 1 })),
      { duration: points.length * 390, easing: 'ease-in-out' },
    );
  }

  return function draw({ target, water, unit = '°C', offline = false, reading = false, play = true }) {
    const value = reading ? water : target;
    diagram.classList.toggle('offline', offline);
    animation?.cancel();
    delete diagram.dataset.trip;
    if (offline) {
      // Dans l’exemple guidé, la mesure s’arrête au boîtier. La démo ne devine pas une mesure absente.
      if (water != null) travel([64.5, 60, 55, 50], `${water} ${unit}`);
    } else if (play) {
      diagram.dataset.trip = reading ? 'return' : 'out';
      // Positions dans jardin.svg : téléphone, pause au boîtier, connecteur.
      const route = [17, 26, 38, 46, 50, 55, 61, 64.5];
      travel(reading ? route.reverse() : route, `${value} ${unit}`);
    }
    garden.querySelector('.display').textContent = offline ? '—' : `${value}°`;
    diagram.querySelector('#telephone').textContent = offline
      ? 'Hors ligne'
      : `${reading ? 'Mesure' : 'Choix'} : ${value} ${unit}`;
    diagram.querySelector('#consigne').textContent = `Consigne : ${target} ${unit}`;
    diagram.querySelector('#mesure').textContent = water == null ? 'Indisponible' : `Eau : ${water} ${unit}`;
  };
}

(() => {
  const diagram = document.querySelector('#fonctionnement .schema');
  if (!diagram) return;
  const draw = caleoDiagram(diagram);
  const find = (selector) => diagram.querySelector(selector);
  const advance = find('.advance');
  const connection = find('.connection');
  const steps = [
    {
      title: find('h3').textContent,
      text: find('.walkthrough p').textContent,
      button: find('.advance span').textContent,
      arrow: find('.advance b').textContent,
    },
    {
      trip: 'out',
      title: 'La consigne passe à 28 °C',
      text: 'Dans cette simulation, Caléo reçoit votre demande en Wi-Fi et la transmet par câble à la pompe. La pompe reste responsable du chauffage et des sécurités.',
      button: 'Lire la mesure',
      arrow: '←',
    },
    {
      trip: 'return',
      title: 'L’eau est toujours à 26 °C',
      text: 'La pompe indique 26 °C au boîtier, qui transmet la mesure au téléphone. Les 28 °C sont l’objectif, pas la température actuelle de l’eau.',
      button: 'Recommencer',
      arrow: '↻',
    },
  ];
  let index = 0;
  let offline = false;
  function render(playTrip) {
    const step = steps[index];
    const target = index === 0 ? '27,5' : '28';
    draw({ target, water: '26', offline, reading: step.trip === 'return', play: playTrip && !!step.trip });
    let { title, text } = step;
    if (offline) {
      title = 'Le téléphone perd la liaison';
      text = `Le téléphone ne reçoit plus de mesure et ne peut plus régler la pompe. Le boîtier doit conserver la consigne de ${target} °C et poursuivre les échanges par câble.`;
    } else if (!playTrip) {
      title = 'Le téléphone retrouve le boîtier';
      text = `Vous pouvez à nouveau consulter les mesures et modifier les réglages. La consigne est toujours de ${target} °C. Aucune commande n’est renvoyée à la reconnexion.`;
    }
    find('h3').textContent = title;
    find('.walkthrough p').textContent = text;
    advance.disabled = offline;
    find('.advance span').textContent = offline ? 'Wi-Fi coupé' : step.button;
    find('.advance b').textContent = offline ? '' : step.arrow;
    connection.textContent = offline ? 'Rétablir le Wi-Fi' : 'Couper le Wi-Fi';
  }

  advance.addEventListener('click', () => {
    index = (index + 1) % steps.length;
    render(true);
  });
  connection.addEventListener('click', () => {
    offline = !offline;
    render(false);
  });
  draw({ target: '27,5', water: '26', play: false });
  find('.walkthrough p span').hidden = false;
  find('.schema-actions').hidden = false;
})();

// La carte, le menu, la FAQ et les liens déjà partagés ouvrent la même fenêtre.
(() => {
  const modal = document.querySelector('#schema-modal');
  if (!modal) return;
  const hash = '#fonctionnement';
  function syncModal() {
    if (location.hash === hash) {
      if (!modal.open) {
        modal.showModal();
        modal.scrollTop = 0;
      }
    } else if (modal.open) modal.close();
  }
  document.querySelectorAll(`a[href="${hash}"]`).forEach((link) => {
    link.addEventListener('click', (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      history.pushState({ schema: true }, '', hash);
      syncModal();
    });
  });
  modal.addEventListener('click', (event) => {
    if (event.target !== modal) return;
    const { left, right, top, bottom } = modal.getBoundingClientRect();
    if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom)
      modal.close();
  });
  modal.addEventListener('close', () => {
    if (location.hash !== hash) return;
    // Sur un lien direct, ne jamais renvoyer le visiteur sur le site précédent.
    if (history.state?.schema) history.back();
    else history.replaceState(null, '', location.href.split('#')[0]);
  });
  window.addEventListener('hashchange', syncModal);
  // Attendre que le navigateur ait traité l’ancre avant de donner le focus à la fenêtre.
  window.addEventListener('pageshow', () => requestAnimationFrame(syncModal));
})();
