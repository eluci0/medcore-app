// src/academy/data.js

export const COURSE_UNITS = [
  { id: 'u1', code: 'Unidad I',    title: 'Generalidades y Planimetría',    topicsCount: 8,  summary: 'Posición anatómica, ejes, planos, osteología, artrología y miología general.' },
  { id: 'u2', code: 'Unidad II',   title: 'Osteología de Cabeza y Cuello',  topicsCount: 10, summary: 'Neurocráneo, viscerocráneo, fosas craneales, agujeros de la base y columna cervical.' },
  { id: 'u3', code: 'Unidad III',  title: 'Miembro Superior',               topicsCount: 12, summary: 'Cintura escapular, húmero, radio, cúbito, mano, plexo braquial e irrigación.' },
  { id: 'u4', code: 'Unidad IV',   title: 'Miembro Inferior',               topicsCount: 12, summary: 'Cintura pélvica, fémur, tibia, peroné, pie, complejo articular de rodilla y plexo lumbosacro.' },
  { id: 'u5', code: 'Unidad V',    title: 'Tórax y Pared Torácica',         topicsCount: 8,  summary: 'Esternón, costillas, vértebras torácicas, diafragma, mediastino y pleuras.' },
  { id: 'u6', code: 'Unidad VI',   title: 'Abdomen y Pelvis',               topicsCount: 8,  summary: 'Pared anterolateral, conducto inguinal, peritoneo y vísceras supramesocólicas.' },
  { id: 'u7', code: 'Unidad VII',  title: 'Sistema Cardiovascular',         topicsCount: 6,  summary: 'Configuración externa e interna del corazón, circulación coronaria y grandes vasos.' },
  { id: 'u8', code: 'Unidad VIII', title: 'Neuroanatomía Básica',           topicsCount: 6,  summary: 'Médula espinal, tronco encefálico, pares craneales y meninges.' }
];

