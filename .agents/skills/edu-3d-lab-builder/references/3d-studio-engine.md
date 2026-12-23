# Studio-Lit 3D Engine & Interactive Labs Blueprint (Three.js)

The 3D visualization is NOT decorative eye candy — it is the **causal mental model** that turns abstract ideas into unforgettable spatial intuition.

---

## 1. Studio Lighting & Matte Physical Aesthetic (Zero Cyber-Glow)
Never use dark neon wireframes or bloom filters that obscure labels. Configure `Three.js` as a clean architectural/scientific studio tabletop:
- **Renderer**: `WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' })`, `pixelRatio <= 2`, `ACESFilmicToneMapping`, `toneMappingExposure = 1.05`.
- **Theme Synchronization (`applyEnvironmentTheme(theme)`)**:
  - **Light Paper Studio (Default)**: Soft warm ivory background (`#f3ede3`), subtle warm fog, hemisphere light (`#fffcf7` sky / `#d8cfc0` ground), key directional light + cool fill light, subtle architectural grid (`#dfd6c7`).
  - **Calm Warm Dark Studio**: Deep warm espresso background (`#191714`), soft tungsten key + muted cool rim, low-contrast drafting grid (`#2e2a24`).
- **Materials**: Matte `MeshStandardMaterial` (`roughness: 0.42–0.58`, `metalness: 0.08–0.22`) with clean silhouette differentiation per role.
- **Crisp Canvas Labels (`labelSprites.ts`)**: Render node names and moving packet/signal captions onto high-DPI `2D CanvasTexture` sprites with rounded warm-paper pill backgrounds and dark ink text (ensuring Arabic RTL & English text render sharply at any camera angle).

---

## 2. Domain-Adaptive 3D Geometry Palette (`nodeGeometries.ts`)
Map conceptual roles to recognizable, distinct 3D forms so students distinguish components at a glance without reading legends:
- **CS / Systems / Networks**: Rounded screen slab (Client/UI), hexagonal hub (Gateway/Router/Broker), stacked cylinder (Database/Cache), precision cube (Service/Controller), torus ring (Event Stream/Bus), faceted octahedron (Function/Lambda).
- **Physics / Electronics / Engineering**: Battery/Source cylinder, coiled spring/inductor helix, resistor prism, lens/mirror disc, gear/rotor wheel, flowing electron/photon/wave spheres.
- **Medicine / Biology / Chemistry**: Chambered organ/pump mesh, membrane dome, receptor lock-and-key prisms, branching vessel tubes, color-coded oxygenated vs deoxygenated/molecule spheres.
- **Finance / Economics / Supply Chain**: Vault/Bank block, ledger stack, clearinghouse hub, warehouse cube, flowing currency/asset tokens.

---

## 3. Mandatory Motion & Comprehension Mechanics (`SceneEngine.ts`)
1. **Curved 3D Paths (`CatmullRomCurve3`)**: Elevate forward and return arcs slightly differently (`+Y` arc for outbound request/action, slightly offset or lower arc for return response/feedback) so round-trip arrows NEVER overlap invisibly.
2. **Illuminated Breadcrumb Trail**: As each step completes, paint its traversed curve into an active completed-path accent color so the student sees the exact accumulated journey so far.
3. **Arrival Node Pulse**: When the moving packet/signal reaches the destination node (`t >= 1.0`), trigger a clean gentle scale/ring pulse on that destination node so the eye immediately registers *who received it*.
4. **Pause-At-Each-Station Mode (`pausePerStep`)**: Let students enable a reading-paced mode where the animation automatically pauses after each hop so they can read the step caption and inspect the payload/formula before clicking "Next Step".
5. **Interactive Raycasting**: Clicking any 3D node highlights it and displays its plain-language role card; clicking the moving packet/signal opens the Domain Workbench / Payload Inspector on that exact step.
6. **Clean Lifecycle & Disposal**: Always attach a `ResizeObserver`, cancel `requestAnimationFrame`, remove event listeners, and dispose geometries/materials/renderer cleanly on unmount (critical when switching lessons or mounting 2–3 viewports in the Comparison Arena).

---

## 4. The Mandatory Round-Trip Closure Invariant
> **CRITICAL LESSON FROM STUDENT TESTING**: If a 3D simulation stops midway (e.g., sends a request to a server or triggers a nerve impulse without showing the response/effect returning to the origin), students feel the explanation is incomplete and misunderstand the loop.

- Every concept's primary `happy` scenario MUST have `>= 4` steps AND **return to its originating node (`lastStep.to === firstStep.from`)**, visually showing the complete cause → processing → response → result loop.
- The ONLY permitted exception is an explicitly tagged asymmetric broadcast/fan-out pattern (e.g., `websockets` broadcast or `event-driven` pub-sub fan-out), which MUST be listed explicitly in the Vitest allowlist.
- Upon finishing the final step, display an unmistakable completion banner inside the HUD: **«✓ اكتملت الرحلة بالكامل (ذهاباً وإياباً)»** (or `"✓ Full cycle completed (round-trip)"` in English).

---

## 5. Three Interactive Labs Built Around the 3D Engine
1. **Hands-On "Try It Yourself" Mini-Lab (`InteractiveMiniApp.tsx`)**:
   - Lives directly beside/below the lesson's 3D viewport.
   - Offers concrete domain actions (e.g., happy action button + error/edge-case action button, OR interactive sliders for physics/finance).
   - Clicking an action launches the matching 3D scenario and updates the Mini-Lab's live status card/UI **at the exact moment the 3D round-trip finishes**.
2. **3D Side-by-Side Comparison Arena (`ComparisonArena3D.tsx`)**:
   - Curated presets (`4–6` famous head-to-head comparisons in the domain, e.g., `MVC vs MVP vs MVVM`, `gRPC vs REST vs GraphQL`, `Series vs Parallel Circuit`, `Arteries vs Veins`).
   - Synchronized Play / Pause / Reset controls driving 2–3 live 3D viewports simultaneously + structured comparison metrics table.
3. **Interactive Decision / Diagnostic Wizard (`DecisionWizard.tsx`)**:
   - 4–5 practical real-world scenario questions (`team size / constraints / symptoms / goals`).
   - Computes a tailored recommendation with clear reasoning and 1-click links straight into the recommended 3D lessons.
