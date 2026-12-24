// Opening screen: a 3D gallery tunnel. Holding anywhere for three seconds
// speeds through it and hands over to the rest of the site.

const TUNNEL = {
    background: '#12050e',
    lineColor: '#ff8fb0',
    lineOpacity: 0.4,
    tileColor: '#ff3366',
    tilesPerSide: 4,
    width: 2,
    height: 1.8,
    segmentDepth: 1,
    segments: 15,
    speed: 2.4,        // units per second
    boostSpeed: 75,
    holdMs: 3000,
    autoStartMs: 15000,
    retryAutoStartMs: 10000
};

function startTunnel(frame, { photos, labelText, calm }, onDone) {
    const canvas = document.createElement('canvas');
    let renderer;
    try {
        renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    } catch {
        // three.js did not load, or the device has no WebGL.
        frame.replaceChildren();
        onDone();
        return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

    const label = document.createElement('button');
    label.type = 'button';
    label.className = 'tunnel-label';
    label.textContent = labelText;
    frame.replaceChildren(canvas, label);

    const world = buildTunnel(photos);
    const listeners = new AbortController();
    const { signal } = listeners;

    let started = false;
    let pressedAt = null;
    let autoStart = setTimeout(start, TUNNEL.autoStartMs);

    function start() {
        if (started) return;
        started = true;
        clearTimeout(autoStart);
        label.style.opacity = 0;
        setTimeout(() => { frame.style.opacity = 0; }, 1500);
        setTimeout(() => {
            cleanUp();
            onDone();
        }, 2500);
    }

    function press() {
        if (started) return;
        pressedAt = performance.now();
        clearTimeout(autoStart);
        label.classList.add('held');
        updateCountdown();
    }

    function updateCountdown() {
        const left = TUNNEL.holdMs - (performance.now() - pressedAt);
        label.textContent = `Keep holding... ${Math.max(1, Math.ceil(left / 1000))}`;
    }

    function release() {
        if (started || pressedAt === null) return;
        pressedAt = null;
        label.classList.remove('held');
        label.textContent = labelText;
        autoStart = setTimeout(start, TUNNEL.retryAutoStartMs);
    }

    frame.addEventListener('pointerdown', (e) => {
        if (!e.isPrimary || e.button !== 0) return;
        frame.setPointerCapture(e.pointerId);
        press();
    }, { signal });
    // Fires after pointerup and pointercancel, and only for the finger that is holding.
    frame.addEventListener('lostpointercapture', release, { signal });
    window.addEventListener('blur', release, { signal });
    // A long press would otherwise open the context menu and cancel the hold.
    frame.addEventListener('contextmenu', (e) => e.preventDefault(), { signal });

    window.addEventListener('keydown', (e) => {
        if (e.key !== 'Enter' && e.key !== ' ') return;
        e.preventDefault();
        start();
    }, { signal });
    // The label ignores the pointer, so a click on it comes from assistive technology.
    label.addEventListener('click', start, { signal });

    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
        frame.style.cursor = 'none';
        frame.addEventListener('pointermove', (e) => {
            label.style.left = `${e.clientX}px`;
            label.style.top = `${e.clientY}px`;
        }, { signal });
    }

    function resize() {
        const width = Math.max(1, frame.clientWidth);
        const height = Math.max(1, frame.clientHeight);
        world.camera.aspect = width / height;
        world.camera.updateProjectionMatrix();
        renderer.setSize(width, height, false);
    }
    window.addEventListener('resize', resize, { signal });
    resize();

    let raf = requestAnimationFrame(animate);
    let last = null;

    function animate(now) {
        raf = requestAnimationFrame(animate);
        const dt = last === null ? 1 / 60 : Math.min((now - last) / 1000, 0.1);
        last = now;

        if (pressedAt !== null && !started) {
            updateCountdown();
            if (performance.now() - pressedAt >= TUNNEL.holdMs) start();
        }

        const boosting = (started || pressedAt !== null) && !calm;
        world.advance(dt, boosting ? TUNNEL.boostSpeed : TUNNEL.speed * (calm ? 0.25 : 1));
        renderer.render(world.scene, world.camera);
    }

    function cleanUp() {
        cancelAnimationFrame(raf);
        listeners.abort();
        world.dispose();
        renderer.dispose();
        frame.replaceChildren();
    }
}

