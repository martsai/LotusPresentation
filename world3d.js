(function () {
  // ============================================================================
  // UNIFIED 1:1 METRIC 3D WORLD (SHARED SEAMLESSLY BY SLIDE 2 & SLIDE 3!)
  // ============================================================================

  const LOTUS_CENTER = new THREE.Vector3(384, 0.5, -546);
  const LOTUS_YAW = -0.496; // Aligns -X (70m Front) directly onto Phahonyothin Rd & BTS!
  const Y_AXIS = new THREE.Vector3(0, 1, 0);

  const SLIDE2_PRESETS = {
    exterior: {
      localTheta: -0.78,
      phi: 1.08,
      radius: 214,
      localTarget: [-14, 7, 2],
      cutaway: false
    },
    floor2: {
      localTheta: 0.0,
      phi: 0.16,
      radius: 198,
      localTarget: [0, 6, 1],
      cutaway: true
    },
    fresh: {
      localTheta: -0.06,
      phi: 0.56,
      radius: 62,
      localTarget: [2.5, 6.2, 18.2],
      cutaway: true
    },
    bakery: {
      localTheta: -0.22,
      phi: 0.65,
      radius: 36,
      localTarget: [-13.0, 6.2, 19.0],
      cutaway: true
    },
    produce: {
      localTheta: -0.1,
      phi: 0.64,
      radius: 34,
      localTarget: [-7.4, 6.2, 17.8],
      cutaway: true
    },
    meat: {
      localTheta: 0.08,
      phi: 0.64,
      radius: 34,
      localTarget: [-0.2, 6.2, 18.2],
      cutaway: true
    },
    seafood: {
      localTheta: 0.14,
      phi: 0.64,
      radius: 36,
      localTarget: [8.8, 6.2, 18.0],
      cutaway: true
    },
    coldroom: {
      localTheta: 0.0,
      phi: 0.42,
      radius: 106,
      localTarget: [4.5, 6.0, 26.5],
      cutaway: true
    }
  };

  const SLIDE3_PRESETS = {
    route: {
      theta: -0.2,
      phi: 0.74,
      radius: 2220,
      target: [425, 10, -15]
    },
    central: {
      theta: -0.22,
      phi: 0.62,
      radius: 680,
      target: [75, 14, -365]
    },
    bigc: {
      theta: -0.18,
      phi: 0.66,
      radius: 530,
      target: [888, 10, 355]
    },
    interchange: {
      theta: -0.24,
      phi: 0.66,
      radius: 680,
      target: [-70, 12, -80]
    },
    satellite: {
      theta: 0.0,
      phi: 0.12,
      radius: 2380,
      target: [410, 0, -20]
    }
  };

  function localToWorld(lx, ly, lz) {
    return new THREE.Vector3(lx, ly, lz).applyAxisAngle(Y_AXIS, LOTUS_YAW).add(LOTUS_CENTER);
  }

  // --- Procedural Architectural & Road Textures ---
  function makeFloorGridTexture() {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext("2d");

    ctx.fillStyle = "#f3f6f7";
    ctx.fillRect(0, 0, 512, 512);

    ctx.strokeStyle = "#e2eaec";
    ctx.lineWidth = 1;
    for (let i = 1; i < 10; i++) {
      const p = (i * 512) / 10;
      ctx.beginPath();
      ctx.moveTo(p, 0);
      ctx.lineTo(p, 512);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, p);
      ctx.lineTo(512, p);
      ctx.stroke();
    }

    ctx.strokeStyle = "#c3d0d4";
    ctx.lineWidth = 3;
    ctx.strokeRect(0, 0, 512, 512);

    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(12, 7);
    tex.anisotropy = 4;
    return tex;
  }

  function makeLotusFacadeTexture() {
    const canvas = document.createElement("canvas");
    canvas.width = 1024;
    canvas.height = 384;
    const ctx = canvas.getContext("2d");

    ctx.fillStyle = "#00b4a9";
    ctx.fillRect(0, 0, 1024, 384);

    ctx.font = '800 195px "Plus Jakarta Sans", Arial, sans-serif';
    ctx.textBaseline = "middle";
    const w1 = ctx.measureText("Lotus").width;
    const w2 = ctx.measureText("’s").width;
    const sx = (1024 - (w1 + w2)) / 2;

    ctx.fillStyle = "#ffffff";
    ctx.fillText("Lotus", sx, 384 * 0.54);
    ctx.fillStyle = "#ffd100";
    ctx.fillText("’s", sx + w1, 384 * 0.54);

    ctx.font = '600 34px "Prompt", Tahoma, sans-serif';
    ctx.fillStyle = "#ffffff";
    ctx.fillText("โลตัส", sx + w1 + w2 - 86, 384 * 0.24);

    const tex = new THREE.CanvasTexture(canvas);
    tex.anisotropy = 4;
    return tex;
  }

  function makeTenantBaysTexture() {
    const canvas = document.createElement("canvas");
    canvas.width = 1024;
    canvas.height = 512;
    const ctx = canvas.getContext("2d");

    ctx.fillStyle = "#f1f5f6";
    ctx.fillRect(0, 0, 1024, 512);

    ctx.fillStyle = "#dce4e7";
    for (let i = 0; i <= 5; i++) {
      ctx.fillRect(i * 200, 0, 14, 512);
    }

    ctx.fillStyle = "#94a3b8";
    ctx.fillRect(36, 95, 138, 120);

    const signs = [
      { col: 1, row: 0, bg: "#5b8fa8", fg: "#fff", text: "HOME" },
      { col: 2, row: 0, bg: "#e8989a", fg: "#fff", text: "8" },
      { col: 3, row: 0, bg: "#29b6b0", fg: "#fff", text: "W" },
      { col: 4, row: 0, bg: "#3a3532", fg: "#ffd100", text: "CAFE" },
      { col: 1, row: 1, bg: "#f59e0b", fg: "#3b1d06", text: "THAI" },
      { col: 2, row: 1, bg: "#1e3a8a", fg: "#fff", text: "Fuji" },
      { col: 3, row: 1, bg: "#f8fafc", fg: "#dc2626", text: "M&G" }
    ];

    signs.forEach((s) => {
      const bx = s.col * 200 + 38;
      const by = s.row === 0 ? 90 : 265;
      ctx.fillStyle = s.bg;
      ctx.fillRect(bx, by, 132, 132);
      ctx.fillStyle = s.fg;
      ctx.font = '800 34px "Plus Jakarta Sans", Arial, sans-serif';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(s.text, bx + 66, by + 68);
    });

    const tex = new THREE.CanvasTexture(canvas);
    tex.anisotropy = 4;
    return tex;
  }

  function makeMrDiyTexture() {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 256;
    const ctx = canvas.getContext("2d");

    ctx.fillStyle = "#facc15";
    ctx.fillRect(0, 0, 512, 256);
    ctx.strokeStyle = "#ca8a04";
    ctx.lineWidth = 8;
    ctx.strokeRect(6, 6, 500, 244);

    ctx.fillStyle = "#b91c1c";
    ctx.font = '800 62px "Plus Jakarta Sans", Arial, sans-serif';
    ctx.textAlign = "center";
    ctx.fillText("MR.D.I.Y.", 270, 95);

    ctx.fillStyle = "#1c1917";
    ctx.font = '700 68px "Prompt", Tahoma, sans-serif';
    ctx.fillText("ชั้น 3", 270, 195);

    const tex = new THREE.CanvasTexture(canvas);
    tex.anisotropy = 4;
    return tex;
  }

  function makePylonTexture(tallHighway) {
    const canvas = document.createElement("canvas");
    canvas.width = 320;
    canvas.height = tallHighway ? 220 : 640;
    const ctx = canvas.getContext("2d");

    ctx.fillStyle = "#00b4a9";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.textAlign = "center";
    if (tallHighway) {
      ctx.font = '800 84px "Plus Jakarta Sans", Arial, sans-serif';
      ctx.fillStyle = "#ffffff";
      ctx.fillText("Lotus", 132, 135);
      ctx.fillStyle = "#ffd100";
      ctx.fillText("’s", 268, 135);
    } else {
      ctx.font = '800 66px "Plus Jakarta Sans", Arial, sans-serif';
      ctx.fillStyle = "#ffffff";
      ctx.fillText("Lotus’s", 160, 120);
      ctx.font = '600 44px "Prompt", Tahoma, sans-serif';
      ctx.fillStyle = "#e6fffe";
      ctx.fillText("ลาดพร้าว", 160, 245);
      ctx.fillStyle = "rgba(0,0,0,0.16)";
      ctx.fillRect(28, 340, 264, 185);
      ctx.font = '700 42px "Plus Jakarta Sans", Arial, sans-serif';
      ctx.fillStyle = "#ffd100";
      ctx.fillText("08:00-22:00", 160, 450);
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.anisotropy = 4;
    return tex;
  }

  function makeSolarRoofTexture() {
    const canvas = document.createElement("canvas");
    canvas.width = 1200;
    canvas.height = 700;
    const ctx = canvas.getContext("2d");

    ctx.fillStyle = "#dde5e7";
    ctx.fillRect(0, 0, 1200, 700);

    ctx.strokeStyle = "#cfd8db";
    ctx.lineWidth = 1;
    for (let x = 0; x < 1200; x += 6) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 700);
      ctx.stroke();
    }

    for (let x = 110; x < 1090; x += 24) {
      ctx.fillStyle = "#1e293b";
      ctx.fillRect(x, 75, 16, 255);
      ctx.fillRect(x, 365, 16, 260);
      ctx.fillStyle = "#284166";
      ctx.fillRect(x + 2, 80, 12, 120);
      ctx.fillRect(x + 2, 370, 12, 124);
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.anisotropy = 4;
    return tex;
  }

  function makeRoomFloorBadgeTexture(title, sub, bgHex, accentHex) {
    const canvas = document.createElement("canvas");
    canvas.width = 320;
    canvas.height = 140;
    const ctx = canvas.getContext("2d");

    ctx.fillStyle = bgHex;
    ctx.fillRect(0, 0, 320, 140);
    ctx.strokeStyle = accentHex;
    ctx.lineWidth = 6;
    ctx.strokeRect(4, 4, 312, 132);

    ctx.fillStyle = "#0f172a";
    ctx.textAlign = "center";
    ctx.font = '800 30px "Plus Jakarta Sans", Arial, sans-serif';
    ctx.fillText(title, 160, sub ? 62 : 82);

    if (sub) {
      ctx.fillStyle = accentHex;
      ctx.font = '700 24px "Prompt", "Plus Jakarta Sans", sans-serif';
      ctx.fillText(sub, 160, 105);
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.anisotropy = 4;
    return tex;
  }

  function makeEvacCorridorTexture() {
    const canvas = document.createElement("canvas");
    canvas.width = 1024;
    canvas.height = 128;
    const ctx = canvas.getContext("2d");

    ctx.fillStyle = "#e2e8f0";
    ctx.fillRect(0, 0, 1024, 128);

    ctx.strokeStyle = "#cbd5e1";
    ctx.lineWidth = 2;
    for (let x = 0; x <= 1024; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 128);
      ctx.stroke();
    }

    ctx.strokeStyle = "#059669";
    ctx.lineWidth = 8;
    ctx.setLineDash([18, 14]);
    ctx.beginPath();
    ctx.moveTo(48, 64);
    ctx.lineTo(976, 64);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = "#059669";
    [130, 380, 640, 880].forEach((ax) => {
      ctx.beginPath();
      ctx.moveTo(ax - 22, 64);
      ctx.lineTo(ax + 12, 40);
      ctx.lineTo(ax + 12, 88);
      ctx.closePath();
      ctx.fill();
    });

    const tex = new THREE.CanvasTexture(canvas);
    tex.anisotropy = 4;
    return tex;
  }

  function makeExitSignTexture() {
    const canvas = document.createElement("canvas");
    canvas.width = 160;
    canvas.height = 96;
    const ctx = canvas.getContext("2d");

    ctx.fillStyle = "#059669";
    ctx.fillRect(0, 0, 160, 96);
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 6;
    ctx.strokeRect(4, 4, 152, 88);

    ctx.fillStyle = "#ffffff";
    ctx.font = '800 32px "Plus Jakarta Sans", Arial, sans-serif';
    ctx.textAlign = "center";
    ctx.fillText("EXIT", 80, 60);

    return new THREE.CanvasTexture(canvas);
  }

  function makeYouAreHereTexture() {
    const canvas = document.createElement("canvas");
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext("2d");

    ctx.clearRect(0, 0, 256, 256);
    ctx.beginPath();
    ctx.arc(128, 128, 114, 0, Math.PI * 2);
    ctx.fillStyle = "#ecfdf5";
    ctx.fill();
    ctx.lineWidth = 16;
    ctx.strokeStyle = "#0d9488";
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(128, 128, 92, 0, Math.PI * 2);
    ctx.lineWidth = 4;
    ctx.strokeStyle = "#0f766e";
    ctx.stroke();

    ctx.fillStyle = "#0f172a";
    ctx.beginPath();
    ctx.arc(128, 76, 20, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.roundRect(98, 104, 60, 56, 14);
    ctx.fill();

    ctx.fillRect(108, 154, 16, 46);
    ctx.fillRect(132, 154, 16, 46);

    return new THREE.CanvasTexture(canvas);
  }

  function createAsphaltTexture(lanes = 3, withYellowEdge = false) {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext("2d");

    ctx.fillStyle = "#2b303a";
    ctx.fillRect(0, 0, 512, 512);

    ctx.fillStyle = "#181b20";
    ctx.fillRect(0, 0, 12, 512);
    ctx.fillRect(500, 0, 12, 512);

    ctx.fillStyle = withYellowEdge ? "rgba(212, 168, 87, 0.85)" : "rgba(222, 216, 206, 0.65)";
    ctx.fillRect(20, 0, 6, 512);
    ctx.fillStyle = "rgba(222, 216, 206, 0.65)";
    ctx.fillRect(486, 0, 6, 512);

    ctx.fillStyle = "rgba(222, 216, 206, 0.45)";
    for (let l = 1; l < lanes; l++) {
      const x = 20 + (466 * l) / lanes;
      for (let y = 16; y < 512; y += 84) {
        ctx.fillRect(x - 2, y, 4, 42);
      }
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.anisotropy = 8;
    return tex;
  }

  function tangentOrFallback(t) {
    return t.lengthSq() > 0.0001 ? t : new THREE.Vector3(0, 0, 1);
  }

  function buildMetricRoad(curve, opts) {
    const {
      width = 12.0,
      deckThickness = 1.2,
      segments = 140,
      roadMat,
      barrierMat = null,
      girderMat = null,
      barrierHeight = 1.15,
      barrierWidth = 0.65
    } = opts;

    const group = new THREE.Group();
    const pts = curve.getSpacedPoints(segments);
    const totalLen = curve.getLength();

    const pos = [];
    const uvs = [];
    const idx = [];
    const halfW = width * 0.5;

    for (let i = 0; i <= segments; i++) {
      const p = pts[i];
      const tan = tangentOrFallback(curve.getTangentAt(i / segments).normalize());
      const side = new THREE.Vector3().crossVectors(tan, Y_AXIS).normalize();

      const tl = p.clone().addScaledVector(side, -halfW);
      const tr = p.clone().addScaledVector(side, halfW);
      const bl = tl.clone();
      bl.y -= deckThickness;
      const br = tr.clone();
      br.y -= deckThickness;

      pos.push(tl.x, tl.y, tl.z, tr.x, tr.y, tr.z, bl.x, bl.y, bl.z, br.x, br.y, br.z);
      const vCoord = (i / segments) * (totalLen / 32.0);
      uvs.push(0, vCoord, 1, vCoord, 0, vCoord, 1, vCoord);

      if (i < segments) {
        const b = i * 4;
        const n = (i + 1) * 4;
        idx.push(b + 0, b + 1, n + 0, b + 1, n + 1, n + 0);
        idx.push(b + 0, n + 0, b + 2, n + 0, n + 2, b + 2);
        idx.push(b + 1, b + 3, n + 1, b + 3, n + 3, n + 1);
        idx.push(b + 2, n + 2, b + 3, n + 2, n + 3, b + 3);
      }
    }

    const deckGeo = new THREE.BufferGeometry();
    deckGeo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    deckGeo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
    deckGeo.setIndex(idx);
    deckGeo.computeVertexNormals();

    const deckMesh = new THREE.Mesh(deckGeo, roadMat);
    deckMesh.receiveShadow = true;
    deckMesh.castShadow = !!barrierMat;
    group.add(deckMesh);

    if (barrierMat) {
      [-1, 1].forEach((sideSign) => {
        const bPos = [];
        const bIdx = [];
        const offsetCenter = sideSign * (halfW - barrierWidth * 0.5 + 0.1);
        const hw = barrierWidth * 0.5;

        for (let i = 0; i <= segments; i++) {
          const p = pts[i];
          const tan = tangentOrFallback(curve.getTangentAt(i / segments).normalize());
          const side = new THREE.Vector3().crossVectors(tan, Y_AXIS).normalize();

          const c = p.clone().addScaledVector(side, offsetCenter);
          const tl = c.clone().addScaledVector(side, -hw);
          tl.y += barrierHeight;
          const tr = c.clone().addScaledVector(side, hw);
          tr.y += barrierHeight;
          const bl = c.clone().addScaledVector(side, -hw * 1.15);
          bl.y -= deckThickness * 0.5;
          const br = c.clone().addScaledVector(side, hw * 1.15);
          br.y -= deckThickness * 0.5;

          bPos.push(tl.x, tl.y, tl.z, tr.x, tr.y, tr.z, bl.x, bl.y, bl.z, br.x, br.y, br.z);

          if (i < segments) {
            const b = i * 4;
            const n = (i + 1) * 4;
            bIdx.push(b + 0, b + 1, n + 0, b + 1, n + 1, n + 0);
            bIdx.push(b + 0, n + 0, b + 2, n + 0, n + 2, b + 2);
            bIdx.push(b + 1, b + 3, n + 1, b + 3, n + 3, n + 1);
          }
        }

        const barGeo = new THREE.BufferGeometry();
        barGeo.setAttribute("position", new THREE.Float32BufferAttribute(bPos, 3));
        barGeo.setIndex(bIdx);
        barGeo.computeVertexNormals();

        const barMesh = new THREE.Mesh(barGeo, barrierMat);
        barMesh.castShadow = true;
        barMesh.receiveShadow = true;
        group.add(barMesh);
      });
    }

    if (girderMat) {
      const gPos = [];
      const gIdx = [];
      const gw = width * 0.55 * 0.5;
      const gh = 1.8;

      for (let i = 0; i <= segments; i++) {
        const p = pts[i];
        if (p.y < 2.0 && i > 4 && i < segments - 4) continue;
        const tan = tangentOrFallback(curve.getTangentAt(i / segments).normalize());
        const side = new THREE.Vector3().crossVectors(tan, Y_AXIS).normalize();

        const tl = p.clone().addScaledVector(side, -gw);
        tl.y -= deckThickness;
        const tr = p.clone().addScaledVector(side, gw);
        tr.y -= deckThickness;
        const bl = p.clone().addScaledVector(side, -gw * 0.82);
        bl.y -= deckThickness + gh;
        const br = p.clone().addScaledVector(side, gw * 0.82);
        br.y -= deckThickness + gh;

        gPos.push(tl.x, tl.y, tl.z, tr.x, tr.y, tr.z, bl.x, bl.y, bl.z, br.x, br.y, br.z);
      }

      const countRows = gPos.length / 12;
      for (let i = 0; i < countRows - 1; i++) {
        const b = i * 4;
        const n = (i + 1) * 4;
        gIdx.push(b + 0, n + 0, b + 2, n + 0, n + 2, b + 2);
        gIdx.push(b + 1, b + 3, n + 1, b + 3, n + 3, n + 1);
        gIdx.push(b + 2, n + 2, b + 3, n + 2, n + 3, b + 3);
      }

      if (countRows > 2) {
        const girGeo = new THREE.BufferGeometry();
        girGeo.setAttribute("position", new THREE.Float32BufferAttribute(gPos, 3));
        girGeo.setIndex(gIdx);
        girGeo.computeVertexNormals();
        const girMesh = new THREE.Mesh(girGeo, girderMat);
        girMesh.castShadow = true;
        group.add(girMesh);
      }
    }

    return group;
  }

  window.initUnifiedWorld3D = function initUnifiedWorld3D() {
    if (typeof THREE === "undefined") return null;

    const container = document.getElementById("unified3dContainer");
    const canvas = document.getElementById("unified3dCanvas");
    const pinsLayer = document.getElementById("unifiedPinsLayer");
    if (!container || !canvas) return null;

    pinsLayer.innerHTML = "";

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance"
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x141517);
    const camera = new THREE.PerspectiveCamera(35, 16 / 9, 1.0, 8000);

    scene.add(new THREE.HemisphereLight(0xf4f3ef, 0x26282e, 0.96));

    const sunLight = new THREE.DirectionalLight(0xfff9f0, 1.16);
    scene.add(sunLight);
    scene.add(sunLight.target);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = 2048;
    sunLight.shadow.mapSize.height = 2048;
    sunLight.shadow.camera.near = 20;
    sunLight.shadow.camera.far = 3600;
    sunLight.shadow.bias = -0.0005;

    const world = new THREE.Group();
    scene.add(world);

    // =========================================================================
    // PART A: 1:1 METER URBAN DISTRICT, 4-LEVEL BRIDGES & COMPETITOR PARCELS
    // =========================================================================
    const baseSlab = new THREE.Mesh(
      new THREE.BoxGeometry(2650, 28, 1950),
      new THREE.MeshStandardMaterial({ color: 0x1b1c20, roughness: 0.92, metalness: 0.04 })
    );
    baseSlab.position.set(260, -14, 0);
    baseSlab.receiveShadow = true;
    world.add(baseSlab);

    const baseRim = new THREE.Mesh(
      new THREE.BoxGeometry(2660, 4, 1960),
      new THREE.MeshBasicMaterial({ color: 0x2a2c32 })
    );
    baseRim.position.set(260, -27, 0);
    world.add(baseRim);

    const metricGrid = new THREE.GridHelper(2600, 26, 0x31343b, 0x23252a);
    metricGrid.position.set(260, 0.2, 0);
    metricGrid.scale.z = 1900 / 2600;
    world.add(metricGrid);

    // Rot Fai & Chatuchak Park + Pond (Muted Sage & Deep Slate Water)
    const parkMat = new THREE.MeshStandardMaterial({ color: 0x22382e, roughness: 0.9 });
    const westPark = new THREE.Shape();
    westPark.moveTo(-1060, -960);
    westPark.lineTo(-270, -960);
    westPark.lineTo(-235, -180);
    westPark.lineTo(-240, 220);
    westPark.lineTo(-520, 960);
    westPark.lineTo(-1060, 960);
    westPark.closePath();
    const westParkGeo = new THREE.ExtrudeGeometry(westPark, { depth: 1.0, bevelEnabled: false });
    westParkGeo.rotateX(Math.PI / 2);
    const westParkMesh = new THREE.Mesh(westParkGeo, parkMat);
    westParkMesh.position.y = 1.1;
    westParkMesh.receiveShadow = true;
    world.add(westParkMesh);

    const pondShape = new THREE.Shape();
    pondShape.moveTo(-295, 20);
    pondShape.bezierCurveTo(-255, 10, -248, 110, -262, 195);
    pondShape.bezierCurveTo(-275, 265, -335, 250, -330, 165);
    pondShape.bezierCurveTo(-325, 90, -345, 25, -295, 20);
    const pondGeo = new THREE.ExtrudeGeometry(pondShape, { depth: 0.8, bevelEnabled: false });
    pondGeo.rotateX(Math.PI / 2);
    const pondMesh = new THREE.Mesh(
      pondGeo,
      new THREE.MeshStandardMaterial({ color: 0x234459, roughness: 0.25, metalness: 0.15 })
    );
    pondMesh.position.y = 1.5;
    world.add(pondMesh);

    // สวนสมเด็จย่า ๘๔
    const somdetPark = new THREE.Mesh(
      new THREE.CylinderGeometry(66, 66, 1.2, 32),
      new THREE.MeshStandardMaterial({ color: 0x264034, roughness: 0.88 })
    );
    somdetPark.scale.set(0.95, 1, 1.14);
    somdetPark.position.set(-78, 0.7, -125);
    somdetPark.receiveShadow = true;
    world.add(somdetPark);

    const somdetPath = new THREE.Mesh(
      new THREE.RingGeometry(28, 32, 28),
      new THREE.MeshBasicMaterial({ color: 0x4b7a65, side: THREE.DoubleSide })
    );
    somdetPath.rotation.x = -Math.PI / 2;
    somdetPath.position.set(-78, 1.4, -125);
    world.add(somdetPath);

    // Context Landmarks (Dark Architectural Massing)
    const contextMallMat = new THREE.MeshStandardMaterial({ color: 0x353840, roughness: 0.72 });
    const contextBlockMat = new THREE.MeshStandardMaterial({ color: 0x27292f, roughness: 0.82 });

    const centaraGroup = new THREE.Group();
    const centaraMain = new THREE.Mesh(new THREE.BoxGeometry(28, 86, 68), contextMallMat);
    centaraMain.position.set(0, 43, 0);
    centaraMain.castShadow = true;
    centaraGroup.add(centaraMain);
    const centaraWing = new THREE.Mesh(new THREE.BoxGeometry(52, 78, 24), contextMallMat);
    centaraWing.position.set(-18, 39, -18);
    centaraWing.rotation.y = 0.45;
    centaraWing.castShadow = true;
    centaraGroup.add(centaraWing);
    centaraGroup.position.set(-68, 0, -478);
    centaraGroup.rotation.y = 0.28;
    world.add(centaraGroup);

    const unionMall = new THREE.Mesh(new THREE.BoxGeometry(145, 24, 120), contextMallMat);
    unionMall.position.set(135, 12, 15);
    unionMall.rotation.y = 0.52;
    unionMall.castShadow = true;
    unionMall.receiveShadow = true;
    world.add(unionMall);

    [
      [210, -240, 120, 85, 12],
      [380, -240, 140, 90, 14],
      [560, -240, 130, 95, 11],
      [340, -60, 130, 95, 12],
      [520, -40, 145, 100, 13],
      [520, 120, 135, 95, 12],
      [680, 90, 120, 110, 12],
      [410, 155, 125, 85, 11],
      [260, 290, 130, 90, 12],
      [460, 380, 140, 95, 13],
      [640, 490, 130, 95, 14],
      [-25, 280, 130, 95, 16],
      [-15, 440, 145, 105, 18],
      [1150, 260, 130, 120, 14],
      [1150, 480, 130, 120, 15],
      [545, -520, 46, 62, 65],
      [335, -395, 44, 50, 58]
    ].forEach(([bx, bz, bw, bd, bh]) => {
      const b = new THREE.Mesh(
        new THREE.BoxGeometry(bw, bh, bd),
        bh > 40 ? contextMallMat : contextBlockMat
      );
      b.position.set(bx, bh * 0.5, bz);
      b.castShadow = true;
      b.receiveShadow = true;
      world.add(b);
    });

    // Roads & Bridges Materials
    const groundRoadMat = new THREE.MeshStandardMaterial({
      map: createAsphaltTexture(4, false),
      roughness: 0.78,
      metalness: 0.08
    });
    const arterialRoadMat = new THREE.MeshStandardMaterial({
      map: createAsphaltTexture(3, false),
      roughness: 0.76,
      metalness: 0.08
    });
    const flyoverDeckMat = new THREE.MeshStandardMaterial({
      map: createAsphaltTexture(2, true),
      color: 0x9aa2b0,
      roughness: 0.65,
      metalness: 0.1
    });
    const tollwayDeckMat = new THREE.MeshStandardMaterial({
      map: createAsphaltTexture(3, true),
      color: 0xaab2c0,
      roughness: 0.62,
      metalness: 0.12
    });
    const soiRoadMat = new THREE.MeshStandardMaterial({ color: 0x3b3f47, roughness: 0.86 });
    const medianMat = new THREE.MeshStandardMaterial({ color: 0x4b5059, roughness: 0.85 });
    const concreteBarrierMat = new THREE.MeshStandardMaterial({
      color: 0x5c626e,
      roughness: 0.58,
      metalness: 0.08
    });
    const girderMat = new THREE.MeshStandardMaterial({ color: 0x262930, roughness: 0.75 });
    const pierMat = new THREE.MeshStandardMaterial({ color: 0x3a3e47, roughness: 0.72 });

    const carRoutes = [];

    function addMetricPiers(curve, spacingMeters, pierRadius, deckWidth, minY = 2.8) {
      const len = curve.getLength();
      const count = Math.floor(len / spacingMeters);
      for (let i = 1; i < count; i++) {
        const t = i / count;
        const p = curve.getPointAt(t);
        if (p.y < minY) continue;

        const h = p.y - 1.4;
        const col = new THREE.Mesh(
          new THREE.CylinderGeometry(pierRadius, pierRadius * 1.12, h, 14),
          pierMat
        );
        col.position.set(p.x, h * 0.5, p.z);
        col.castShadow = true;
        col.receiveShadow = true;
        world.add(col);

        const cap = new THREE.Mesh(
          new THREE.BoxGeometry(deckWidth * 0.84, 1.4, pierRadius * 2.4),
          pierMat
        );
        const tan = curve.getTangentAt(t);
        cap.rotation.y = Math.atan2(tan.x, tan.z);
        cap.position.set(p.x, p.y - 1.6, p.z);
        cap.castShadow = true;
        world.add(cap);
      }
    }

    // ถ.พหลโยธิน
    const phahonLeftCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-525, 0.6, 950),
      new THREE.Vector3(-280, 0.6, 490),
      new THREE.Vector3(-125, 0.6, 200),
      new THREE.Vector3(-22, 0.6, 4),
      new THREE.Vector3(145, 0.6, -305),
      new THREE.Vector3(302, 0.6, -595),
      new THREE.Vector3(490, 0.6, -950)
    ]);
    world.add(buildMetricRoad(phahonLeftCurve, { width: 14.0, deckThickness: 0.6, roadMat: arterialRoadMat }));
    carRoutes.push({ curve: phahonLeftCurve, dir: 1, count: 12, speed: 0.022 });

    const phahonRightCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(506, 0.6, -950),
      new THREE.Vector3(318, 0.6, -595),
      new THREE.Vector3(161, 0.6, -305),
      new THREE.Vector3(-6, 0.6, 4),
      new THREE.Vector3(-109, 0.6, 200),
      new THREE.Vector3(-264, 0.6, 490),
      new THREE.Vector3(-509, 0.6, 950)
    ]);
    world.add(buildMetricRoad(phahonRightCurve, { width: 14.0, deckThickness: 0.6, roadMat: arterialRoadMat }));
    carRoutes.push({ curve: phahonRightCurve, dir: 1, count: 12, speed: 0.021 });

    const phahonMedian = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-517, 0.9, 950),
      new THREE.Vector3(-14, 0.9, 4),
      new THREE.Vector3(310, 0.9, -595),
      new THREE.Vector3(498, 0.9, -950)
    ]);
    world.add(buildMetricRoad(phahonMedian, { width: 3.2, deckThickness: 0.5, roadMat: medianMat }));

    // ถ.ลาดพร้าว
    const latPhraoNorthCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-4, 0.6, -4),
      new THREE.Vector3(260, 0.6, 152),
      new THREE.Vector3(540, 0.6, 320),
      new THREE.Vector3(802, 0.6, 476),
      new THREE.Vector3(1120, 0.6, 668),
      new THREE.Vector3(1380, 0.6, 825)
    ]);
    world.add(buildMetricRoad(latPhraoNorthCurve, { width: 11.5, deckThickness: 0.6, roadMat: arterialRoadMat }));
    carRoutes.push({ curve: latPhraoNorthCurve, dir: 1, count: 10, speed: 0.024 });

    const latPhraoSouthCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(1372, 0.6, 838),
      new THREE.Vector3(1112, 0.6, 681),
      new THREE.Vector3(794, 0.6, 489),
      new THREE.Vector3(532, 0.6, 333),
      new THREE.Vector3(252, 0.6, 165),
      new THREE.Vector3(-14, 0.6, 9)
    ]);
    world.add(buildMetricRoad(latPhraoSouthCurve, { width: 11.5, deckThickness: 0.6, roadMat: arterialRoadMat }));
    carRoutes.push({ curve: latPhraoSouthCurve, dir: 1, count: 10, speed: 0.023 });

    // ถ.วิภาวดีรังสิต + สะพานข้ามแยกข้างบึงสวนจตุจักร
    const vibhaWestSouth = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-142, 0.6, 950),
      new THREE.Vector3(-156, 0.6, 680),
      new THREE.Vector3(-170, 0.7, 440)
    ]);
    world.add(buildMetricRoad(vibhaWestSouth, { width: 16.0, deckThickness: 0.6, roadMat: groundRoadMat, segments: 40 }));

    const vibhaWestBridge = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-170, 0.8, 442),
      new THREE.Vector3(-196, 5.2, 300),
      new THREE.Vector3(-232, 8.4, 155),
      new THREE.Vector3(-218, 7.8, 15),
      new THREE.Vector3(-205, 4.2, -110),
      new THREE.Vector3(-202, 0.8, -230)
    ]);
    world.add(
      buildMetricRoad(vibhaWestBridge, {
        width: 15.5,
        deckThickness: 1.2,
        segments: 110,
        roadMat: flyoverDeckMat,
        barrierMat: concreteBarrierMat,
        girderMat
      })
    );
    addMetricPiers(vibhaWestBridge, 34, 1.3, 15.5, 3.0);

    const vibhaWestNorth = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-202, 0.6, -228),
      new THREE.Vector3(-214, 0.6, -580),
      new THREE.Vector3(-228, 0.6, -950)
    ]);
    world.add(buildMetricRoad(vibhaWestNorth, { width: 16.0, deckThickness: 0.6, roadMat: groundRoadMat, segments: 45 }));

    const vibhaEastNorth = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-176, 0.6, -950),
      new THREE.Vector3(-162, 0.6, -520),
      new THREE.Vector3(-152, 0.7, -90)
    ]);
    world.add(buildMetricRoad(vibhaEastNorth, { width: 16.0, deckThickness: 0.6, roadMat: groundRoadMat, segments: 45 }));

    const vibhaEastBridge = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-152, 0.8, -92),
      new THREE.Vector3(-145, 5.0, 35),
      new THREE.Vector3(-136, 8.0, 175),
      new THREE.Vector3(-126, 4.5, 310),
      new THREE.Vector3(-118, 0.8, 430)
    ]);
    world.add(
      buildMetricRoad(vibhaEastBridge, {
        width: 15.5,
        deckThickness: 1.2,
        segments: 90,
        roadMat: flyoverDeckMat,
        barrierMat: concreteBarrierMat,
        girderMat
      })
    );
    addMetricPiers(vibhaEastBridge, 34, 1.3, 15.5, 3.0);

    const vibhaEastSouth = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-118, 0.6, 428),
      new THREE.Vector3(-106, 0.6, 690),
      new THREE.Vector3(-94, 0.6, 950)
    ]);
    world.add(buildMetricRoad(vibhaEastSouth, { width: 16.0, deckThickness: 0.6, roadMat: groundRoadMat, segments: 40 }));

    // ถ.รัชดาภิเษก & Secondary Sois
    const ratchadaCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(1275, 0.6, -950),
      new THREE.Vector3(1260, 0.6, 0),
      new THREE.Vector3(1245, 0.6, 760),
      new THREE.Vector3(1240, 0.6, 950)
    ]);
    world.add(buildMetricRoad(ratchadaCurve, { width: 26.0, deckThickness: 0.6, roadMat: groundRoadMat, segments: 64 }));

    const localStreets = [
      [[-680, 0.5, 950], [-460, 0.5, 420], [-335, 0.5, 80], [-250, 0.5, -160]],
      [[-198, 0.5, -612], [66, 0.5, -558], [222, 0.5, -472]],
      [[62, 0.5, -165], [320, 0.5, -162], [620, 0.5, -158]],
      [[225, 0.5, -445], [560, 0.5, -438], [920, 0.5, -430], [1265, 0.5, -422]],
      [[540, 0.5, -438], [542, 0.5, -120], [538, 0.5, 325]],
      [[762, 0.5, 445], [774, 0.5, 225], [1005, 0.5, 206]],
      [[1005, 0.5, -428], [1002, 0.5, 206], [1032, 0.5, 455], [1048, 0.5, 630]],
      [[830, 0.5, 464], [1032, 0.5, 452]],
      [[-95, 0.5, 510], [220, 0.5, 495], [510, 0.5, 340]]
    ];
    localStreets.forEach((pts) => {
      const c = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(p[0], p[1], p[2])));
      world.add(buildMetricRoad(c, { width: 8.5, deckThickness: 0.45, roadMat: soiRoadMat, segments: 48 }));
    });

    // Level 1 Flyover Bridges & Teardrop Loop around สวนสมเด็จย่า ๘๔
    const teardropLoop = new THREE.CatmullRomCurve3(
      [
        new THREE.Vector3(68, 0.8, -172),
        new THREE.Vector3(-8, 5.5, -205),
        new THREE.Vector3(-88, 8.8, -202),
        new THREE.Vector3(-148, 9.4, -135),
        new THREE.Vector3(-128, 9.8, -62),
        new THREE.Vector3(-22, 10.2, -2),
        new THREE.Vector3(95, 6.0, 62),
        new THREE.Vector3(210, 0.8, 128)
      ],
      false,
      "catmullrom",
      0.42
    );
    world.add(
      buildMetricRoad(teardropLoop, {
        width: 9.5,
        deckThickness: 1.1,
        segments: 140,
        roadMat: flyoverDeckMat,
        barrierMat: concreteBarrierMat,
        girderMat
      })
    );
    addMetricPiers(teardropLoop, 32, 1.1, 9.5, 3.0);
    carRoutes.push({ curve: teardropLoop, dir: 1, count: 6, speed: 0.032 });

    const latPhraoToVibha = new THREE.CatmullRomCurve3([
      new THREE.Vector3(185, 0.8, 125),
      new THREE.Vector3(72, 5.8, 58),
      new THREE.Vector3(-42, 9.4, -8),
      new THREE.Vector3(-162, 8.8, -75),
      new THREE.Vector3(-195, 4.8, -185),
      new THREE.Vector3(-202, 0.8, -295)
    ]);
    world.add(
      buildMetricRoad(latPhraoToVibha, {
        width: 9.0,
        deckThickness: 1.1,
        segments: 110,
        roadMat: flyoverDeckMat,
        barrierMat: concreteBarrierMat,
        girderMat
      })
    );
    addMetricPiers(latPhraoToVibha, 32, 1.05, 9.0, 3.0);

    const phahonVibhaBridge = new THREE.CatmullRomCurve3([
      new THREE.Vector3(118, 0.8, -260),
      new THREE.Vector3(35, 5.6, -110),
      new THREE.Vector3(-55, 8.8, 45),
      new THREE.Vector3(-136, 8.1, 175),
      new THREE.Vector3(-126, 4.5, 310)
    ]);
    world.add(
      buildMetricRoad(phahonVibhaBridge, {
        width: 9.5,
        deckThickness: 1.1,
        segments: 100,
        roadMat: flyoverDeckMat,
        barrierMat: concreteBarrierMat,
        girderMat
      })
    );
    addMetricPiers(phahonVibhaBridge, 32, 1.1, 9.5, 3.0);

    // Level 2 Twin-Deck Don Mueang Tollway
    const tollwayWest = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-128, 15.8, 950),
      new THREE.Vector3(-156, 15.8, 420),
      new THREE.Vector3(-178, 15.8, 0),
      new THREE.Vector3(-194, 15.8, -450),
      new THREE.Vector3(-210, 15.8, -950)
    ]);
    world.add(
      buildMetricRoad(tollwayWest, {
        width: 12.5,
        deckThickness: 1.4,
        segments: 110,
        roadMat: tollwayDeckMat,
        barrierMat: concreteBarrierMat,
        girderMat,
        barrierHeight: 1.3
      })
    );
    carRoutes.push({ curve: tollwayWest, dir: 1, count: 8, speed: 0.036 });

    const tollwayEast = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-192, 15.8, -950),
      new THREE.Vector3(-176, 15.8, -450),
      new THREE.Vector3(-160, 15.8, 0),
      new THREE.Vector3(-138, 15.8, 420),
      new THREE.Vector3(-110, 15.8, 950)
    ]);
    world.add(
      buildMetricRoad(tollwayEast, {
        width: 12.5,
        deckThickness: 1.4,
        segments: 110,
        roadMat: tollwayDeckMat,
        barrierMat: concreteBarrierMat,
        girderMat,
        barrierHeight: 1.3
      })
    );
    carRoutes.push({ curve: tollwayEast, dir: 1, count: 8, speed: 0.035 });

    for (let i = 1; i < 24; i++) {
      const t = i / 24;
      const pw = tollwayWest.getPointAt(t);
      const pe = tollwayEast.getPointAt(1 - t);
      const cx = (pw.x + pe.x) * 0.5;
      const cz = (pw.z + pe.z) * 0.5;

      const mainPier = new THREE.Mesh(new THREE.BoxGeometry(3.2, 12.4, 3.2), pierMat);
      mainPier.position.set(cx, 6.2, cz);
      mainPier.castShadow = true;
      world.add(mainPier);

      const portalBeam = new THREE.Mesh(new THREE.BoxGeometry(29.0, 1.6, 3.6), pierMat);
      portalBeam.position.set(cx, 12.2, cz);
      portalBeam.castShadow = true;
      world.add(portalBeam);
    }

    // Level 3 BTS Viaduct + Station + Train
    const btsCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-517, 12.5, 950),
      new THREE.Vector3(-290, 14.0, 520),
      new THREE.Vector3(-195, 22.2, 340),
      new THREE.Vector3(-148, 23.8, 250),
      new THREE.Vector3(-65, 20.5, 98),
      new THREE.Vector3(-14, 16.5, 4),
      new THREE.Vector3(153, 13.0, -305),
      new THREE.Vector3(310, 12.5, -595),
      new THREE.Vector3(498, 12.5, -950)
    ]);
    world.add(
      buildMetricRoad(btsCurve, {
        width: 9.2,
        deckThickness: 1.3,
        segments: 140,
        roadMat: new THREE.MeshStandardMaterial({ color: 0x4b5361, roughness: 0.62 }),
        barrierMat: concreteBarrierMat,
        girderMat,
        barrierHeight: 1.0,
        barrierWidth: 0.5
      })
    );
    addMetricPiers(btsCurve, 42, 1.25, 9.2, 4.0);

    const btsStation = new THREE.Group();
    const stBody = new THREE.Mesh(
      new THREE.BoxGeometry(22.0, 6.5, 150.0),
      new THREE.MeshStandardMaterial({ color: 0x5c6473, roughness: 0.45, metalness: 0.2 })
    );
    stBody.castShadow = true;
    btsStation.add(stBody);
    const stRoof = new THREE.Mesh(
      new THREE.BoxGeometry(24.0, 1.2, 154.0),
      new THREE.MeshStandardMaterial({ color: 0x6fa39c, roughness: 0.35 })
    );
    stRoof.position.y = 3.8;
    btsStation.add(stRoof);
    btsStation.position.set(153, 16.2, -305);
    btsStation.rotation.y = Math.atan2(167, -309);
    world.add(btsStation);

    const btsTrainMesh = new THREE.Mesh(
      new THREE.BoxGeometry(3.2, 3.6, 86.0),
      new THREE.MeshStandardMaterial({ color: 0xf4f3ef, roughness: 0.3 })
    );
    btsTrainMesh.castShadow = true;
    world.add(btsTrainMesh);

    // =========================================================================
    // PART B: THE SINGLE UNIFIED 1:1 DETAILED LOTUS'S LADPRAO MODEL!
    // =========================================================================
    const lotusMasterGroup = new THREE.Group();
    lotusMasterGroup.position.copy(LOTUS_CENTER);
    lotusMasterGroup.rotation.y = LOTUS_YAW;
    world.add(lotusMasterGroup);

    const lotusParcelPad = new THREE.Mesh(
      new THREE.BoxGeometry(152, 0.3, 102),
      new THREE.MeshStandardMaterial({ color: 0x2a2d34, roughness: 0.86 })
    );
    lotusParcelPad.position.set(4, 0.15, 0);
    lotusParcelPad.receiveShadow = true;
    lotusMasterGroup.add(lotusParcelPad);

    const lotusMacroHighlight = new THREE.Mesh(
      new THREE.BoxGeometry(144, 0.9, 94),
      new THREE.MeshBasicMaterial({ color: 0x6fa39c, transparent: true, opacity: 0.35 })
    );
    lotusMacroHighlight.position.set(2, 0.55, 0);
    lotusMasterGroup.add(lotusMacroHighlight);

    // Floor 1 Base Podium + CQK Hot Pot Pavilion + Rear Service Ramps
    const floor1Base = new THREE.Mesh(
      new THREE.BoxGeometry(120.0, 5.3, 70.0),
      new THREE.MeshStandardMaterial({ color: 0x6c767b, roughness: 0.72 })
    );
    floor1Base.position.set(0, 2.75, 0);
    floor1Base.castShadow = true;
    floor1Base.receiveShadow = true;
    lotusMasterGroup.add(floor1Base);

    const cqkPavilion = new THREE.Mesh(
      new THREE.BoxGeometry(6.5, 5.1, 46.0),
      new THREE.MeshStandardMaterial({
        color: 0xd99b52,
        emissive: 0x4a2504,
        emissiveIntensity: 0.42,
        roughness: 0.45
      })
    );
    cqkPavilion.position.set(-63.25, 2.7, 6.0);
    cqkPavilion.castShadow = true;
    lotusMasterGroup.add(cqkPavilion);

    const rampDeckMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.78 });
    const rearLoadingDock = new THREE.Mesh(new THREE.BoxGeometry(11.0, 5.5, 34.0), rampDeckMat);
    rearLoadingDock.position.set(65.5, 2.75, -12.0);
    rearLoadingDock.castShadow = true;
    lotusMasterGroup.add(rearLoadingDock);

    const southEastRamp = new THREE.Mesh(new THREE.BoxGeometry(9.5, 0.6, 36.0), rampDeckMat);
    southEastRamp.rotation.x = 0.15;
    southEastRamp.position.set(65.0, 2.9, 21.0);
    southEastRamp.castShadow = true;
    lotusMasterGroup.add(southEastRamp);

    // Floor 2 (y = 5.5m) Complete Blueprint Interior!
    const F2Y = 5.5;
    const floor2Slab = new THREE.Mesh(
      new THREE.BoxGeometry(120.0, 0.35, 70.0),
      new THREE.MeshStandardMaterial({ map: makeFloorGridTexture(), roughness: 0.72 })
    );
    floor2Slab.position.set(0, F2Y, 0);
    floor2Slab.receiveShadow = true;
    lotusMasterGroup.add(floor2Slab);

    const f2WallMat = new THREE.MeshStandardMaterial({ color: 0xd5dfe2, roughness: 0.6 });
    [
      [120.0, 2.6, 0.4, 0, F2Y + 1.45, -34.8],
      [120.0, 2.6, 0.4, 0, F2Y + 1.45, 34.8],
      [0.4, 2.6, 70.0, -59.8, F2Y + 1.45, 0],
      [0.4, 2.6, 70.0, 59.8, F2Y + 1.45, 0]
    ].forEach(([w, h, d, x, y, z]) => {
      const wm = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), f2WallMat);
      wm.position.set(x, y, z);
      wm.castShadow = true;
      lotusMasterGroup.add(wm);
    });

    const colInst = new THREE.InstancedMesh(
      new THREE.BoxGeometry(0.48, 3.2, 0.48),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.5 }),
      11 * 6
    );
    const dummy = new THREE.Object3D();
    let ci = 0;
    for (let x = -50; x <= 50; x += 10) {
      for (let z = -25; z <= 25; z += 10) {
        dummy.position.set(x, F2Y + 1.75, z);
        dummy.rotation.set(0, 0, 0);
        dummy.updateMatrix();
        colInst.setMatrixAt(ci++, dummy.matrix);
      }
    }
    lotusMasterGroup.add(colInst);

    const blueShopMat = new THREE.MeshStandardMaterial({ color: 0x7dd3fc, roughness: 0.55 });
    function addTenantBlock(w, d, x, z, h = 2.1) {
      const pad = new THREE.Mesh(new THREE.BoxGeometry(w, 0.12, d), blueShopMat);
      pad.position.set(x, F2Y + 0.22, z);
      lotusMasterGroup.add(pad);

      const box = new THREE.Mesh(
        new THREE.BoxGeometry(w - 0.3, h, d - 0.3),
        new THREE.MeshStandardMaterial({
          color: 0xbae6fd,
          roughness: 0.5,
          transparent: true,
          opacity: 0.88
        })
      );
      box.position.set(x, F2Y + 0.22 + h / 2, z);
      box.castShadow = true;
      lotusMasterGroup.add(box);
    }

    addTenantBlock(10.5, 22.0, -54.0, -22.5, 2.2);
    addTenantBlock(9.5, 26.0, -54.5, 8.0, 2.0);
    addTenantBlock(11.8, 5.8, -53.2, 25.0, 1.95);
    addTenantBlock(13.6, 5.8, -39.8, 25.0, 1.95);
    addTenantBlock(9.6, 5.4, -26.5, 22.8, 1.95);
    addTenantBlock(9.0, 7.5, -42.5, -26.5, 2.0);
    addTenantBlock(13.5, 9.5, -17.5, -29.0, 2.1);
    [
      [7.5, 9.5, -29.5, -13.0],
      [7.5, 9.5, -21.2, -13.0],
      [15.8, 7.2, -25.3, -3.8],
      [15.8, 7.2, -25.3, 4.2],
      [7.5, 8.8, -29.5, 13.0],
      [7.5, 8.8, -21.2, 13.0]
    ].forEach(([w, d, x, z]) => addTenantBlock(w, d, x, z, 1.95));

    const atriumWell = new THREE.Mesh(
      new THREE.BoxGeometry(6.8, 0.25, 26.0),
      new THREE.MeshStandardMaterial({ color: 0x0f2936, roughness: 0.4 })
    );
    atriumWell.position.set(-42.5, F2Y + 0.2, 0.0);
    lotusMasterGroup.add(atriumWell);

    [-44.0, -41.0].forEach((ex, idx) => {
      const esc = new THREE.Mesh(
        new THREE.BoxGeometry(1.6, 0.55, 18.0),
        new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.45, roughness: 0.35 })
      );
      esc.rotation.x = idx === 0 ? 0.16 : -0.16;
      esc.position.set(ex, F2Y + 0.7, idx === 0 ? -3.0 : 3.0);
      lotusMasterGroup.add(esc);
    });

    [-32.8, -30.4].forEach((tz) => {
      const trav = new THREE.Mesh(
        new THREE.BoxGeometry(23.0, 0.45, 1.65),
        new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.4, roughness: 0.35 })
      );
      trav.position.set(4.0, F2Y + 0.55, tz);
      lotusMasterGroup.add(trav);
    });

    const promoMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.55 });
    for (let pz = -16; pz <= 6; pz += 4.4) {
      const bin = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.95, 2.4), promoMat);
      bin.position.set(-12.5, F2Y + 0.65, pz);
      bin.castShadow = true;
      lotusMasterGroup.add(bin);
    }

    const chkInst = new THREE.InstancedMesh(
      new THREE.BoxGeometry(2.6, 1.05, 1.1),
      new THREE.MeshStandardMaterial({ color: 0x00b4a9, roughness: 0.38 }),
      16
    );
    for (let i = 0; i < 16; i++) {
      dummy.position.set(-7.5, F2Y + 0.7, -18.5 + i * 1.85);
      dummy.rotation.set(0, 0, 0);
      dummy.updateMatrix();
      chkInst.setMatrixAt(i, dummy.matrix);
    }
    chkInst.castShadow = true;
    lotusMasterGroup.add(chkInst);

    const shelfMat = new THREE.MeshStandardMaterial({ color: 0xa3b899, roughness: 0.6 });
    for (let row = 0; row < 10; row++) {
      const gz = -25.0 + row * 3.35;
      const sLeft = new THREE.Mesh(new THREE.BoxGeometry(10.2, 1.85, 1.15), shelfMat);
      sLeft.position.set(3.2, F2Y + 1.1, gz);
      sLeft.castShadow = true;
      lotusMasterGroup.add(sLeft);

      const sRight = new THREE.Mesh(new THREE.BoxGeometry(9.8, 1.85, 1.15), shelfMat);
      sRight.position.set(14.8, F2Y + 1.1, gz);
      sRight.castShadow = true;
      lotusMasterGroup.add(sRight);
    }
    for (let row = 0; row < 14; row++) {
      const gz = -25.0 + row * 3.75;
      const sEast = new THREE.Mesh(new THREE.BoxGeometry(14.5, 1.85, 1.15), shelfMat);
      sEast.position.set(31.5, F2Y + 1.1, gz);
      sEast.castShadow = true;
      lotusMasterGroup.add(sEast);
    }

    // Floor 2 Fresh Food Hall
    const bakeryPad = new THREE.Mesh(
      new THREE.BoxGeometry(3.4, 0.08, 14.8),
      new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.75 })
    );
    bakeryPad.position.set(-13.2, F2Y + 0.22, 17.5);
    lotusMasterGroup.add(bakeryPad);

    const bakeryLongCounter = new THREE.Mesh(
      new THREE.BoxGeometry(1.45, 1.25, 14.0),
      new THREE.MeshStandardMaterial({
        color: 0xd97706,
        emissive: 0x451a03,
        emissiveIntensity: 0.22,
        roughness: 0.4
      })
    );
    bakeryLongCounter.position.set(-13.2, F2Y + 0.85, 17.5);
    bakeryLongCounter.castShadow = true;
    lotusMasterGroup.add(bakeryLongCounter);

    const bakeryLongGlass = new THREE.Mesh(
      new THREE.BoxGeometry(1.32, 0.48, 13.8),
      new THREE.MeshStandardMaterial({ color: 0xfffbeb, transparent: true, opacity: 0.68 })
    );
    bakeryLongGlass.position.set(-13.2, F2Y + 1.72, 17.5);
    lotusMasterGroup.add(bakeryLongGlass);

    const produceFloor = new THREE.Mesh(
      new THREE.BoxGeometry(8.2, 0.08, 14.8),
      new THREE.MeshStandardMaterial({ color: 0xdcfce7, roughness: 0.75 })
    );
    produceFloor.position.set(-7.4, F2Y + 0.22, 17.5);
    lotusMasterGroup.add(produceFloor);

    const meatStandsFloor = new THREE.Mesh(
      new THREE.BoxGeometry(4.2, 0.08, 14.8),
      new THREE.MeshStandardMaterial({ color: 0xffe4e6, roughness: 0.75 })
    );
    meatStandsFloor.position.set(-1.2, F2Y + 0.22, 17.5);
    lotusMasterGroup.add(meatStandsFloor);

    const woodMat = new THREE.MeshStandardMaterial({ color: 0x8c5a32, roughness: 0.7 });
    const chillerCaseMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.38 });
    const prodColors = [0x16a34a, 0x22c55e, 0xf97316, 0x84cc16, 0xeab308, 0x15803d];
    const meatColors = [0xe11d48, 0xf43f5e, 0xfb7185];

    [-9.5, -5.4, -1.2].forEach((cx, colIdx) => {
      const isMeatCol = colIdx === 2;
      [12.5, 17.5, 22.4].forEach((rz, rowIdx) => {
        const stand = new THREE.Group();
        const base = new THREE.Mesh(
          new THREE.BoxGeometry(1.65, 0.86, 3.5),
          isMeatCol ? chillerCaseMat : woodMat
        );
        base.position.y = 0.43;
        base.castShadow = true;
        stand.add(base);

        const topColor = isMeatCol
          ? meatColors[rowIdx % meatColors.length]
          : prodColors[(colIdx * 3 + rowIdx) % prodColors.length];
        const topDisplay = new THREE.Mesh(
          new THREE.BoxGeometry(1.42, 0.2, 3.25),
          new THREE.MeshStandardMaterial({ color: topColor, roughness: 0.4 })
        );
        topDisplay.position.y = 0.94;
        stand.add(topDisplay);

        if (isMeatCol) {
          const glassRim = new THREE.Mesh(
            new THREE.BoxGeometry(1.58, 0.26, 3.42),
            new THREE.MeshStandardMaterial({ color: 0xffe4e6, transparent: true, opacity: 0.52 })
          );
          glassRim.position.y = 1.08;
          stand.add(glassRim);
        }

        stand.position.set(cx, F2Y + 0.24, rz);
        lotusMasterGroup.add(stand);
      });
    });

    const seafoodFloor = new THREE.Mesh(
      new THREE.BoxGeometry(13.5, 0.08, 14.8),
      new THREE.MeshStandardMaterial({ color: 0xe0f2fe, roughness: 0.75 })
    );
    seafoodFloor.position.set(8.2, F2Y + 0.22, 17.5);
    lotusMasterGroup.add(seafoodFloor);

    const seafoodCounterMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.34 });
    const iceBedMat = new THREE.MeshStandardMaterial({
      color: 0xbae6fd,
      emissive: 0x075985,
      emissiveIntensity: 0.18,
      roughness: 0.25
    });
    const seafoodGlassMat = new THREE.MeshStandardMaterial({
      color: 0xe0f2fe,
      transparent: true,
      opacity: 0.62
    });

    function addSeafoodSquarePod(cx, cz, size) {
      const pod = new THREE.Group();
      [
        [size, 0.92, 1.0, 0, 0.46, -size / 2 + 0.5],
        [size, 0.92, 1.0, 0, 0.46, size / 2 - 0.5],
        [1.0, 0.92, size - 2.0, -size / 2 + 0.5, 0.46, 0],
        [1.0, 0.92, size - 2.0, size / 2 - 0.5, 0.46, 0]
      ].forEach(([w, h, d, rx, ry, rz]) => {
        const c = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), seafoodCounterMat);
        c.position.set(rx, ry, rz);
        c.castShadow = true;
        pod.add(c);

        const ice = new THREE.Mesh(new THREE.BoxGeometry(w * 0.88, 0.12, d * 0.88), iceBedMat);
        ice.position.set(rx, ry + 0.5, rz);
        pod.add(ice);

        const g = new THREE.Mesh(new THREE.BoxGeometry(w * 0.95, 0.34, d * 0.95), seafoodGlassMat);
        g.position.set(rx, ry + 0.68, rz);
        pod.add(g);
      });
      pod.position.set(cx, F2Y + 0.24, cz);
      lotusMasterGroup.add(pod);
    }
    addSeafoodSquarePod(5.6, 14.5, 4.3);
    addSeafoodSquarePod(10.2, 14.5, 4.3);
    addSeafoodSquarePod(7.9, 20.9, 5.0);

    const rightChillerWall = new THREE.Mesh(
      new THREE.BoxGeometry(1.3, 2.0, 14.2),
      new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.38 })
    );
    rightChillerWall.position.set(19.2, F2Y + 1.22, 17.5);
    rightChillerWall.castShadow = true;
    lotusMasterGroup.add(rightChillerWall);

    // =========================================================================
    // SOUTH WALL BACK-OF-HOUSE, COLD ROOMS, PREP KITCHENS, RESTROOMS & EGRESS
    // =========================================================================
    const bohGroup = new THREE.Group();
    const bohWallMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.52 });
    const bohCapMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.45 });
    const coldWallMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.38, metalness: 0.18 });
    const coldCapMat = new THREE.MeshStandardMaterial({ color: 0x0f766e, roughness: 0.38 });
    const stainlessMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.28, metalness: 0.62 });
    const darkSteelMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.42, metalness: 0.45 });
    const coldDoorMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.25, metalness: 0.72 });
    const exitSignTex = makeExitSignTexture();

    function addOpenWall(w, d, cx, cz, h = 2.05, isCold = false) {
      const wall = new THREE.Mesh(
        new THREE.BoxGeometry(w, h, d),
        isCold ? coldWallMat : bohWallMat
      );
      wall.position.set(cx, F2Y + 0.22 + h * 0.5, cz);
      wall.castShadow = true;
      wall.receiveShadow = true;
      bohGroup.add(wall);

      const cap = new THREE.Mesh(
        new THREE.BoxGeometry(w + 0.04, 0.08, d + 0.04),
        isCold ? coldCapMat : bohCapMat
      );
      cap.position.set(cx, F2Y + 0.26 + h, cz);
      bohGroup.add(cap);
    }

    function addFloorTile(w, d, cx, cz, colorHex) {
      const tile = new THREE.Mesh(
        new THREE.BoxGeometry(w, 0.08, d),
        new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.78 })
      );
      tile.position.set(cx, F2Y + 0.22, cz);
      tile.receiveShadow = true;
      bohGroup.add(tile);
    }

    function addRoomFloorLabel(title, sub, w, d, cx, cz, bgHex, accentHex) {
      const lbl = new THREE.Mesh(
        new THREE.PlaneGeometry(w, d),
        new THREE.MeshBasicMaterial({
          map: makeRoomFloorBadgeTexture(title, sub, bgHex, accentHex)
        })
      );
      lbl.rotation.x = -Math.PI / 2;
      lbl.position.set(cx, F2Y + 0.28, cz);
      bohGroup.add(lbl);
    }

    function addStainlessTable(w, d, cx, cz, h = 0.88) {
      const top = new THREE.Mesh(new THREE.BoxGeometry(w, 0.1, d), stainlessMat);
      top.position.set(cx, F2Y + 0.22 + h, cz);
      top.castShadow = true;
      bohGroup.add(top);

      const shelf = new THREE.Mesh(new THREE.BoxGeometry(w * 0.92, 0.06, d * 0.88), darkSteelMat);
      shelf.position.set(cx, F2Y + 0.45, cz);
      bohGroup.add(shelf);
    }

    function addExitMarker(cx, cz, rotY = 0) {
      const sign = new THREE.Mesh(
        new THREE.BoxGeometry(1.35, 0.85, 0.18),
        new THREE.MeshBasicMaterial({ map: exitSignTex })
      );
      sign.position.set(cx, F2Y + 2.45, cz);
      sign.rotation.y = rotY;
      bohGroup.add(sign);
    }

    function addFireExtinguisherPost(cx, cz) {
      const post = new THREE.Mesh(
        new THREE.BoxGeometry(0.45, 1.25, 0.35),
        new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.35 })
      );
      post.position.set(cx, F2Y + 0.85, cz);
      bohGroup.add(post);
    }

    addFloorTile(38.5, 6.2, -40.2, 31.4, 0xe2e8f0);
    addOpenWall(13.0, 0.22, -52.9, 28.4, 1.95);
    addOpenWall(0.22, 6.0, -52.6, 31.4, 1.95);
    addOpenWall(0.22, 6.0, -46.4, 31.4, 1.95);
    addStainlessTable(3.6, 1.5, -56.0, 31.2, 0.78);
    addStainlessTable(3.4, 0.9, -49.5, 29.4, 1.15);
    addRoomFloorLabel("MEETING", "CONTROL", 4.6, 1.8, -52.8, 33.2, "#f8fafc", "#475569");

    addFloorTile(11.0, 5.8, -40.8, 31.4, 0xdbeafe);
    addOpenWall(9.2, 0.22, -41.6, 28.4, 1.95);
    addOpenWall(0.22, 5.8, -40.8, 31.4, 1.85);
    addOpenWall(0.22, 6.0, -35.2, 31.4, 1.95);
    for (let sx = -45.2; sx <= -36.4; sx += 1.75) {
      if (Math.abs(sx + 40.8) < 0.5) continue;
      const stall = new THREE.Mesh(new THREE.BoxGeometry(1.35, 1.55, 1.8), bohWallMat);
      stall.position.set(sx, F2Y + 1.0, 33.3);
      bohGroup.add(stall);
    }
    addStainlessTable(3.8, 0.65, -43.6, 29.1, 0.85);
    addStainlessTable(3.8, 0.65, -38.0, 29.1, 0.85);
    addRoomFloorLabel("RESTROOMS", "ห้องน้ำชาย-หญิง", 4.8, 1.7, -40.8, 31.0, "#eff6ff", "#0284c7");

    addOpenWall(0.22, 6.2, -29.8, 31.4, 1.95);
    addOpenWall(0.22, 6.2, -21.2, 31.4, 1.95);
    for (let st = 0; st < 7; st++) {
      const step = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.22 * (st + 1), 0.55), darkSteelMat);
      step.position.set(-32.5, F2Y + 0.2 + 0.11 * (st + 1), 29.2 + st * 0.62);
      bohGroup.add(step);
    }
    const youAreHereDisc = new THREE.Mesh(
      new THREE.PlaneGeometry(4.8, 4.8),
      new THREE.MeshBasicMaterial({ map: makeYouAreHereTexture(), transparent: true })
    );
    youAreHereDisc.rotation.x = -Math.PI / 2;
    youAreHereDisc.position.set(-25.6, F2Y + 0.32, 31.4);
    bohGroup.add(youAreHereDisc);

    const greenServiceMat = new THREE.MeshStandardMaterial({ color: 0x65a30d, roughness: 0.42 });
    const chillerTrimMat = new THREE.MeshStandardMaterial({ color: 0x0ea5e9, roughness: 0.36 });
    const sneezeGlassMat = new THREE.MeshStandardMaterial({
      color: 0xf0fdf4,
      transparent: true,
      opacity: 0.6
    });

    for (let bx = -16.0; bx <= -0.4; bx += 2.6) {
      const counterSeg = new THREE.Mesh(new THREE.BoxGeometry(2.42, 1.18, 1.15), greenServiceMat);
      counterSeg.position.set(bx, F2Y + 0.82, 25.7);
      counterSeg.castShadow = true;
      bohGroup.add(counterSeg);

      const glassTop = new THREE.Mesh(new THREE.BoxGeometry(2.36, 0.42, 1.02), sneezeGlassMat);
      glassTop.position.set(bx, F2Y + 1.62, 25.7);
      bohGroup.add(glassTop);
    }

    [-0.65, 0.65].forEach((dx) => {
      const swingDoor = new THREE.Mesh(new THREE.BoxGeometry(1.15, 1.9, 0.14), coldDoorMat);
      swingDoor.position.set(2.3 + dx, F2Y + 1.18, 26.2);
      swingDoor.rotation.y = dx < 0 ? 0.22 : -0.22;
      bohGroup.add(swingDoor);
    });

    for (let rx = 5.3; rx <= 37.3; rx += 3.2) {
      const isMeatSide = rx < 21.0;
      const deckBase = new THREE.Mesh(
        new THREE.BoxGeometry(3.02, 1.85, 1.18),
        chillerCaseMat
      );
      deckBase.position.set(rx, F2Y + 1.15, 25.7);
      deckBase.castShadow = true;
      bohGroup.add(deckBase);

      const canopyStrip = new THREE.Mesh(
        new THREE.BoxGeometry(3.04, 0.26, 1.24),
        isMeatSide ? greenServiceMat : chillerTrimMat
      );
      canopyStrip.position.set(rx, F2Y + 2.15, 25.7);
      bohGroup.add(canopyStrip);
    }

    addFloorTile(19.3, 8.0, -8.85, 30.5, 0xfef9c3);
    addOpenWall(0.24, 8.0, -18.5, 30.5, 2.05);
    addOpenWall(15.2, 0.24, -10.9, 26.5, 2.05);
    addOpenWall(0.24, 5.6, -2.8, 29.3, 2.0);
    addOpenWall(0.24, 5.8, 0.8, 29.4, 2.05);

    const ovenBodyMat = new THREE.MeshStandardMaterial({
      color: 0x78350f,
      emissive: 0x451a03,
      emissiveIntensity: 0.35,
      roughness: 0.38
    });
    const ovenGlowMat = new THREE.MeshBasicMaterial({ color: 0xfbbf24 });
    [-16.8, -14.6, -12.4].forEach((ox) => {
      const ov = new THREE.Mesh(new THREE.BoxGeometry(1.85, 2.15, 1.65), ovenBodyMat);
      ov.position.set(ox, F2Y + 1.3, 33.3);
      ov.castShadow = true;
      bohGroup.add(ov);

      const win = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.85, 0.08), ovenGlowMat);
      win.position.set(ox, F2Y + 1.48, 32.44);
      bohGroup.add(win);
    });
    const ovenHood = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.45, 2.1), stainlessMat);
    ovenHood.position.set(-14.6, F2Y + 2.48, 33.2);
    bohGroup.add(ovenHood);

    [-17.3, -17.3].forEach((px, idx) => {
      const proofer = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.95, 1.6), stainlessMat);
      proofer.position.set(px, F2Y + 1.2, 28.0 + idx * 2.1);
      proofer.castShadow = true;
      bohGroup.add(proofer);
    });
    addStainlessTable(3.4, 1.35, -13.2, 29.2, 0.9);
    addStainlessTable(3.4, 1.35, -8.4, 29.2, 0.9);
    addStainlessTable(2.6, 1.2, -1.0, 28.6, 0.9);
    addStainlessTable(3.2, 1.1, -6.2, 33.5, 0.9);
    addRoomFloorLabel("BAKERY PREP", "ห้องเตรียม & เตาอบ", 5.2, 1.85, -8.8, 31.3, "#fefce8", "#d97706");

    const southExitBox = new THREE.Mesh(new THREE.BoxGeometry(3.4, 2.1, 2.4), bohWallMat);
    southExitBox.position.set(1.8, F2Y + 1.25, 35.4);
    bohGroup.add(southExitBox);
    for (let s = 0; s < 5; s++) {
      const stp = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.25, 0.42), darkSteelMat);
      stp.position.set(1.8, F2Y + 0.9 - s * 0.18, 34.4 + s * 0.44);
      bohGroup.add(stp);
    }
    addExitMarker(1.8, 34.2, Math.PI);
    addFireExtinguisherPost(0.4, 34.1);

    function buildColdOrPrepBay({
      x1,
      x2,
      z1 = 26.6,
      z2 = 32.1,
      floorHex,
      title,
      sub,
      badgeBg,
      badgeAccent,
      crateHex,
      isColdRoom = true
    }) {
      const cx = (x1 + x2) * 0.5;
      const cz = (z1 + z2) * 0.5;
      const w = x2 - x1;
      const d = z2 - z1;

      addFloorTile(w - 0.12, d - 0.12, cx, cz, floorHex);
      addOpenWall(0.26, d, x1, cz, 2.12, isColdRoom);
      addOpenWall(0.26, d, x2, cz, 2.12, isColdRoom);
      addOpenWall(w, 0.26, cx, z1, 2.12, isColdRoom);

      const sideSegW = (w - 1.8) * 0.5;
      addOpenWall(sideSegW, 0.26, x1 + sideSegW * 0.5, z2, 2.12, isColdRoom);
      addOpenWall(sideSegW, 0.26, x2 - sideSegW * 0.5, z2, 2.12, isColdRoom);

      if (isColdRoom) {
        const door = new THREE.Mesh(new THREE.BoxGeometry(1.75, 1.95, 0.18), coldDoorMat);
        door.position.set(cx + 0.85, F2Y + 1.22, z2 + 0.18);
        door.castShadow = true;
        bohGroup.add(door);

        const evap = new THREE.Mesh(
          new THREE.BoxGeometry(2.2, 0.55, 0.75),
          new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.3, metalness: 0.3 })
        );
        evap.position.set(cx, F2Y + 1.98, z1 + 0.55);
        bohGroup.add(evap);

        const crateMat = new THREE.MeshStandardMaterial({ color: crateHex, roughness: 0.45 });
        [x1 + 0.78, x2 - 0.78].forEach((rx) => {
          const rack = new THREE.Mesh(new THREE.BoxGeometry(0.95, 1.7, d - 1.5), darkSteelMat);
          rack.position.set(rx, F2Y + 1.08, cz - 0.2);
          bohGroup.add(rack);

          [0.65, 1.25, 1.82].forEach((cy) => {
            const crate = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.34, d - 1.9), crateMat);
            crate.position.set(rx, F2Y + cy, cz - 0.2);
            crate.castShadow = true;
            bohGroup.add(crate);
          });
        });
      } else {
        addStainlessTable(2.6, 1.15, cx - 0.6, cz - 0.9, 0.9);
        addStainlessTable(2.6, 1.15, cx + 0.5, cz + 0.9, 0.9);
      }

      addRoomFloorLabel(title, sub, Math.min(w - 0.7, 4.4), 1.65, cx, cz + 0.25, badgeBg, badgeAccent);
    }

    buildColdOrPrepBay({
      x1: 3.8,
      x2: 9.4,
      floorHex: 0xffe4e6,
      title: "MEAT PREP",
      sub: "ตัดแต่งเนื้อ",
      badgeBg: "#fff1f2",
      badgeAccent: "#e11d48",
      crateHex: 0xf43f5e,
      isColdRoom: false
    });

    buildColdOrPrepBay({
      x1: 9.4,
      x2: 14.8,
      floorHex: 0xfce7f3,
      title: "MEAT COOLER",
      sub: "0–4°C • 20.8 m²",
      badgeBg: "#fff1f2",
      badgeAccent: "#be123c",
      crateHex: 0xe11d48,
      isColdRoom: true
    });

    buildColdOrPrepBay({
      x1: 14.8,
      x2: 19.8,
      floorHex: 0xdbeafe,
      title: "MEAT FREEZER",
      sub: "-18°C • 18.7 m²",
      badgeBg: "#eff6ff",
      badgeAccent: "#1d4ed8",
      crateHex: 0x3b82f6,
      isColdRoom: true
    });

    buildColdOrPrepBay({
      x1: 19.8,
      x2: 25.4,
      floorHex: 0xdcfce7,
      title: "PRODUCE",
      sub: "COOLER • 20.8 m²",
      badgeBg: "#f0fdf4",
      badgeAccent: "#15803d",
      crateHex: 0x22c55e,
      isColdRoom: true
    });

    addFloorTile(13.0, 5.5, 31.9, 29.35, 0xe0f2fe);
    addOpenWall(13.0, 0.24, 31.9, 26.6, 2.05, false);
    addOpenWall(0.24, 5.5, 38.4, 29.35, 2.05, false);
    addStainlessTable(3.6, 1.2, 31.8, 28.0, 0.9);
    addStainlessTable(3.2, 1.1, 35.8, 28.0, 0.9);
    const iceBin = new THREE.Mesh(
      new THREE.BoxGeometry(1.7, 1.75, 1.35),
      new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.3, metalness: 0.35 })
    );
    iceBin.position.set(37.0, F2Y + 1.1, 30.8);
    iceBin.castShadow = true;
    bohGroup.add(iceBin);
    addRoomFloorLabel("SEAFOOD SERVICE", "เตรียมปลา & น้ำแข็ง", 5.2, 1.65, 33.4, 30.1, "#f0f9ff", "#0284c7");

    addOpenWall(4.4, 0.24, 27.6, 29.8, 2.08, true);
    addOpenWall(0.24, 2.3, 29.8, 30.95, 2.08, true);
    addOpenWall(2.8, 0.24, 26.8, 32.1, 2.08, true);
    const sfFreezerCrate = new THREE.Mesh(
      new THREE.BoxGeometry(2.6, 1.1, 0.9),
      new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.4 })
    );
    sfFreezerCrate.position.set(27.5, F2Y + 0.8, 30.9);
    bohGroup.add(sfFreezerCrate);

    addFloorTile(7.6, 5.0, 42.2, 28.1, 0xf1f5f9);
    addOpenWall(7.6, 0.24, 42.2, 25.6, 2.05, false);
    addOpenWall(0.24, 8.9, 46.0, 30.05, 2.08, true);
    addStainlessTable(2.8, 1.1, 42.2, 27.8, 0.9);

    buildColdOrPrepBay({
      x1: 38.4,
      x2: 46.0,
      z1: 30.6,
      z2: 34.5,
      floorHex: 0xcffafe,
      title: "SEAFOOD",
      sub: "COOLER • 14.3 m²",
      badgeBg: "#ecfeff",
      badgeAccent: "#0891b2",
      crateHex: 0x06b6d4,
      isColdRoom: true
    });
    addExitMarker(46.2, 33.4, -Math.PI * 0.5);
    addFireExtinguisherPost(37.8, 32.4);
    addFireExtinguisherPost(19.8, 32.5);
    addFireExtinguisherPost(9.4, 32.5);

    const evacCorridorFloor = new THREE.Mesh(
      new THREE.PlaneGeometry(35.0, 2.35),
      new THREE.MeshBasicMaterial({ map: makeEvacCorridorTexture() })
    );
    evacCorridorFloor.rotation.x = -Math.PI / 2;
    evacCorridorFloor.position.set(20.7, F2Y + 0.25, 33.4);
    bohGroup.add(evacCorridorFloor);

    lotusMasterGroup.add(bohGroup);

    // Glowing 3D Zone Spotlight Frames for Sequential Department Walkthrough (Slides 4–9)
    const zoneSpotlights = {};
    const spotlightMats = [];
    function createZoneSpotlight(key, cx, cz, w, d, hexColor) {
      const g = new THREE.Group();
      const mat = new THREE.MeshBasicMaterial({
        color: hexColor,
        transparent: true,
        opacity: 0.85
      });
      spotlightMats.push(mat);
      const t = 0.22;
      const h = 0.16;
      [
        [w + t, h, t, 0, -d * 0.5],
        [w + t, h, t, 0, d * 0.5],
        [t, h, d, -w * 0.5, 0],
        [t, h, d, w * 0.5, 0]
      ].forEach(([bw, bh, bd, rx, rz]) => {
        const bar = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, bd), mat);
        bar.position.set(rx, 0, rz);
        g.add(bar);
      });
      g.position.set(cx, F2Y + 0.34, cz);
      g.visible = false;
      lotusMasterGroup.add(g);
      zoneSpotlights[key] = g;
    }

    createZoneSpotlight("fresh", 2.4, 18.0, 36.2, 16.8, 0x00f5e4);
    createZoneSpotlight("bakery", -13.2, 17.5, 3.8, 15.2, 0xfbbf24);
    createZoneSpotlight("produce", -7.45, 17.5, 8.3, 15.2, 0x22c55e);
    createZoneSpotlight("meat", -1.2, 17.5, 4.3, 15.2, 0xf43f5e);
    createZoneSpotlight("seafood", 8.2, 17.5, 13.8, 15.2, 0x38bdf8);
    createZoneSpotlight("coldroom", 13.8, 30.5, 65.2, 8.6, 0x22d3ee);

    const backroomFloor = new THREE.Mesh(
      new THREE.BoxGeometry(18.0, 0.1, 66.0),
      new THREE.MeshStandardMaterial({ color: 0xdbe2e6, roughness: 0.82 })
    );
    backroomFloor.position.set(50.0, F2Y + 0.22, 0);
    lotusMasterGroup.add(backroomFloor);

    const rackMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.65 });
    for (let rz = -22; rz <= 18; rz += 6.5) {
      const rack = new THREE.Mesh(new THREE.BoxGeometry(9.5, 2.2, 1.4), rackMat);
      rack.position.set(48.5, F2Y + 1.3, rz);
      lotusMasterGroup.add(rack);
    }

    // Exterior Upper Shell
    const upperShell = new THREE.Group();
    const shellMats = [];
    function regShellMat(mat) {
      mat.transparent = true;
      mat.userData = { baseOpacity: mat.opacity !== undefined ? mat.opacity : 1 };
      shellMats.push(mat);
      return mat;
    }

    const solarRoofTex = makeSolarRoofTexture();
    const upperBody = new THREE.Mesh(
      new THREE.BoxGeometry(120.2, 11.2, 70.2),
      regShellMat(new THREE.MeshStandardMaterial({ color: 0x7d878c, roughness: 0.68, opacity: 1 }))
    );
    upperBody.position.set(0, 11.0, 0);
    upperBody.castShadow = true;
    upperBody.receiveShadow = true;
    upperShell.add(upperBody);

    const slabBandMat = regShellMat(
      new THREE.MeshStandardMaterial({ color: 0x525c62, roughness: 0.6, opacity: 1 })
    );
    [5.5, 11.0].forEach((fy) => {
      const band = new THREE.Mesh(new THREE.BoxGeometry(120.8, 0.45, 70.8), slabBandMat);
      band.position.set(0, fy, 0);
      upperShell.add(band);
    });

    const pilasterMat = regShellMat(
      new THREE.MeshStandardMaterial({ color: 0x959fa4, roughness: 0.65, opacity: 1 })
    );
    for (let x = -50; x <= 50; x += 10) {
      [-35.2, 35.2].forEach((pz) => {
        const p = new THREE.Mesh(new THREE.BoxGeometry(0.9, 11.2, 0.55), pilasterMat);
        p.position.set(x, 11.0, pz);
        upperShell.add(p);
      });
    }

    const whiteFrontWing = new THREE.Mesh(
      new THREE.BoxGeometry(0.6, 11.0, 41.5),
      regShellMat(
        new THREE.MeshStandardMaterial({ map: makeTenantBaysTexture(), roughness: 0.55, opacity: 1 })
      )
    );
    whiteFrontWing.position.set(-60.2, 11.0, 13.8);
    upperShell.add(whiteFrontWing);

    const westLotusSign = new THREE.Mesh(
      new THREE.BoxGeometry(0.7, 7.5, 22.5),
      regShellMat(new THREE.MeshBasicMaterial({ map: makeLotusFacadeTexture(), opacity: 1 }))
    );
    westLotusSign.position.set(-60.3, 11.8, -19.5);
    upperShell.add(westLotusSign);

    const mrDiySign = new THREE.Mesh(
      new THREE.BoxGeometry(16.0, 6.2, 0.6),
      regShellMat(new THREE.MeshBasicMaterial({ map: makeMrDiyTexture(), opacity: 1 }))
    );
    mrDiySign.position.set(-34.0, 13.4, -35.3);
    upperShell.add(mrDiySign);

    const roofDeck = new THREE.Mesh(
      new THREE.BoxGeometry(119.4, 0.4, 69.4),
      regShellMat(
        new THREE.MeshStandardMaterial({
          map: solarRoofTex,
          roughness: 0.45,
          metalness: 0.15,
          opacity: 1
        })
      )
    );
    roofDeck.position.set(0, 16.7, 0);
    upperShell.add(roofDeck);

    const tealParapetMat = regShellMat(
      new THREE.MeshStandardMaterial({
        color: 0x00b4a9,
        emissive: 0x00665e,
        emissiveIntensity: 0.55,
        roughness: 0.32,
        opacity: 1
      })
    );
    [
      [121.2, 1.5, 1.2, 0, 17.35, -35.0],
      [121.2, 1.5, 1.2, 0, 17.35, 35.0],
      [1.2, 1.5, 71.2, -60.0, 17.35, 0],
      [1.2, 1.5, 71.2, 60.0, 17.35, 0]
    ].forEach(([w, h, d, x, y, z]) => {
      const p = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), tealParapetMat);
      p.position.set(x, y, z);
      upperShell.add(p);
    });
    lotusMasterGroup.add(upperShell);

    // Pylons & Trees at Lotus's Frontage
    const tallPylonBoard = new THREE.Mesh(
      new THREE.BoxGeometry(1.2, 6.8, 13.5),
      new THREE.MeshBasicMaterial({ map: makePylonTexture(true) })
    );
    tallPylonBoard.position.set(-68.0, 17.5, -24.5);
    tallPylonBoard.castShadow = true;
    lotusMasterGroup.add(tallPylonBoard);

    const tallPole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.65, 0.85, 14.5, 12),
      new THREE.MeshStandardMaterial({ color: 0x64748b })
    );
    tallPole.position.set(-68.0, 7.25, -24.5);
    lotusMasterGroup.add(tallPole);

    const welcomeSign = new THREE.Mesh(
      new THREE.BoxGeometry(0.8, 7.5, 3.8),
      new THREE.MeshBasicMaterial({ map: makePylonTexture(false) })
    );
    welcomeSign.position.set(-66.5, 4.1, -13.5);
    lotusMasterGroup.add(welcomeSign);

    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x4a3525 });
    const crownMat = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.68 });
    [
      [-67, -4, 1.0],
      [-67, 26, 0.95],
      [-45, 45, 0.9],
      [10, 45, 0.95],
      [62, -42, 0.9]
    ].forEach(([tx, tz, s]) => {
      const tg = new THREE.Group();
      const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.5, 3.4, 8), trunkMat);
      tr.position.y = 1.7;
      tg.add(tr);
      const cr = new THREE.Mesh(new THREE.DodecahedronGeometry(3.2 * s, 1), crownMat);
      cr.position.y = 5.4 * s;
      cr.castShadow = true;
      tg.add(cr);
      tg.position.set(tx, 0.3, tz);
      lotusMasterGroup.add(tg);
    });

    // 1:1 Dimension Rulers on Lotus's (Warm Stone #ded8ce on Dark Charcoal Ground!)
    const dimGroup = new THREE.Group();
    const dimLineMat = new THREE.MeshBasicMaterial({ color: 0xded8ce });

    const lenBar = new THREE.Mesh(new THREE.BoxGeometry(120.0, 0.25, 0.35), dimLineMat);
    lenBar.position.set(0, 0.5, 40.0);
    dimGroup.add(lenBar);
    for (let x = -60; x <= 60; x += 10) {
      const isEnd = Math.abs(x) === 60;
      const tick = new THREE.Mesh(
        new THREE.BoxGeometry(isEnd ? 0.45 : 0.22, 0.25, isEnd ? 4.5 : 1.6),
        dimLineMat
      );
      tick.position.set(x, 0.5, isEnd ? 38.0 : 39.2);
      dimGroup.add(tick);
    }

    const widBar = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.25, 70.0), dimLineMat);
    widBar.position.set(-68.5, 0.5, 0);
    dimGroup.add(widBar);
    for (let z = -35; z <= 35; z += 10) {
      const widTick = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.25, 0.22), dimLineMat);
      widTick.position.set(-67.6, 0.5, z);
      dimGroup.add(widTick);
    }

    const hgtBar = new THREE.Mesh(new THREE.BoxGeometry(0.38, 17.6, 0.38), dimLineMat);
    hgtBar.position.set(-62.0, 9.2, 37.0);
    dimGroup.add(hgtBar);
    [0.4, 5.5, 11.0, 16.5, 18.0].forEach((hy) => {
      const hTick = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.28, 2.2), dimLineMat);
      hTick.position.set(-62.0, hy, 37.0);
      dimGroup.add(hTick);
    });
    lotusMasterGroup.add(dimGroup);

    // =========================================================================
    // PART C: COMPETITOR 1 — CENTRAL LADPRAO (Muted Warm Gold Parcel)
    // =========================================================================
    const centralPts2D = [
      [42, -182],
      [202, -468],
      [66, -544],
      [-4, -418],
      [-66, -402],
      [-52, -316],
      [-102, -312],
      [-96, -226],
      [-30, -218]
    ];

    const centralShape = new THREE.Shape();
    centralPts2D.forEach(([px, pz], idx) => {
      if (idx === 0) centralShape.moveTo(px, pz);
      else centralShape.lineTo(px, pz);
    });
    centralShape.closePath();

    const centralParcelGeo = new THREE.ExtrudeGeometry(centralShape, {
      depth: 1.4,
      bevelEnabled: false
    });
    centralParcelGeo.rotateX(Math.PI / 2);
    const centralParcelMesh = new THREE.Mesh(
      centralParcelGeo,
      new THREE.MeshStandardMaterial({
        color: 0x8f733e,
        roughness: 0.78
      })
    );
    centralParcelMesh.position.y = 1.6;
    centralParcelMesh.receiveShadow = true;
    world.add(centralParcelMesh);

    const centralBound3D = [...centralPts2D, centralPts2D[0]].map(
      ([px, pz]) => new THREE.Vector3(px, 2.6, pz)
    );
    for (let i = 0; i < centralPts2D.length; i++) {
      const seg = new THREE.LineCurve3(centralBound3D[i], centralBound3D[i + 1]);
      world.add(
        new THREE.Mesh(
          new THREE.TubeGeometry(seg, 8, 1.35, 8, false),
          new THREE.MeshBasicMaterial({ color: 0xd4a857 })
        )
      );
      const vDot = new THREE.Mesh(
        new THREE.CylinderGeometry(3.4, 3.4, 1.8, 16),
        new THREE.MeshBasicMaterial({ color: 0xded8ce })
      );
      vDot.position.set(centralPts2D[i][0], 3.0, centralPts2D[i][1]);
      world.add(vDot);
    }

    const centralDeptGroup = new THREE.Group();
    const deptBody = new THREE.Mesh(
      new THREE.BoxGeometry(88, 28, 128),
      new THREE.MeshStandardMaterial({ color: 0x5c626e, roughness: 0.52 })
    );
    deptBody.position.y = 14;
    deptBody.castShadow = true;
    centralDeptGroup.add(deptBody);

    const hippedRoof = new THREE.Mesh(
      new THREE.ConeGeometry(72, 9, 4),
      new THREE.MeshStandardMaterial({ color: 0x6e737d, roughness: 0.6 })
    );
    hippedRoof.rotation.y = Math.PI / 4;
    hippedRoof.scale.set(0.86, 1, 1.24);
    hippedRoof.position.y = 32.5;
    centralDeptGroup.add(hippedRoof);

    const centralAmberRim = new THREE.Mesh(
      new THREE.BoxGeometry(90.5, 2.0, 130.5),
      new THREE.MeshStandardMaterial({
        color: 0xd4a857,
        emissive: 0x8a6726,
        emissiveIntensity: 0.65,
        roughness: 0.35
      })
    );
    centralAmberRim.position.y = 27.2;
    centralDeptGroup.add(centralAmberRim);
    centralDeptGroup.position.set(116, 1.6, -424);
    centralDeptGroup.rotation.y = -0.51;
    world.add(centralDeptGroup);

    const centralPlazaGroup = new THREE.Group();
    const plazaBody = new THREE.Mesh(
      new THREE.BoxGeometry(68, 24, 148),
      new THREE.MeshStandardMaterial({ color: 0x6c727e, roughness: 0.48 })
    );
    plazaBody.position.y = 12;
    plazaBody.castShadow = true;
    centralPlazaGroup.add(plazaBody);
    const plazaSkylight = new THREE.Mesh(
      new THREE.BoxGeometry(36, 3.2, 114),
      new THREE.MeshStandardMaterial({ color: 0xded8ce, roughness: 0.35 })
    );
    plazaSkylight.position.y = 25.6;
    centralPlazaGroup.add(plazaSkylight);

    const topsHallBlock = new THREE.Mesh(
      new THREE.BoxGeometry(71.5, 7.8, 76),
      new THREE.MeshStandardMaterial({
        color: 0xc96b78,
        emissive: 0x7d3842,
        emissiveIntensity: 0.55,
        roughness: 0.35
      })
    );
    topsHallBlock.position.set(2.0, 4.2, 18.0);
    centralPlazaGroup.add(topsHallBlock);

    const topsGoldTrim = new THREE.Mesh(
      new THREE.BoxGeometry(73.0, 1.2, 78.0),
      new THREE.MeshBasicMaterial({ color: 0xd4a857 })
    );
    topsGoldTrim.position.set(2.0, 8.4, 18.0);
    centralPlazaGroup.add(topsGoldTrim);

    centralPlazaGroup.position.set(38, 1.6, -285);
    centralPlazaGroup.rotation.y = -0.51;
    world.add(centralPlazaGroup);

    const centralParking = new THREE.Mesh(
      new THREE.BoxGeometry(52, 21, 165),
      new THREE.MeshStandardMaterial({ color: 0x454952, roughness: 0.65 })
    );
    centralParking.position.set(36, 12.1, -445);
    centralParking.rotation.y = -0.51;
    centralParking.castShadow = true;
    world.add(centralParking);

    const centralSWBlock = new THREE.Mesh(
      new THREE.BoxGeometry(62, 20, 64),
      new THREE.MeshStandardMaterial({ color: 0x4b4f58, roughness: 0.6 })
    );
    centralSWBlock.position.set(-54, 11.6, -266);
    centralSWBlock.rotation.y = -0.08;
    centralSWBlock.castShadow = true;
    world.add(centralSWBlock);

    const skywalkBridge = new THREE.Mesh(
      new THREE.BoxGeometry(42, 3.2, 6.5),
      new THREE.MeshStandardMaterial({ color: 0xc5bdb1, roughness: 0.4 })
    );
    skywalkBridge.position.set(112, 14.5, -310);
    skywalkBridge.rotation.y = -0.51;
    skywalkBridge.castShadow = true;
    world.add(skywalkBridge);

    // =========================================================================
    // PART D: COMPETITOR 2 — BIG C EXTRA LADPRAO 2 (Muted Coral-Rose Parcel)
    // =========================================================================
    const bigCPts2D = [
      [797, 479],
      [770, 440],
      [781, 258],
      [984, 241],
      [1008, 447],
      [838, 460]
    ];

    const bigCParcelShape = new THREE.Shape();
    bigCPts2D.forEach(([px, pz], idx) => {
      if (idx === 0) bigCParcelShape.moveTo(px, pz);
      else bigCParcelShape.lineTo(px, pz);
    });
    bigCParcelShape.closePath();

    const bigCParcelGeo = new THREE.ExtrudeGeometry(bigCParcelShape, {
      depth: 1.4,
      bevelEnabled: false
    });
    bigCParcelGeo.rotateX(Math.PI / 2);
    const bigCParcelMesh = new THREE.Mesh(
      bigCParcelGeo,
      new THREE.MeshStandardMaterial({
        color: 0x7d454e,
        roughness: 0.78
      })
    );
    bigCParcelMesh.position.y = 1.6;
    bigCParcelMesh.receiveShadow = true;
    world.add(bigCParcelMesh);

    const bigCBound3D = [...bigCPts2D, bigCPts2D[0]].map(
      ([px, pz]) => new THREE.Vector3(px, 2.6, pz)
    );
    for (let i = 0; i < bigCPts2D.length; i++) {
      const seg = new THREE.LineCurve3(bigCBound3D[i], bigCBound3D[i + 1]);
      world.add(
        new THREE.Mesh(
          new THREE.TubeGeometry(seg, 8, 1.35, 8, false),
          new THREE.MeshBasicMaterial({ color: 0xc96b78 })
        )
      );
      const cDot = new THREE.Mesh(
        new THREE.CylinderGeometry(3.4, 3.4, 1.8, 16),
        new THREE.MeshBasicMaterial({ color: 0xded8ce })
      );
      cDot.position.set(bigCPts2D[i][0], 3.0, bigCPts2D[i][1]);
      world.add(cDot);
    }

    const bigCWestWing = new THREE.Group();
    const westBody = new THREE.Mesh(
      new THREE.BoxGeometry(86, 15, 122),
      new THREE.MeshStandardMaterial({ color: 0x525762, roughness: 0.58 })
    );
    westBody.position.y = 7.5;
    westBody.castShadow = true;
    bigCWestWing.add(westBody);
    const westRoof = new THREE.Mesh(
      new THREE.BoxGeometry(84, 0.6, 120),
      new THREE.MeshStandardMaterial({ map: solarRoofTex, roughness: 0.45 })
    );
    westRoof.position.y = 15.3;
    bigCWestWing.add(westRoof);
    bigCWestWing.position.set(828, 1.6, 362);
    bigCWestWing.rotation.y = 0.52;
    world.add(bigCWestWing);

    const bigCMainHall = new THREE.Group();
    const mainBody = new THREE.Mesh(
      new THREE.BoxGeometry(92, 16.5, 146),
      new THREE.MeshStandardMaterial({ color: 0x626875, roughness: 0.55 })
    );
    mainBody.position.y = 8.25;
    mainBody.castShadow = true;
    bigCMainHall.add(mainBody);
    const mainRoof = new THREE.Mesh(
      new THREE.BoxGeometry(90, 0.7, 144),
      new THREE.MeshStandardMaterial({ map: solarRoofTex, roughness: 0.45 })
    );
    mainRoof.position.y = 16.9;
    bigCMainHall.add(mainRoof);
    const bigCTrim = new THREE.Mesh(
      new THREE.BoxGeometry(94.5, 2.0, 148.5),
      new THREE.MeshStandardMaterial({
        color: 0xc96b78,
        emissive: 0x7d3842,
        emissiveIntensity: 0.65,
        roughness: 0.35
      })
    );
    bigCTrim.position.y = 15.8;
    bigCMainHall.add(bigCTrim);
    bigCMainHall.position.set(918, 1.6, 366);
    bigCMainHall.rotation.y = 0.52;
    world.add(bigCMainHall);

    const bigCEastWing = new THREE.Mesh(
      new THREE.BoxGeometry(46, 14, 94),
      new THREE.MeshStandardMaterial({ map: solarRoofTex, roughness: 0.5 })
    );
    bigCEastWing.position.set(976, 8.6, 386);
    bigCEastWing.rotation.y = 0.52;
    bigCEastWing.castShadow = true;
    world.add(bigCEastWing);

    const canopyMat = new THREE.MeshStandardMaterial({ color: 0x7c828f, roughness: 0.5 });
    for (let i = 0; i < 9; i++) {
      const canopy = new THREE.Mesh(new THREE.BoxGeometry(14, 5.2, 42), canopyMat);
      canopy.position.set(818 + i * 19.5, 4.2, 276 - i * 1.6);
      canopy.rotation.y = -0.08;
      canopy.castShadow = true;
      world.add(canopy);
    }

    // =========================================================================
    // PART E: MEASURED 1.59 KM ROUTE RIBBON (Warm Stone & Muted Gold)
    // =========================================================================
    const slide3RouteGroup = new THREE.Group();
    const lotusFrontWorld = localToWorld(-68, 1.8, -8);

    const measuredRouteCurve = new THREE.CatmullRomCurve3(
      [
        new THREE.Vector3(lotusFrontWorld.x, 2.2, lotusFrontWorld.z),
        new THREE.Vector3(160, 2.2, -300),
        new THREE.Vector3(78, 2.2, -148),
        new THREE.Vector3(-8, 2.2, 2),
        new THREE.Vector3(285, 2.2, 176),
        new THREE.Vector3(545, 2.2, 330),
        new THREE.Vector3(797, 2.2, 479)
      ],
      false,
      "catmullrom",
      0.1
    );

    const routeShadowRibbon = new THREE.Mesh(
      new THREE.TubeGeometry(measuredRouteCurve, 140, 4.2, 8, false),
      new THREE.MeshBasicMaterial({ color: 0x161719 })
    );
    routeShadowRibbon.scale.y = 0.25;
    routeShadowRibbon.position.y = 1.6;
    slide3RouteGroup.add(routeShadowRibbon);

    const routeGoldTube = new THREE.Mesh(
      new THREE.TubeGeometry(measuredRouteCurve, 140, 2.5, 10, false),
      new THREE.MeshBasicMaterial({ color: 0xded8ce })
    );
    routeGoldTube.position.y = 1.3;
    slide3RouteGroup.add(routeGoldTube);

    [0.0, 0.314, 0.629, 1.0].forEach((mt) => {
      const mp = measuredRouteCurve.getPointAt(mt);
      const dot = new THREE.Mesh(
        new THREE.CylinderGeometry(6.5, 6.5, 2.6, 20),
        new THREE.MeshBasicMaterial({ color: 0xd4a857 })
      );
      dot.position.set(mp.x, 3.8, mp.z);
      slide3RouteGroup.add(dot);
    });

    const routePulseOrb = new THREE.Mesh(
      new THREE.SphereGeometry(6.2, 16, 16),
      new THREE.MeshBasicMaterial({ color: 0x6fa39c })
    );
    slide3RouteGroup.add(routePulseOrb);
    world.add(slide3RouteGroup);

    // Human-Scale 1:1 Vehicles across Highways
    const vehicles = [];
    const carGeo = new THREE.BoxGeometry(1.9, 1.5, 4.7);
    const carColors = [0xf4f3ef, 0xc5bdb1, 0x6fa39c, 0xd4a857];
    let cIdx = 0;

    carRoutes.forEach(({ curve, dir, count, speed }) => {
      for (let i = 0; i < count; i++) {
        const mesh = new THREE.Mesh(
          carGeo,
          new THREE.MeshStandardMaterial({
            color: carColors[cIdx++ % carColors.length],
            roughness: 0.35
          })
        );
        world.add(mesh);
        vehicles.push({
          curve,
          mesh,
          t: (i / count) % 1,
          speed: speed * dir * (0.9 + (i % 3) * 0.1),
          laneShift: (i % 2 === 0 ? -1 : 1) * 3.2
        });
      }
    });

    // =========================================================================
    // PART F: UNIFIED 3D PINS
    // =========================================================================
    const p050 = measuredRouteCurve.getPointAt(0.314);
    const p100 = measuredRouteCurve.getPointAt(0.629);

    const ALL_PINS = [
      {
        stage: "slide2",
        modes: ["exterior"],
        cls: "pin-3d",
        color: "#6fa39c",
        label: "🛣️ ติด ถ.พหลโยธิน & รถไฟฟ้า BTS",
        pos: localToWorld(-76.0, 2.5, 34.0)
      },
      {
        stage: "slide2",
        modes: ["exterior"],
        cls: "pin-3d",
        color: "#d4a857",
        label: "🏪 ด้านหน้า: CQK • Watsons • Fuji",
        pos: localToWorld(-52.0, 19.5, -18.0)
      },
      {
        stage: "slide2",
        modes: ["exterior"],
        cls: "pin-3d pin-dim",
        label: "⬅ หน้ากว้าง 70 ม.",
        pos: localToWorld(-68.5, 2.5, -8.0)
      },
      {
        stage: "slide2",
        modes: ["exterior"],
        cls: "pin-3d pin-dim",
        label: "↔ ความยาว 120 ม.",
        pos: localToWorld(12.0, 2.5, 40.0)
      },
      {
        stage: "slide2",
        modes: ["exterior"],
        cls: "pin-3d pin-dim",
        label: "↕ สูง 3 ชั้น (18 ม.)",
        pos: localToWorld(-62.0, 20.2, 37.0)
      },
      {
        stage: "slide2",
        modes: ["floor2"],
        cls: "pin-3d",
        color: "#38bdf8",
        label: "🏢 โซนพลาซ่าด้านหน้า",
        pos: localToWorld(-31.0, 9.5, -4.0)
      },
      {
        stage: "slide2",
        modes: ["floor2"],
        cls: "pin-3d",
        color: "#6fa39c",
        label: "💳 แคชเชียร์ 16 ช่อง",
        pos: localToWorld(-7.5, 9.2, -9.0)
      },
      {
        stage: "slide2",
        modes: ["floor2"],
        cls: "pin-3d",
        color: "#a3e635",
        label: "🛒 Nett Sales 3,554 ตร.ม.",
        pos: localToWorld(16.0, 9.5, -12.0)
      },
      {
        stage: "slide2",
        modes: ["floor2"],
        cls: "pin-3d",
        color: "#4ade80",
        gotoSlideIdx: 3,
        label: "🥗 โซนแผนกของสด",
        pos: localToWorld(1.5, 9.5, 17.5)
      },
      {
        stage: "slide2",
        modes: ["floor2"],
        cls: "pin-3d",
        color: "#22d3ee",
        gotoSlideIdx: 8,
        label: "❄️ ห้องเย็น & ห้องเตรียมหลังร้าน",
        pos: localToWorld(16.5, 9.2, 31.8)
      },
      {
        stage: "slide2",
        modes: ["floor2"],
        cls: "pin-3d",
        color: "#ded8ce",
        label: "📦 Backroom & จุดรับของ",
        pos: localToWorld(50.0, 9.5, -4.0)
      },
      {
        stage: "slide2",
        modes: ["fresh"],
        cls: "pin-3d",
        color: "#d4a857",
        gotoSlideIdx: 4,
        label: "🥐 เบเกอรี่",
        pos: localToWorld(-14.0, 8.8, 15.5)
      },
      {
        stage: "slide2",
        modes: ["fresh"],
        cls: "pin-3d",
        color: "#4ade80",
        gotoSlideIdx: 5,
        label: "🥬 ผักผลไม้ (6 ช่อง)",
        pos: localToWorld(-7.4, 8.8, 22.0)
      },
      {
        stage: "slide2",
        modes: ["fresh"],
        cls: "pin-3d",
        color: "#c96b78",
        gotoSlideIdx: 6,
        label: "🥩 เนื้อสัตว์ (3 ช่อง)",
        pos: localToWorld(-1.2, 8.8, 12.2)
      },
      {
        stage: "slide2",
        modes: ["fresh"],
        cls: "pin-3d",
        color: "#38bdf8",
        gotoSlideIdx: 7,
        label: "🐟 ปลาและซีฟู้ด",
        pos: localToWorld(9.5, 8.8, 18.2)
      },
      {
        stage: "slide2",
        modes: ["fresh"],
        cls: "pin-3d",
        color: "#22d3ee",
        gotoSlideIdx: 8,
        label: "❄️ ห้องเย็นหลังร้าน",
        pos: localToWorld(14.5, 8.8, 29.8)
      },
      {
        stage: "slide2",
        modes: ["bakery"],
        cls: "pin-3d",
        color: "#d4a857",
        label: "🥐 เคาน์เตอร์ยาวเบเกอรี่อบสด",
        pos: localToWorld(-13.2, 8.2, 16.5)
      },
      {
        stage: "slide2",
        modes: ["bakery"],
        cls: "pin-3d",
        color: "#f59e0b",
        gotoSlideIdx: 8,
        label: "🔥 ห้องเตรียมแป้ง & เตาอบ",
        pos: localToWorld(-12.5, 8.4, 29.8)
      },
      {
        stage: "slide2",
        modes: ["produce"],
        cls: "pin-3d",
        color: "#4ade80",
        label: "🥬 แท่นวางผักและผลไม้ 6 ช่อง",
        pos: localToWorld(-7.4, 8.0, 17.2)
      },
      {
        stage: "slide2",
        modes: ["produce"],
        cls: "pin-3d",
        color: "#84cc16",
        label: "🥗 แนวเคาน์เตอร์บริการด้านหลัง",
        pos: localToWorld(-8.2, 8.2, 25.5)
      },
      {
        stage: "slide2",
        modes: ["meat"],
        cls: "pin-3d",
        color: "#c96b78",
        label: "🥩 แท่นแช่เนื้อสัตว์ 3 ช่อง (0–4°C)",
        pos: localToWorld(-1.2, 8.0, 17.2)
      },
      {
        stage: "slide2",
        modes: ["meat"],
        cls: "pin-3d",
        color: "#e11d48",
        label: "🔪 แนวตู้แช่เนื้อ & จุดบริการ",
        pos: localToWorld(5.8, 8.4, 25.5)
      },
      {
        stage: "slide2",
        modes: ["seafood"],
        cls: "pin-3d",
        color: "#38bdf8",
        label: "🐟 เคาน์เตอร์สี่เหลี่ยมปลาและซีฟู้ด",
        pos: localToWorld(7.9, 8.0, 17.6)
      },
      {
        stage: "slide2",
        modes: ["seafood"],
        cls: "pin-3d",
        color: "#0ea5e9",
        label: "🧊 ตู้แช่อาหารทะเลด้านข้าง",
        pos: localToWorld(18.8, 8.4, 17.5)
      },
      {
        stage: "slide2",
        modes: ["coldroom"],
        cls: "pin-3d",
        color: "#d4a857",
        gotoSlideIdx: 4,
        label: "🔥 ห้องเตรียม & เตาอบเบเกอรี่",
        pos: localToWorld(-10.5, 8.6, 31.2)
      },
      {
        stage: "slide2",
        modes: ["coldroom"],
        cls: "pin-3d",
        color: "#c96b78",
        gotoSlideIdx: 6,
        label: "🥩 Meat Cooler & Freezer",
        pos: localToWorld(12.2, 8.8, 27.6)
      },
      {
        stage: "slide2",
        modes: ["coldroom"],
        cls: "pin-3d",
        color: "#4ade80",
        gotoSlideIdx: 5,
        label: "🥬 Produce Cooler (20.8 m²)",
        pos: localToWorld(22.6, 8.8, 32.8)
      },
      {
        stage: "slide2",
        modes: ["coldroom"],
        cls: "pin-3d",
        color: "#38bdf8",
        gotoSlideIdx: 7,
        label: "🧊 Seafood Service & Cooler",
        pos: localToWorld(35.0, 8.8, 28.2)
      },

      // --- SLIDE 10–12 COMPETITOR PINS ---
      {
        stage: "slide3",
        modes: ["route", "central", "satellite", "interchange"],
        cls: "pin-3d pin-lotus-hq",
        gotoSlideIdx: 1,
        label: "🟢 โลตัส ลาดพร้าว (ฐาน 8,400 m²)",
        pos: localToWorld(0, 24, 0)
      },
      {
        stage: "slide3",
        modes: ["route", "satellite", "interchange"],
        cls: "pin-3d pin-central",
        gotoSlideIdx: 10,
        label: "🟠 เซ็นทรัล ลาดพร้าว & Tops (52,742 m²)",
        pos: new THREE.Vector3(45, 38, -365)
      },
      {
        stage: "slide3",
        modes: ["central"],
        cls: "pin-3d pin-central",
        label: "🟠 ห้างเซ็นทรัล ลาดพร้าว (52,742 m² • รอบแปลง 1.01 กม.)",
        pos: new THREE.Vector3(122, 46, -432)
      },
      {
        stage: "slide3",
        modes: ["central"],
        cls: "pin-3d pin-bigc",
        label: "🛒 Tops Food Hall (ซูเปอร์ฯ ของสดชั้น G — คู่แข่งเทียบตรง)",
        pos: new THREE.Vector3(56, 16, -258)
      },
      {
        stage: "slide3",
        modes: ["central"],
        cls: "pin-3d",
        color: "#6fa39c",
        label: "🚆 Skywalk เชื่อม BTS ห้าแยกลาดพร้าว",
        pos: new THREE.Vector3(138, 22, -305)
      },
      {
        stage: "slide3",
        modes: ["central"],
        cls: "pin-3d pin-road",
        label: "🏨 โรงแรมเซ็นทารา แกรนด์",
        pos: new THREE.Vector3(-68, 92, -478)
      },
      {
        stage: "slide3",
        modes: ["route", "satellite"],
        cls: "pin-3d pin-milestone",
        label: "0.50 กม.",
        pos: new THREE.Vector3(p050.x, 12, p050.z)
      },
      {
        stage: "slide3",
        modes: ["route", "satellite"],
        cls: "pin-3d pin-milestone",
        label: "1.00 กม.",
        pos: new THREE.Vector3(p100.x, 12, p100.z)
      },
      {
        stage: "slide3",
        modes: ["route", "satellite"],
        cls: "pin-3d pin-bigc",
        gotoSlideIdx: 11,
        label: "🔴 Big C Extra ลาดพร้าว 2 (1.59 กม. • 45,274 m²)",
        pos: new THREE.Vector3(905, 26, 355)
      },
      {
        stage: "slide3",
        modes: ["bigc"],
        cls: "pin-3d pin-bigc",
        label: "🔴 บิ๊กซี เอ็กซ์ตร้า ลาดพร้าว 2 (ไฮเปอร์มาร์เก็ต & ของสด)",
        pos: new THREE.Vector3(938, 26, 386)
      },
      {
        stage: "slide3",
        modes: ["bigc"],
        cls: "pin-3d",
        color: "#6fa39c",
        label: "🏠 โฮมโปร ลาดพร้าว (อาคารฝั่งตะวันตก)",
        pos: new THREE.Vector3(818, 22, 342)
      },
      {
        stage: "slide3",
        modes: ["bigc"],
        cls: "pin-3d pin-milestone",
        label: "🅿️ ลานจอดรถด้านหลัง (พื้นที่รวม 45,274 m² • รอบรูป 853.96 ม.)",
        pos: new THREE.Vector3(895, 12, 246)
      },
      {
        stage: "slide3",
        modes: ["bigc"],
        cls: "pin-3d pin-road",
        label: "🛣️ ทางเข้า ถ.ลาดพร้าว (ห่างโลตัส 1.59 กม.)",
        pos: new THREE.Vector3(797, 10, 488)
      },
      {
        stage: "slide3",
        modes: ["route", "interchange", "satellite"],
        cls: "pin-3d",
        color: "#6fa39c",
        s3Target: "interchange",
        label: "🌉 ห้าแยกลาดพร้าว",
        pos: new THREE.Vector3(-148, 28, -45)
      }
    ];

    const pinEls = ALL_PINS.map((p) => {
      const el = document.createElement("button");
      el.type = "button";
      el.className = p.cls;
      el.setAttribute("data-no-nav", "true");
      el.innerHTML = p.color
        ? `<span class="pin-dot" style="background:${p.color}"></span><span>${p.label}</span>`
        : `<span>${p.label}</span>`;
      if (typeof p.gotoSlideIdx === "number") {
        el.addEventListener("click", (e) => {
          e.stopPropagation();
          if (typeof window.goToPresentationSlide === "function") {
            window.goToPresentationSlide(p.gotoSlideIdx);
          }
        });
      } else if (p.s3Target) {
        el.addEventListener("click", (e) => {
          e.stopPropagation();
          setSlide3Mode(p.s3Target);
        });
      }
      pinsLayer.appendChild(el);
      return { data: p, el };
    });

    // =========================================================================
    // PART G: LOGARITHMIC CAMERA CONTROLLER
    // =========================================================================
    let currentStage = "slide2";
    let activeS2Mode = "exterior";
    let activeS3Mode = "route";

    const initWorldTarget = localToWorld(...SLIDE2_PRESETS.exterior.localTarget);
    const initTheta = SLIDE2_PRESETS.exterior.localTheta + LOTUS_YAW;

    const camState = {
      theta: initTheta,
      phi: SLIDE2_PRESETS.exterior.phi,
      logR: Math.log(SLIDE2_PRESETS.exterior.radius),
      radius: SLIDE2_PRESETS.exterior.radius,
      target: initWorldTarget.clone()
    };

    const desired = {
      theta: initTheta,
      phi: SLIDE2_PRESETS.exterior.phi,
      logR: Math.log(SLIDE2_PRESETS.exterior.radius),
      target: initWorldTarget.clone(),
      shellLift: 0,
      shellOpacity: 1
    };
    let currentShellLift = 0;
    let currentShellOpacity = 1;

    const compExtraCamPills = document.querySelectorAll(".comp-pill[data-compcam]");

    function setSlide2Mode(modeKey) {
      const preset = SLIDE2_PRESETS[modeKey] || SLIDE2_PRESETS.exterior;
      activeS2Mode = modeKey;
      currentStage = "slide2";

      const wTarget = localToWorld(...preset.localTarget);
      desired.theta = preset.localTheta + LOTUS_YAW;
      desired.phi = preset.phi;
      desired.logR = Math.log(preset.radius);
      desired.target.copy(wTarget);
      desired.shellLift = preset.cutaway ? 34 : 0;
      desired.shellOpacity = preset.cutaway ? 0.03 : 1;
    }

    function setSlide3Mode(modeKey) {
      const preset = SLIDE3_PRESETS[modeKey] || SLIDE3_PRESETS.route;
      activeS3Mode = modeKey;
      currentStage = "slide3";

      desired.theta = preset.theta;
      desired.phi = preset.phi;
      desired.logR = Math.log(preset.radius);
      desired.target.set(...preset.target);
      desired.shellLift = 0;
      desired.shellOpacity = 1;

      compExtraCamPills.forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.compcam === modeKey);
      });
    }

    compExtraCamPills.forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        document.querySelectorAll("#compStepPills .comp-pill[data-slide-idx]").forEach((b) => {
          b.classList.remove("active");
        });
        setSlide3Mode(btn.dataset.compcam);
      });
    });

    let isDragging = false;
    let dragMoved = false;
    let startX = 0;
    let startY = 0;
    let lastX = 0;
    let lastY = 0;

    container.addEventListener("pointerdown", (e) => {
      if (e.target.closest("button, [data-no-nav]")) return;
      isDragging = true;
      dragMoved = false;
      startX = lastX = e.clientX;
      startY = lastY = e.clientY;
    });

    window.addEventListener("pointermove", (e) => {
      if (!isDragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;

      if (Math.hypot(e.clientX - startX, e.clientY - startY) > 6) {
        dragMoved = true;
        window.__lotusSuppressNextSlideClick = true;
      }

      if (dragMoved) {
        desired.theta -= dx * 0.0065;
        desired.phi = Math.max(0.1, Math.min(1.38, desired.phi - dy * 0.0055));
      }
    });

    window.addEventListener("pointerup", () => {
      if (isDragging) {
        isDragging = false;
        if (dragMoved) {
          setTimeout(() => {
            window.__lotusSuppressNextSlideClick = false;
          }, 60);
        }
      }
    });

    container.addEventListener(
      "wheel",
      (e) => {
        e.preventDefault();
        const minR = currentStage === "slide2" ? 16 : 90;
        const maxR = currentStage === "slide2" ? 420 : 2850;
        const nextR = Math.max(minR, Math.min(maxR, Math.exp(desired.logR) * Math.exp(e.deltaY * 0.0009)));
        desired.logR = Math.log(nextR);
      },
      { passive: false }
    );

    let viewWidth = 1280;
    let viewHeight = 720;

    function handleResize() {
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      viewWidth = rect.width;
      viewHeight = rect.height;
      renderer.setSize(viewWidth, viewHeight, false);
      camera.aspect = viewWidth / viewHeight;
      camera.setViewOffset(viewWidth, viewHeight, -viewWidth * 0.15, 0, viewWidth, viewHeight);
      camera.updateProjectionMatrix();
    }

    window.addEventListener("resize", handleResize);
    handleResize();

    const clock = new THREE.Clock();
    const projVec = new THREE.Vector3();
    let btsT = 0.25;
    let btsDir = 1;
    let lastShadowSize = 0;

    function animate() {
      requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);

      if (!isDragging && currentStage === "slide2" && activeS2Mode === "exterior") {
        desired.theta =
          SLIDE2_PRESETS.exterior.localTheta +
          LOTUS_YAW +
          Math.sin(clock.elapsedTime * 0.25) * 0.045;
      } else if (!isDragging && currentStage === "outro") {
        desired.theta += 0.18 * dt;
      }

      const damp = 1 - Math.exp(-3.8 * dt);
      const dTheta = Math.atan2(
        Math.sin(desired.theta - camState.theta),
        Math.cos(desired.theta - camState.theta)
      );
      camState.theta += dTheta * damp;
      camState.phi += (desired.phi - camState.phi) * damp;
      camState.logR += (desired.logR - camState.logR) * damp;
      camState.radius = Math.exp(camState.logR);
      camState.target.lerp(desired.target, damp);

      const sinPhi = Math.sin(camState.phi);
      camera.position.set(
        camState.target.x + camState.radius * sinPhi * Math.sin(camState.theta),
        camState.target.y + camState.radius * Math.cos(camState.phi),
        camState.target.z + camState.radius * sinPhi * Math.cos(camState.theta)
      );
      camera.lookAt(camState.target);

      const sd = Math.round(Math.max(145, Math.min(1450, camState.radius * 0.72)));
      sunLight.target.position.copy(camState.target);
      sunLight.position.set(
        camState.target.x - sd * 0.55,
        camState.target.y + sd * 1.15,
        camState.target.z + sd * 0.68
      );
      if (Math.abs(sd - lastShadowSize) > 12) {
        lastShadowSize = sd;
        sunLight.shadow.camera.left = -sd;
        sunLight.shadow.camera.right = sd;
        sunLight.shadow.camera.top = sd;
        sunLight.shadow.camera.bottom = -sd;
        sunLight.shadow.camera.far = sd * 3.2;
        sunLight.shadow.camera.updateProjectionMatrix();
      }

      currentShellLift += (desired.shellLift - currentShellLift) * damp;
      currentShellOpacity += (desired.shellOpacity - currentShellOpacity) * damp;
      upperShell.position.y = currentShellLift;
      upperShell.visible = currentShellOpacity > 0.06;
      shellMats.forEach((m) => {
        m.opacity = m.userData.baseOpacity * currentShellOpacity;
      });

      dimGroup.visible = currentStage === "slide2" && !SLIDE2_PRESETS[activeS2Mode]?.cutaway;
      slide3RouteGroup.visible = currentStage === "slide3";
      lotusMacroHighlight.visible = currentStage === "slide3";

      const pulseAlpha = 0.72 + 0.24 * Math.sin(clock.elapsedTime * 3.8);
      Object.keys(zoneSpotlights).forEach((k) => {
        zoneSpotlights[k].visible = currentStage === "slide2" && activeS2Mode === k;
      });
      spotlightMats.forEach((m) => {
        m.opacity = pulseAlpha;
      });

      if (slide3RouteGroup.visible) {
        const routeT = (clock.elapsedTime * 0.18) % 1;
        const rPos = measuredRouteCurve.getPointAt(routeT);
        routePulseOrb.position.set(rPos.x, 4.8, rPos.z);
      }

      vehicles.forEach((v) => {
        v.t = (v.t + v.speed * dt + 1) % 1;
        const pos = v.curve.getPointAt(v.t);
        const tan = v.curve.getTangentAt(v.t).normalize();
        const side = new THREE.Vector3().crossVectors(tan, Y_AXIS).normalize();
        v.mesh.position.copy(pos).addScaledVector(side, v.laneShift);
        v.mesh.position.y += 0.9;
        v.mesh.lookAt(
          v.mesh.position.x + tan.x,
          v.mesh.position.y + tan.y,
          v.mesh.position.z + tan.z
        );
      });

      btsT += btsDir * 0.04 * dt;
      if (btsT > 0.92) {
        btsT = 0.92;
        btsDir = -1;
      } else if (btsT < 0.08) {
        btsT = 0.08;
        btsDir = 1;
      }
      const bPos = btsCurve.getPointAt(btsT);
      const bTan = btsCurve.getTangentAt(btsT);
      btsTrainMesh.position.set(bPos.x, bPos.y + 2.1, bPos.z);
      btsTrainMesh.lookAt(bPos.x + bTan.x, bPos.y + 2.1 + bTan.y, bPos.z + bTan.z);

      renderer.render(scene, camera);

      const activeModeKey = currentStage === "slide2" ? activeS2Mode : activeS3Mode;
      pinEls.forEach(({ data, el }) => {
        if (data.stage !== currentStage || !data.modes.includes(activeModeKey)) {
          el.style.opacity = "0";
          el.style.pointerEvents = "none";
          return;
        }
        projVec.copy(data.pos).project(camera);
        if (projVec.z > 1) {
          el.style.opacity = "0";
          el.style.pointerEvents = "none";
          return;
        }
        const sx = (projVec.x * 0.5 + 0.5) * viewWidth;
        const sy = (-projVec.y * 0.5 + 0.5) * viewHeight;
        if (
          sx < viewWidth * 0.39 ||
          sx > viewWidth - 75 ||
          sy < 30 ||
          sy > viewHeight - 30
        ) {
          el.style.opacity = "0";
          el.style.pointerEvents = "none";
          return;
        }
        const halfW = (el.offsetWidth || 120) * 0.5;
        const clampedSx = Math.min(sx, viewWidth - halfW - 14);
        el.style.left = `${clampedSx}px`;
        el.style.top = `${sy}px`;
        el.style.opacity = "1";
        el.style.pointerEvents =
          typeof data.gotoSlideIdx === "number" || data.s3Target ? "auto" : "none";
      });
    }

    function setOutroMode() {
      currentStage = "outro";
      const lotusCenter = localToWorld(...SLIDE2_PRESETS.exterior.localTarget);
      desired.target.copy(lotusCenter);
      desired.phi = SLIDE2_PRESETS.exterior.phi;
      desired.logR = Math.log(SLIDE2_PRESETS.exterior.radius * 1.12);
      desired.shellLift = 0;
      desired.shellOpacity = 1;
    }

    animate();

    return {
      resize: handleResize,
      enterSlide2: (mode) => setSlide2Mode(mode || activeS2Mode),
      enterSlide3: (mode) => setSlide3Mode(mode || activeS3Mode),
      enterOutro: () => setOutroMode(),
      setSlide2Mode,
      setSlide3Mode
    };
  };
})();