export const SYLLABUS_TOPICS = [
  {
    id: 't-01',
    unitId: 'u1',
    unitLabel: 'Unidad I · Generalidades',
    title: 'Planimetría, Ejes y Términos de Relación',
    subtitle: 'Planos sagital, coronal y transversal; ejes perlaterales y longitudinales.',
    contentHtml: `
      <p>La <strong>posición anatómica estándar</strong> establece al individuo de pie, mirada al horizonte, miembros superiores adosados al tronco con las palmas hacia adelante (supinación) y pies juntos.</p>
      <table>
        <thead><tr><th>Plano</th><th>Divide el cuerpo en</th><th>Eje perpendicular</th></tr></thead>
        <tbody>
          <tr><td><strong>Sagital / Mediano</strong></td><td>Mitad derecha e izquierda</td><td>Eje transverso (perlateral)</td></tr>
          <tr><td><strong>Coronal / Frontal</strong></td><td>Porción anterior y posterior</td><td>Eje anteroposterior (sagital)</td></tr>
          <tr><td><strong>Transversal / Axial</strong></td><td>Porción superior e inferior</td><td>Eje longitudinal (craneocaudal)</td></tr>
        </tbody>
      </table>
    `
  },
  {
    id: 't-02',
    unitId: 'u2',
    unitLabel: 'Unidad II · Cabeza y Cuello',
    title: 'Agujeros de la Base del Cráneo y Contenido',
    subtitle: 'Fosas craneales anterior, media y posterior: paso de pares craneales y vasos.',
    contentHtml: `
      <p>La base interna del cráneo se organiza en tres pisos escalonados: <strong>fosa craneal anterior, media y posterior</strong>.</p>
      <ul>
        <li><strong>Lámina cribosa (Etmoides):</strong> Filetes del nervio olfatorio (I PC).</li>
        <li><strong>Conducto óptico (Esfenoides):</strong> Nervio óptico (II PC) y arteria oftálmica.</li>
        <li><strong>Fisura orbitaria superior:</strong> Nervios III, IV, V1 (oftálmico), VI y vena oftálmica superior.</li>
        <li><strong>Agujero redondo:</strong> Nervio maxilar (V2).</li>
        <li><strong>Agujero oval:</strong> Nervio mandibular (V3) y arteria meníngea accesoria.</li>
        <li><strong>Agujero espinoso:</strong> Arteria y vena meníngeas medias + ramo meníngeo de V3.</li>
        <li><strong>Agujero yugular (rasgado posterior):</strong> Nervios IX, X, XI y vena yugular interna.</li>
      </ul>
    `
  },
  {
    id: 't-03',
    unitId: 'u3',
    unitLabel: 'Unidad III · Miembro Superior',
    title: 'Hueso Radio, Cúbito y Articulación Radiocubital',
    subtitle: 'Epífisis proximal y distal, tuberosidad del radio, apófisis estiloides y pronosupinación.',
    contentHtml: `
      <p>El <strong>radio</strong> es el hueso lateral del antebrazo en posición anatómica. Su extremo proximal es menor que el distal, al revés que el cúbito.</p>
      <ul>
        <li><strong>Cabeza del radio:</strong> Se articula con el capítulo del húmero y con la escotadura radial del cúbito (ligamento anular).</li>
        <li><strong>Tuberosidad del radio:</strong> Inserción distal del tendón del músculo bíceps braquial (principal supinador).</li>
        <li><strong>Epífisis distal:</strong> Presenta la carilla articular carpiana (escafoides y semilunar), la escotadura cubital y la apófisis estiloides radial.</li>
      </ul>
    `
  },
  {
    id: 't-04',
    unitId: 'u4',
    unitLabel: 'Unidad IV · Miembro Inferior',
    title: 'Complejo Articular de la Rodilla: Meniscos y Cruzados',
    subtitle: 'Estabilizadores intraarticulares, ligamentos colaterales y tríada desgraciada.',
    contentHtml: `
      <p>La articulación de la rodilla es una <strong>sinovial gínglimo modificada</strong> compuesta por las articulaciones femorotibial y femororrotuliana.</p>
      <ul>
        <li><strong>Ligamento Cruzado Anterior (LCA):</strong> Se inserta en el área intercondílea anterior de la tibia y se dirige hacia arriba, atrás y lateral hasta el cóndilo femoral lateral. Evita el desplazamiento anterior de la tibia.</li>
        <li><strong>Ligamento Cruzado Posterior (LCP):</strong> Más resistente; evita el desplazamiento posterior de la tibia sobre el fémur.</li>
        <li><strong>Meniscos:</strong> El menisco medial tiene forma de <em>C</em> y está adherido al ligamento colateral tibial; el lateral tiene forma de <em>O</em> y es más móvil.</li>
      </ul>
    `
  },
  {
    id: 't-05',
    unitId: 'u5',
    unitLabel: 'Unidad V · Tórax',
    title: 'Diafragma Torácico e Hiatos Principales',
    subtitle: 'Inervación por el nervio frénico (C3-C5) y niveles vertebrales T8, T10 y T12.',
    contentHtml: `
      <p>El diafragma es el principal músculo inspiratorio, inervado motoramente por los <strong>nervios frénicos (C3, C4, C5)</strong>.</p>
      <table>
        <thead><tr><th>Abertura</th><th>Nivel Vertebral</th><th>Estructuras que la atraviesan</th></tr></thead>
        <tbody>
          <tr><td><strong>Foramen de la Vena Cava</strong></td><td>T8</td><td>Vena cava inferior y ramos del nervio frénico derecho</td></tr>
          <tr><td><strong>Hiato Esofágico</strong></td><td>T10</td><td>Esófago, troncos vagales anterior y posterior, vasos gástricos izquierdos</td></tr>
          <tr><td><strong>Hiato Aórtico</strong></td><td>T12</td><td>Arteria aorta descendente, conducto torácico y vena ácigos</td></tr>
        </tbody>
      </table>
    `
  },
  {
    id: 't-06',
    unitId: 'u7',
    unitLabel: 'Unidad VII · Cardiovascular',
    title: 'Configuración Interna del Corazón e Irrigación Coronaria',
    subtitle: 'Valvas auriculoventriculares, semilunares, nodo sinusal y dominancia coronaria.',
    contentHtml: `
      <p>El corazón posee cuatro cavidades y un esqueleto fibroso que aísla eléctricamente aurículas de ventrículos.</p>
      <ul>
        <li><strong>Arteria Coronaria Derecha (ACD):</strong> Irriga aurícula derecha, nodo SA (60%), nodo AV (80%) y ventrículo derecho.</li>
        <li><strong>Arteria Coronaria Izquierda (ACI):</strong> Se bifurca en interventricular anterior (descendente anterior) y circunfleja.</li>
      </ul>
    `
  }
];

export const RUBRIC_CRITERIA = [
  { id: 'p1', label: '1er Examen Parcial', weight: 25 },
  { id: 'p2', label: '2do Examen Parcial', weight: 25 },
  { id: 'p3', label: '3er Examen Parcial', weight: 25 },
  { id: 'lab', label: 'Laboratorio y Osteoteca', weight: 15 },
  { id: 'part', label: 'Quizzes y Participación', weight: 10 }
];

