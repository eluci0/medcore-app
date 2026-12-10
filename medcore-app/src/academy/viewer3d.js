// src/academy/viewer3d.js

export function initAnatomy3D() {
  const viewport = document.getElementById('anatomy3d-viewport');
  const layersBox = document.getElementById('atlas3d-layers');
  const structureList = document.getElementById('atlas3d-structure-list');
  const titleHud = document.getElementById('hud3d-model-title');
  const hoverHud = document.getElementById('hud3d-hover-label');

  if (!viewport || !window.THREE) return;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x090d16);

  const camera = new THREE.PerspectiveCamera(
    42,
    Math.max(1, viewport.clientWidth) / Math.max(1, viewport.clientHeight),
    0.1,
    100
  );

  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setSize(viewport.clientWidth, viewport.clientHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  viewport.innerHTML = '';
  viewport.appendChild(renderer.domElement);

  // Iluminación anatómica
  scene.add(new THREE.AmbientLight(0xffffff, 0.65));
  const dirLight1 = new THREE.DirectionalLight(0xffffff, 0.9);
  dirLight1.position.set(5, 8, 6);
  scene.add(dirLight1);
  const dirLight2 = new THREE.DirectionalLight(0x93c5fd, 0.4);
  dirLight2.position.set(-5, -3, -4);
  scene.add(dirLight2);

  // Rejilla de referencia
  const grid = new THREE.GridHelper(8, 16, 0x1e293b, 0x0f172a);
  grid.position.y = -2.1;
  scene.add(grid);

  // Grupos por sistema
  const layerGroups = {
    huesos: new THREE.Group(),
    vascular: new THREE.Group(),
    nervioso: new THREE.Group()
  };

  const structures = [];

  function addStructure(groupKey, mesh, name, region) {
    mesh.userData = { name, region, groupKey };
    layerGroups[groupKey].add(mesh);
    structures.push({ mesh, name, region, groupKey });
  }

  // 1. Sistema Óseo (Complejo craneal y columna cervical esquemática)
  const boneMat = new THREE.MeshStandardMaterial({ color: 0xf1ece1, roughness: 0.45 });
  const cranium = new THREE.Mesh(new THREE.SphereGeometry(1.1, 32, 24), boneMat.clone());
  cranium.scale.set(0.85, 1.0, 1.15);
  cranium.position.set(0, 0.85, 0);
  addStructure('huesos', cranium, 'Neurocráneo (Frontal, Parietales, Occipital)', 'Osteología');

  const mandible = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.14, 16, 28, Math.PI), boneMat.clone());
  mandible.rotation.x = Math.PI * 0.65;
  mandible.position.set(0, 0.05, 0.42);
  addStructure('huesos', mandible, 'Mandíbula (Cuerpo y Ramas)', 'Viscerocráneo');

  for (let i = 0; i < 5; i++) {
    const vertebra = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.34, 0.22, 20), boneMat.clone());
    vertebra.position.set(0, -0.45 - i * 0.3, -0.25);
    addStructure('huesos', vertebra, `Vértebra Cervical C${i + 1}`, 'Columna Cervical');
  }

  // 2. Sistema Vascular (Carótidas y Yugulares)
  const arteryMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.35 });
  const veinMat = new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.35 });

  [-0.36, 0.36].forEach((xPos, idx) => {
    const side = idx === 0 ? 'Izquierda' : 'Derecha';
    const carotid = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.065, 2.2, 16), arteryMat.clone());
    carotid.position.set(xPos, -0.65, 0.12);
    addStructure('vascular', carotid, `Arteria Carótida Común ${side}`, 'Sistema Arterial');

    const jugular = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.085, 2.2, 16), veinMat.clone());
    jugular.position.set(xPos * 1.35, -0.65, 0.02);
    addStructure('vascular', jugular, `Vena Yugular Interna ${side}`, 'Sistema Venoso');
  });

  // 3. Sistema Nervioso (Médula espinal y nervios vagos)
  const nerveMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.3 });
  const spinalCord = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.09, 2.1, 16), nerveMat.clone());
  spinalCord.position.set(0, -0.7, -0.25);
  addStructure('nervioso', spinalCord, 'Médula Espinal Cervical', 'Sistema Nervioso Central');

  Object.values(layerGroups).forEach(g => scene.add(g));

  // Controles de Capas UI
  const layerMeta = [
    { key: 'huesos', label: 'Sistema Óseo', color: 'bg-amber-100' },
    { key: 'vascular', label: 'Sistema Vascular', color: 'bg-red-500' },
    { key: 'nervioso', label: 'Sistema Nervioso', color: 'bg-yellow-400' }
  ];

  if (layersBox) {
    layersBox.innerHTML = layerMeta.map(l => `
      <label class="flex items-center justify-between p-2.5 rounded-xl border border-slate-200 dark:border-zinc-800 cursor-pointer">
        <span class="flex items-center gap-2 font-semibold">
          <span class="w-2.5 h-2.5 rounded-full ${l.color}"></span>
          <span>${l.label}</span>
        </span>
        <input type="checkbox" checked data-layer-toggle="${l.key}" class="accent-teal-600">
      </label>
    `).join('');

    layersBox.querySelectorAll('[data-layer-toggle]').forEach(chk => {
      chk.addEventListener('change', e => {
        const key = e.target.dataset.layerToggle;
        if (layerGroups[key]) layerGroups[key].visible = e.target.checked;
      });
    });
  }

  // Directorio de Estructuras
  function renderDirectory() {
    if (!structureList) return;
    structureList.innerHTML = structures.map((s, i) => `
      <button type="button" data-focus-idx="${i}" class="w-full text-left px-2.5 py-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-zinc-800 truncate transition">
        <span class="font-semibold">${s.name}</span>
      </button>
    `).join('');

    structureList.querySelectorAll('[data-focus-idx]').forEach(btn => {
      btn.addEventListener('click', () => {
        const item = structures[Number(btn.dataset.focusIdx)];
        if (!item) return;
        structures.forEach(st => st.mesh.material?.emissive?.setHex(0x000000));
        item.mesh.material?.emissive?.setHex(0x0d7a7e);
        if (hoverHud) hoverHud.textContent = `${item.name} · (${item.region})`;
      });
    });
  }
  renderDirectory();

  // Órbita manual (rotación y zoom)
  const spherical = { theta: 0.45, phi: 1.35, radius: 5.2 };
  function updateCamera() {
    camera.position.x = spherical.radius * Math.sin(spherical.phi) * Math.sin(spherical.theta);
    camera.position.y = spherical.radius * Math.cos(spherical.phi);
    camera.position.z = spherical.radius * Math.sin(spherical.phi) * Math.cos(spherical.theta);
    camera.lookAt(0, 0, 0);
  }
  updateCamera();

  let isDragging = false;
  let lastPos = { x: 0, y: 0 };

  viewport.addEventListener('pointerdown', e => {
    isDragging = true;
    lastPos = { x: e.clientX, y: e.clientY };
  });
  window.addEventListener('pointerup', () => { isDragging = false; });
  window.addEventListener('pointermove', e => {
    if (!isDragging) return;
    spherical.theta -= (e.clientX - lastPos.x) * 0.008;
    spherical.phi = Math.max(0.25, Math.min(Math.PI - 0.25, spherical.phi - (e.clientY - lastPos.y) * 0.008));
    lastPos = { x: e.clientX, y: e.clientY };
    updateCamera();
  });

  viewport.addEventListener('wheel', e => {
    e.preventDefault();
    spherical.radius = Math.max(2.2, Math.min(11, spherical.radius + e.deltaY * 0.004));
    updateCamera();
  }, { passive: false });

  // Botón de pantalla completa
  document.getElementById('btn-expand-3d')?.addEventListener('click', () => {
    document.getElementById('atlas3d-wrapper')?.classList.toggle('atlas3d-expanded');
    setTimeout(() => {
      camera.aspect = viewport.clientWidth / Math.max(1, viewport.clientHeight);
      camera.updateProjectionMatrix();
      renderer.setSize(viewport.clientWidth, viewport.clientHeight);
    }, 50);
  });

  // Carga de archivos externos .GLB / .GLTF
  document.getElementById('input3d-glb')?.addEventListener('change', async e => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!window.THREE.GLTFLoader) {
      await new Promise((resolve, reject) => {
        const s = document.createElement('script');
        s.src = 'https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/loaders/GLTFLoader.js';
        s.onload = resolve;
        s.onerror = reject;
        document.head.appendChild(s);
      });
    }

    const url = URL.createObjectURL(file);
    const loader = new THREE.GLTFLoader();
    loader.load(url, gltf => {
      Object.values(layerGroups).forEach(g => scene.remove(g));
      structures.length = 0;

      const model = gltf.scene;
      const box = new THREE.Box3().setFromObject(model);
      const center = box.getCenter(new THREE.Vector3());
      const size = box.getSize(new THREE.Vector3());
      const scale = 3.2 / (Math.max(size.x, size.y, size.z) || 1);

      model.scale.setScalar(scale);
      model.position.sub(center.multiplyScalar(scale));
      scene.add(model);

      model.traverse(child => {
        if (child.isMesh) {
          structures.push({
            mesh: child,
            name: (child.name || 'Estructura .GLB').replace(/_/g, ' '),
            region: file.name,
            groupKey: 'huesos'
          });
        }
      });

      if (titleHud) titleHud.textContent = `Modelo Externo: ${file.name}`;
      if (hoverHud) hoverHud.textContent = `${structures.length} mallas cargadas`;
      renderDirectory();
      URL.revokeObjectURL(url);
    });
  });

  window.addEventListener('resize', () => {
    if (!viewport.clientWidth || !viewport.clientHeight) return;
    camera.aspect = viewport.clientWidth / viewport.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(viewport.clientWidth, viewport.clientHeight);
  });

  function renderLoop() {
    requestAnimationFrame(renderLoop);
    renderer.render(scene, camera);
  }
  renderLoop();
}