/* Built-in presets. Each is only data: every element stays editable and removable. */
'use strict';
(function () {
  const FF = window.FF;
  const L = (type, name, p) => FF.makeLayer(type, p, name);
  const doc = (name, layers, global) => ({ version: 1, name, frame: '16:9', global: FF.makeGlobal(global), gkeys: {}, anim: { duration: 4, fps: 30 }, layers });

  /* The default: golden starburst, horizontal blue streak with spectral sections, blue dashes,
     circular halo, faint concentric rings below the light and small coloured reflections. */
  function reference() {
    return doc('Original Reference Flare', [
      L('scatter', 'Warm atmosphere', { color: '#8a4a12', brightness: 22, radius: 70, noise: 35 }),
      L('radial', 'Golden radial glow', { color: '#ff9d1c', color2: '#8a2f00', radius: 40, brightness: 46, falloff: 2.4 }),
      L('rays', 'Long golden beams', { count: 26, length: 58, thickness: 0.42, sharpness: 55, rayBrightness: 26, color: '#ffc45a', color2: '#e06a00', randomness: 80, softness: 55, seed: 19, outer: 40 }),
      L('rays', 'Fine starburst', { count: 420, length: 30, thickness: 0.11, sharpness: 70, rayBrightness: 34, color: '#ffd683', color2: '#ff7a10', randomness: 85, seed: 7 }),
      L('spikes', 'Sharp diffraction spikes', { count: 10, length: 46, thickness: 0.26, sharpness: 92, rotation: 17, brightness: 62, color: '#ffe3a6', color2: '#ff8a1e', alternate: 35 }),
      L('streak', 'Blue anamorphic streak', { color: '#aee4ff', color2: '#168bff', color3: '#0638d8', length: 125, thickness: 0.42, core: 135, center: 90, softness: 48, taper: 0.85, chroma: 14, brightness: 105 }),
      L('streak', 'Cyan streak veil', { color: '#35c8ff', color2: '#0b66d8', color3: '#041a70', length: 110, thickness: 1.5, core: 16, center: 0, softness: 80, brightness: 70, chroma: 0 }),
      L('chromatic', 'Rainbow sections', { count: 2, distance: 36, gap: 17, length: 19, thickness: 0.85, brightness: 150, blend: 'normal', hueShift: 0 }),
      L('secondary', 'Secondary streaks', { count: 7, length: 36, spreadX: 55, spreadY: 3.2, thickness: 0.14, color: '#3f9dff', brightness: 55, seed: 8 }),
      L('artifacts', 'Blue lens artifacts', { count: 11, spread: 88, avoid: 17, size: 0.95, stretch: 330, brightness: 135, color: '#53b4ff', scatter: 0.5, seed: 12 }),
      L('rings', 'Circular lens halo', { radius: 17.5, thickness: 1.5, color: '#ffbb58', color2: '#7fb4ff', gradient: 45, brightness: 21, softness: 75, rainbow: 18, inside: 10 }),
      L('halos', 'Concentric rings below', { count: 4, radius: 9, spacing: 7.5, thickness: 0.55, offsetY: 5.2, offsetX: 0, color: '#e8a45c', color2: '#6f8cff', brightness: 15, softness: 45, y: 7, fill: 14 }),
      L('rings', 'Lower lens ring', { radius: 9, thickness: 1.1, y: 27, x: 2.5, color: '#58c8d8', color2: '#d868ff', gradient: 80, brightness: 17, inside: 40, softness: 55 }),
      L('ghosts', 'Lens ghosts', { count: 5, spread: 120, size: 3.6, axis: 125, brightness: 17, color: '#7496ff', hueVar: 55, x: -5, jitter: 45, seed: 4 }),
      L('orbs', 'Colored reflections', { count: 9, size: 1.05, areaX: 34, areaY: 40, y: 17, brightness: 30, color: '#ff8a62', hueVar: 100, seed: 14 }),
      L('hexes', 'Hex reflections', { count: 2, size: 2.4, spread: 55, axis: 150, x: 6, brightness: 15, color: '#62d4b4', seed: 9 }),
      L('core', 'White-hot core', { color: '#ffad2e', coreColor: '#fffaea', coreSize: 2.5, coreBrightness: 330, glowRadius: 23, softness: 46, bloomAmt: 60, diffusion: 40 }),
    ], { bloom: 38, aberration: 10 });
  }

  const list = [
    ['Original Reference Flare', reference],
    ['Blue Cinematic', () => doc('Blue Cinematic', [
      L('scatter', 'Haze', { color: '#123a8c', brightness: 25, radius: 85 }),
      L('radial', 'Blue glow', { color: '#2c7bff', color2: '#0a1a66', radius: 36, brightness: 50 }),
      L('rays', 'Soft rays', { count: 90, length: 26, color: '#9ccbff', color2: '#1d4fff', rayBrightness: 24, seed: 3 }),
      L('streak', 'Main streak', { color: '#cfeaff', color2: '#2a86ff', color3: '#0a22a8', length: 140, thickness: 0.5, core: 140 }),
      L('streak', 'Echo streaks', { count: 3, spacing: 11, thickness: 0.18, length: 75, color: '#4ea0ff', color2: '#1450ff', color3: '#061866', brightness: 45, center: 0 }),
      L('artifacts', 'Dashes', { count: 16, spread: 110, color: '#5fb0ff' }),
      L('rings', 'Halo', { radius: 24, thickness: 1.2, color: '#5c8dff', color2: '#73fff0', brightness: 16 }),
      L('ghosts', 'Ghosts', { count: 8, color: '#3d78ff', size: 5, brightness: 20, x: -8 }),
      L('core', 'Core', { color: '#4f9cff', coreColor: '#f2f8ff', glowRadius: 20, coreSize: 2 }),
    ], { bloom: 45 })],
    ['Golden Sunburst', () => doc('Golden Sunburst', [
      L('radial', 'Outer warmth', { color: '#ff8a00', color2: '#7a1d00', radius: 68, brightness: 40 }),
      L('rays', 'Broad beams', { count: 40, length: 65, thickness: 1.1, sharpness: 80, softness: 60, rayBrightness: 30, color: '#ffc24a', color2: '#ff5a00', seed: 5 }),
      L('rays', 'Needles', { count: 600, length: 42, thickness: 0.1, rayBrightness: 30, color: '#ffe39a', color2: '#ff7a00', seed: 11 }),
      L('spikes', 'Star', { count: 12, length: 70, thickness: 0.3, alternate: 40, brightness: 60 }),
      L('rings', 'Sun ring', { radius: 20, thickness: 2.4, color: '#ffae30', brightness: 24 }),
      L('orbs', 'Dust', { count: 26, size: 1.2, areaX: 90, areaY: 80, color: '#ffb040', brightness: 18, hueVar: 15 }),
      L('core', 'Sun core', { color: '#ffa714', coreColor: '#fff6d8', coreSize: 4.2, glowRadius: 30 }),
    ], { bloom: 50 })],
    ['Rainbow Anamorphic', () => doc('Rainbow Anamorphic', [
      L('radial', 'Base glow', { color: '#8ea8ff', color2: '#28105a', radius: 30, brightness: 35 }),
      L('streak', 'Spectral streak', { length: 120, thickness: 0.9, color: '#ffffff', color2: '#8fb8ff', color3: '#6a3cff', rainbow: 140, rainbowPos: 30, rainbowWidth: 26, chroma: 45 }),
      L('streak', 'Thin magenta', { y: 4, length: 80, thickness: 0.2, color: '#ff7ad8', color2: '#d23cff', color3: '#3a1080', brightness: 55, center: 0 }),
      L('streak', 'Thin cyan', { y: -4, length: 80, thickness: 0.2, color: '#7afff0', color2: '#1cc8ff', color3: '#083a80', brightness: 55, center: 0 }),
      L('chromatic', 'Spectrum dashes', { count: 4, distance: 30, gap: 14, length: 14, thickness: 0.9, brightness: 70 }),
      L('rings', 'Prism ring', { radius: 26, thickness: 3, rainbow: 100, brightness: 20 }),
      L('core', 'Core', { color: '#b8c8ff', glowRadius: 18, coreSize: 2.2 }),
    ], { aberration: 35 })],
    ['Sci-Fi Lens Flare', () => doc('Sci-Fi Lens Flare', [
      L('scatter', 'Nebula', { color: '#0f7a86', brightness: 22, radius: 70, noise: 90, noiseScale: 6 }),
      L('streak', 'Scan streaks', { count: 7, spacing: 2.6, thickness: 0.12, length: 100, vary: 85, color: '#b0fff8', color2: '#00d8c8', color3: '#004a70', center: 0, brightness: 70 }),
      L('streak', 'Vertical beam', { rotation: 90, length: 28, thickness: 0.35, color: '#c8fffa', color2: '#12c6d8', color3: '#04385a' }),
      L('halos', 'Targeting halos', { count: 3, radius: 12, spacing: 5, thickness: 0.25, offsetY: 0, color: '#48ffe8', color2: '#2a7bff', brightness: 35, fill: 0, softness: 20 }),
      L('rings', 'Broken ring', { radius: 30, thickness: 0.8, arc: 220, arcRotation: 130, feather: 40, color: '#36e8ff', brightness: 45, softness: 15 }),
      L('hexes', 'Hex cells', { count: 9, spread: 220, size: 4, color: '#2affc8', brightness: 25, hueVar: 25 }),
      L('custom', 'Data ticks', { shape: 'line', size: 2, repeat: 14, repeatStep: 3, x: 12, y: 3.5, color: '#8affee', brightness: 80 }),
      L('core', 'Reactor core', { color: '#23e6d6', coreColor: '#eafffd', glowRadius: 17 }),
    ], { aberration: 40, bloom: 55 })],
    ['Minimal Lens Flare', () => doc('Minimal Lens Flare', [
      L('streak', 'Thin streak', { length: 75, thickness: 0.22, color: '#eaf4ff', color2: '#7fb0ff', color3: '#1c3a80', core: 90, softness: 25 }),
      L('ghosts', 'Two ghosts', { count: 2, spread: 80, size: 5, color: '#8aa8ff', brightness: 14, fill: 60 }),
      L('core', 'Core', { color: '#cfe0ff', coreSize: 1.4, glowRadius: 13, coreBrightness: 220, bloomAmt: 30 }),
    ], { bloom: 25 })],
    ['Supernova', () => doc('Supernova', [
      L('scatter', 'Shock cloud', { color: '#c8321e', brightness: 38, radius: 90, noise: 100, noiseScale: 7, stretchX: 100, evolve: 20 }),
      L('radial', 'Blast glow', { color: '#ff6a2a', color2: '#55105a', radius: 66, brightness: 65 }),
      L('rays', 'Ejecta', { count: 900, length: 55, thickness: 0.14, rayBrightness: 34, randomness: 100, color: '#fff0c0', color2: '#ff2a4a', seed: 41, spin: 3 }),
      L('rays', 'Heavy beams', { count: 18, length: 90, thickness: 1.4, softness: 70, rayBrightness: 30, color: '#ffd9a0', color2: '#a020ff', seed: 2, spin: -2 }),
      L('rings', 'Shock ring', { radius: 36, thickness: 4, color: '#ff8050', color2: '#6a50ff', gradient: 90, brightness: 30, rainbow: 30 }),
      L('core', 'Core', { color: '#ff9a50', coreSize: 6, coreBrightness: 450, glowRadius: 34, pulse: 6, pulseSpeed: 1 }),
    ], { bloom: 80 })],
    ['Cinematic Orange', () => doc('Cinematic Orange', [
      L('radial', 'Amber wash', { color: '#e0641a', color2: '#401005', radius: 75, brightness: 38, stretchX: 170 }),
      L('streak', 'Orange streak', { length: 130, thickness: 0.6, color: '#ffe6c8', color2: '#ff7a1e', color3: '#8a2400' }),
      L('streak', 'Teal counter streak', { y: 3, length: 70, thickness: 0.25, color: '#80d8ff', color2: '#1878b0', color3: '#042838', brightness: 60, center: 0 }),
      L('polygons', 'Large hexagon', { sides: 6, size: 16, axis: 170, x: 12, color: '#c85a20', brightness: 16 }),
      L('polygons', 'Small hexagon', { sides: 6, size: 6, axis: 80, x: 20, y: 6, color: '#ff9a40', brightness: 20 }),
      L('rings', 'Hoop', { radius: 55, thickness: 6, axis: 180, color: '#ff4a20', rainbow: 45, arc: 130, arcRotation: 40, feather: 80, brightness: 26 }),
      L('core', 'Core', { color: '#ff8c28', coreColor: '#fff4e2' }),
    ], { x: -18, y: -14, bloom: 45 })],
    ['Cool Blue Glow', () => doc('Cool Blue Glow', [
      L('bloom', 'Soft bloom', { color: '#3a8cff', brightness: 55, radius: 100 }),
      L('radial', 'Inner glow', { color: '#7ad0ff', color2: '#10308a', radius: 28, brightness: 60 }),
      L('spikes', 'Faint spikes', { count: 4, length: 36, thickness: 0.25, color: '#d8f0ff', color2: '#2a70ff', brightness: 45 }),
      L('orbs', 'Bokeh', { count: 18, color: '#58a8ff', brightness: 20, hueVar: 20, size: 2.4 }),
      L('core', 'Core', { color: '#66b8ff', coreColor: '#f4fbff', coreSize: 2.2, glowRadius: 24 }),
    ], { bloom: 60 })],
    ['RGB Spectrum', () => doc('RGB Spectrum', [
      L('streak', 'Red', { rotation: 0, y: -1.4, color: '#ff5a50', color2: '#ff1a10', color3: '#700000', length: 110, thickness: 0.3 }),
      L('streak', 'Green', { rotation: 60, color: '#70ff80', color2: '#10e840', color3: '#006018', length: 45, thickness: 0.3 }),
      L('streak', 'Blue', { rotation: -60, color: '#6a90ff', color2: '#2040ff', color3: '#001070', length: 45, thickness: 0.3 }),
      L('custom', 'Red disc', { shape: 'disc', size: 9, x: -3, y: 4, color: '#ff2020', brightness: 30, blend: 'screen' }),
      L('custom', 'Green disc', { shape: 'disc', size: 9, x: 3, y: 4, color: '#20ff40', brightness: 30, blend: 'screen' }),
      L('custom', 'Blue disc', { shape: 'disc', size: 9, x: 0, y: -4, color: '#2048ff', brightness: 40, blend: 'screen' }),
      L('rings', 'Spectrum ring', { radius: 30, thickness: 5, rainbow: 100, brightness: 30 }),
      L('chromatic', 'Spectrum dashes', { count: 3, distance: 45, hueSpan: 360 }),
      L('core', 'White core', { color: '#ffffff', coreColor: '#ffffff', glowRadius: 16 }),
    ], { aberration: 55 })],
    ['Vintage Film Flare', () => doc('Vintage Film Flare', [
      L('scatter', 'Dust haze', { color: '#a86030', brightness: 40, radius: 110, noise: 80, noiseScale: 4 }),
      L('radial', 'Light leak', { color: '#ff5830', color2: '#601040', radius: 90, brightness: 36, x: -28, y: -8, stretchY: 180 }),
      L('rings', 'Rainbow arc', { radius: 48, thickness: 8, rainbow: 90, arc: 110, arcRotation: 30, feather: 90, brightness: 17, axis: 120 }),
      L('ghosts', 'Old glass ghosts', { count: 7, spread: 180, sides: 8, color: '#d8a070', brightness: 20, size: 7 }),
      L('streak', 'Soft streak', { length: 70, thickness: 1.4, softness: 90, color: '#ffe0c0', color2: '#d07850', color3: '#502018', brightness: 45 }),
      L('core', 'Warm core', { color: '#ff9858', coreColor: '#fff0dc', coreBrightness: 210, coreSize: 3.4, temperature: 20 }),
    ], { x: -15, y: -10, grain: 35, saturation: 85, contrast: 95, temperature: 18, bloom: 55 })],
    ['Custom User Preset', () => doc('Custom User Preset', [
      L('core', 'Central Light Source', {}),
    ])],
  ];

  FF.BUILTINS = list.map(([name, build]) => ({ name, build }));
  FF.defaultDoc = reference;
})();