export const QUIZ_BANKS = [
  {
    id: 'bank-craneo',
    title: 'Osteología Craneal y Base',
    questions: [
      {
        q: '¿Qué estructura atraviesa el agujero espinoso del hueso esfenoides?',
        options: ['Nervio maxilar (V2)', 'Arteria meníngea media', 'Nervio mandibular (V3)', 'Arteria oftálmica'],
        answer: 1,
        explanation: 'El agujero espinoso (redondo menor) da paso a la arteria y vena meníngeas medias junto con el ramo meníngeo del nervio mandibular.'
      },
      {
        q: '¿Cuáles pares craneales emergen del cráneo a través del agujero yugular (rasgado posterior)?',
        options: ['III, IV y VI', 'VII y VIII', 'IX, X y XI', 'V1, V2 y V3'],
        answer: 2,
        explanation: 'Por el agujero yugular pasan los nervios glosofaríngeo (IX), vago (X) y accesorio (XI), además de la vena yugular interna.'
      },
      {
        q: '¿Qué estructura pasa por el conducto óptico junto con el nervio óptico (II)?',
        options: ['Vena oftálmica inferior', 'Arteria oftálmica', 'Nervio oculomotor (III)', 'Arteria central de la retina aislada'],
        answer: 1,
        explanation: 'El conducto óptico en el ala menor del esfenoides transmite el nervio óptico (II PC) y la arteria oftálmica.'
      }
    ]
  },
  {
    id: 'bank-miembros',
    title: 'Miembro Superior e Inferior',
    questions: [
      {
        q: '¿Dónde se inserta distalmente el tendón del músculo bíceps braquial?',
        options: ['Tuberosidad del cúbito', 'Apófisis coronoides', 'Tuberosidad del radio', 'Olécranon'],
        answer: 2,
        explanation: 'El bíceps braquial se inserta en la tuberosidad del radio, actuando como potente supinador y flexor del antebrazo.'
      },
      {
        q: '¿Cuál es la función principal del ligamento cruzado anterior (LCA) de la rodilla?',
        options: ['Evitar el desplazamiento posterior de la tibia', 'Evitar el desplazamiento anterior de la tibia respecto al fémur', 'Limitar la extensión de la cadera', 'Fijar el menisco lateral al peroné'],
        answer: 1,
        explanation: 'El LCA impide el deslizamiento anterior de la tibia bajo el fémur y limita la hiperextensión de la rodilla.'
      },
      {
        q: '¿Qué nervio discurre por el surco del nervio radial en la cara posterior de la diáfisis humeral?',
        options: ['Nervio mediano', 'Nervio cubital', 'Nervio radial', 'Nervio musculocutáneo'],
        answer: 2,
        explanation: 'El nervio radial y la arteria braquial profunda recorren el surco radial en la cara posterior del húmero.'
      }
    ]
  },
  {
    id: 'bank-torax',
    title: 'Tórax y Esplacnología',
    questions: [
      {
        q: '¿A qué nivel vertebral atraviesa el esófago el hiato esofágico del diafragma?',
        options: ['T8', 'T10', 'T12', 'L2'],
        answer: 1,
        explanation: 'Regla nemotécnica: Vena cava (8 letras = T8), Esófago (10 letras = T10), Hiato aórtico (12 letras = T12).'
      },
      {
        q: '¿De qué raíces espinales se origina el nervio frénico que inerva el diafragma?',
        options: ['C1 - C2', 'C3 - C5', 'C6 - T1', 'T2 - T4'],
        answer: 1,
        explanation: 'El nervio frénico nace principalmente de C4 con contribuciones de C3 y C5 ("C3, 4 y 5 mantienen el diafragma vivo").'
      }
    ]
  }
];

let activeUnitFilter = 'all';

export function initAcademyContent() {
  renderOverviewUnits();
  renderSyllabusFilters();
  renderSyllabusTopics();
  renderRubricCalculator();
  setupTopicModal();
}

function renderOverviewUnits() {
  const grid = document.getElementById('overview-units-grid');
  if (!grid) return;

  grid.innerHTML = COURSE_UNITS.map(u => `
    <article class="p-5 rounded-2xl bg-ivory dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 flex flex-col justify-between space-y-3">
      <div>
        <div class="flex items-center justify-between text-[11px] font-mono">
          <span class="font-bold text-uat-teal">${u.code}</span>
          <span class="text-slate-400">${u.topicsCount} temas</span>
        </div>
        <h3 class="text-base font-extrabold mt-1.5">${u.title}</h3>
        <p class="text-xs text-slate-600 dark:text-zinc-400 mt-1.5 leading-relaxed">${u.summary}</p>
      </div>
      <button type="button" data-jump-unit="${u.id}" class="text-left text-xs font-semibold text-uat-teal hover:underline">
        Explorar temas →
      </button>
    </article>
  `).join('');

  grid.querySelectorAll('[data-jump-unit]').forEach(btn => {
    btn.addEventListener('click', () => {
      activeUnitFilter = btn.dataset.jumpUnit;
      document.querySelector('[data-tab="syllabus"]')?.click();
      renderSyllabusFilters();
      renderSyllabusTopics();
    });
  });
}