function buildTunnel(photos) {
    const { width, height, segmentDepth: depth, segments: count, tilesPerSide: tiles } = TUNNEL;
    const halfW = width / 2;
    const halfH = height / 2;
    const tileW = width / tiles;
    const tileH = height / tiles;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(TUNNEL.background);
    scene.fog = new THREE.Fog(TUNNEL.background, 0, count * depth * 0.95);
    const camera = new THREE.PerspectiveCamera(45, 1, 1, 1000);

    const line = (x, y, z) => new THREE.TubeGeometry(
        new THREE.LineCurve3(new THREE.Vector3(), new THREE.Vector3(x, y, z)), 1, 0.003, 8
    );
    const lineX = line(width, 0, 0);
    const lineY = line(0, height, 0);
    const lineZ = line(0, 0, -depth);
    const floorTile = new THREE.PlaneGeometry(tileW, depth);
    const wallTile = new THREE.PlaneGeometry(depth, tileH);

    const lineMaterial = new THREE.MeshBasicMaterial({
        color: TUNNEL.lineColor, transparent: true, opacity: TUNNEL.lineOpacity
    });
    const plainMaterial = new THREE.MeshBasicMaterial({ color: TUNNEL.tileColor, side: THREE.DoubleSide });

    let disposed = false;
    const fadingIn = new Set();
    const loader = new THREE.TextureLoader();
    const photoMaterials = photos.map((url) => {
        const material = new THREE.MeshBasicMaterial({
            // Brighter than white, so photos stay visible through the fog.
            color: new THREE.Color(1.5, 1.5, 1.5),
            transparent: true, opacity: 0, side: THREE.DoubleSide
        });
        loader.load(url, (texture) => {
            if (disposed) {
                texture.dispose();
                return;
            }
            texture.minFilter = THREE.LinearFilter;
            texture.generateMipmaps = false;
            material.map = texture;
            material.needsUpdate = true;
            fadingIn.add(material);
        });
        return material;
    });

    // Every other segment stays empty so the tunnel doesn't feel crowded.
    let decorated = 0;
    function decorate(segment) {
        const empty = decorated++ % 2 === 1;
        for (const tile of segment.userData.tiles) {
            tile.visible = !empty && Math.random() < 0.5;
            if (!tile.visible) continue;
            const usePhoto = photoMaterials.length > 0 && Math.random() < 0.4;
            tile.material = usePhoto
                ? photoMaterials[Math.floor(Math.random() * photoMaterials.length)]
                : plainMaterial;
        }
    }

    function createSegment(z) {
        const segment = new THREE.Group();
        segment.position.z = z;
        segment.userData.tiles = [];

        const addLine = (geometry, x, y) => {
            const mesh = new THREE.Mesh(geometry, lineMaterial);
            mesh.position.set(x, y, 0);
            segment.add(mesh);
        };
        const addTile = (geometry, x, y, rotX, rotY) => {
            const mesh = new THREE.Mesh(geometry, plainMaterial);
            mesh.position.set(x, y, -depth / 2);
            mesh.rotation.set(rotX, rotY, 0);
            segment.add(mesh);
            segment.userData.tiles.push(mesh);
        };

        for (let i = 0; i <= tiles; i++) {
            addLine(lineZ, -halfW + i * tileW, -halfH);
            addLine(lineZ, -halfW + i * tileW, halfH);
        }
        for (let i = 1; i < tiles; i++) {
            addLine(lineZ, -halfW, -halfH + i * tileH);
            addLine(lineZ, halfW, -halfH + i * tileH);
        }
        addLine(lineX, -halfW, -halfH);
        addLine(lineX, -halfW, halfH);
        addLine(lineY, -halfW, -halfH);
        addLine(lineY, halfW, -halfH);

        for (let i = 0; i < tiles; i++) {
            const x = -halfW + (i + 0.5) * tileW;
            const y = -halfH + (i + 0.5) * tileH;
            addTile(floorTile, x, -halfH, -Math.PI / 2, 0);
            addTile(floorTile, x, halfH, Math.PI / 2, 0);
            addTile(wallTile, -halfW, y, 0, Math.PI / 2);
            addTile(wallTile, halfW, y, 0, -Math.PI / 2);
        }

        decorate(segment);
        scene.add(segment);
        return segment;
    }

    const segments = Array.from({ length: count }, (_, i) => createSegment(-i * depth));
    let target = 0;

    return {
        scene,
        camera,

        advance(dt, speed) {
            target -= speed * dt;
            // The camera closes 10% of the gap every 1/60 s, whatever the refresh rate.
            camera.position.z += (target - camera.position.z) * (1 - Math.pow(0.9, dt * 60));

            for (const segment of segments) {
                while (segment.position.z > camera.position.z + depth) {
                    segment.position.z -= count * depth;
                    decorate(segment);
                }
            }
            for (const material of fadingIn) {
                material.opacity = Math.min(1, material.opacity + dt);
                if (material.opacity === 1) fadingIn.delete(material);
            }
        },

        dispose() {
            disposed = true;
            for (const geometry of [lineX, lineY, lineZ, floorTile, wallTile]) geometry.dispose();
            for (const material of [lineMaterial, plainMaterial, ...photoMaterials]) {
                if (material.map) material.map.dispose();
                material.dispose();
            }
        }
    };
}