function renderSyllabusFilters() {
  const container = document.getElementById('syllabus-unit-filters');
  if (!container) return;

  const pills = [{ id: 'all', code: 'Todas las Unidades' }, ...COURSE_UNITS];
  container.innerHTML = pills.map(p => `
    <button type="button" class="unit-pill px-3 py-1.5 rounded-xl border border-slate-200 dark:border-zinc-700 text-xs font-semibold transition"
      data-unit-id="${p.id}" aria-pressed="${String(activeUnitFilter === p.id)}">
      ${p.code}
    </button>
  `).join('');

  container.querySelectorAll('.unit-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      activeUnitFilter = btn.dataset.unitId;
      renderSyllabusFilters();
      renderSyllabusTopics();
    });
  });

  const searchInput = document.getElementById('syllabus-search');
  if (searchInput && !searchInput.dataset.bound) {
    searchInput.dataset.bound = 'true';
    searchInput.addEventListener('input', renderSyllabusTopics);
  }
}

function renderSyllabusTopics() {
  const list = document.getElementById('syllabus-topics-list');
  if (!list) return;

  const query = (document.getElementById('syllabus-search')?.value || '').toLowerCase().trim();
  const filtered = SYLLABUS_TOPICS.filter(t => {
    const matchesUnit = activeUnitFilter === 'all' || t.unitId === activeUnitFilter;
    const matchesText = !query || t.title.toLowerCase().includes(query) || t.subtitle.toLowerCase().includes(query);
    return matchesUnit && matchesText;
  });

  if (filtered.length === 0) {
    list.innerHTML = `<div class="col-span-full p-8 text-center text-xs text-slate-500 bg-white dark:bg-zinc-900 rounded-2xl border border-slate-200 dark:border-zinc-800">No se encontraron temas con ese filtro.</div>`;
    return;
  }

  list.innerHTML = filtered.map(topic => `
    <article class="bg-white dark:bg-zinc-900 p-5 rounded-2xl border border-slate-200 dark:border-zinc-800 flex flex-col justify-between gap-4 shadow-sm">
      <div>
        <span class="font-mono text-[11px] font-bold text-uat-teal uppercase">${topic.unitLabel}</span>
        <h3 class="text-base font-extrabold mt-1">${topic.title}</h3>
        <p class="text-xs text-slate-600 dark:text-zinc-400 mt-1 leading-relaxed">${topic.subtitle}</p>
      </div>
      <button type="button" data-open-topic="${topic.id}" class="self-start px-3.5 py-2 rounded-xl bg-obsidian text-white text-xs font-semibold hover:bg-neutral-800 transition">
        Abrir Ficha Clínica
      </button>
    </article>
  `).join('');

  list.querySelectorAll('[data-open-topic]').forEach(btn => {
    btn.addEventListener('click', () => openTopicModal(btn.dataset.openTopic));
  });
}

function openTopicModal(topicId) {
  const topic = SYLLABUS_TOPICS.find(t => t.id === topicId);
  const modal = document.getElementById('topic-detail-modal');
  if (!topic || !modal) return;

  document.getElementById('modal-topic-unit').textContent = topic.unitLabel;
  document.getElementById('modal-topic-title').textContent = topic.title;
  document.getElementById('modal-topic-body').innerHTML = topic.contentHtml;

  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function setupTopicModal() {
  const modal = document.getElementById('topic-detail-modal');
  const closeBtn = document.getElementById('btn-close-topic-modal');
  if (!modal || !closeBtn) return;

  closeBtn.addEventListener('click', () => {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  });
}

function renderRubricCalculator() {
  const container = document.getElementById('rubric-sliders-container');
  const scoreEl = document.getElementById('rubric-final-score');
  if (!container || !scoreEl) return;

  const values = Object.fromEntries(RUBRIC_CRITERIA.map(c => [c.id, 85]));

  function recalculate() {
    let total = 0;
    RUBRIC_CRITERIA.forEach(c => {
      total += (values[c.id] * c.weight) / 100;
    });
    scoreEl.textContent = total.toFixed(1);
  }

  container.innerHTML = RUBRIC_CRITERIA.map(c => `
    <div class="p-4 rounded-2xl bg-ivory dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 space-y-2">
      <div class="flex items-center justify-between text-xs font-bold">
        <span>${c.label} (${c.weight}%)</span>
        <span id="val-${c.id}" class="font-mono text-uat-teal">85 / 100</span>
      </div>
      <input type="range" min="0" max="100" value="85" data-rubric-id="${c.id}" class="w-full">
    </div>
  `).join('');

  container.querySelectorAll('input[type="range"]').forEach(slider => {
    slider.addEventListener('input', e => {
      const id = e.target.dataset.rubricId;
      values[id] = Number(e.target.value);
      document.getElementById(`val-${id}`).textContent = `${values[id]} / 100`;
      recalculate();
    });
  });

  recalculate();
}