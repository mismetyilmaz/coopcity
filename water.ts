import * as T from "three";

// Seamless wave slopes. Every wave repeats a whole number of times per tile,
// and three scales of the tile drift apart, so no pattern can be made out.
const side = 256;
function waves() {
  const data = new Uint8Array(side * side * 4);
  let seed = 4177;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const set = Array.from({ length: 34 }, () => {
    const turn = random() * Math.PI * 2,
      size = 2 + Math.floor(random() ** 1.6 * 24);
    return {
      a: Math.round(Math.cos(turn) * size),
      b: Math.round(Math.sin(turn) * size),
      phase: random() * 7,
    };
  }).filter((w) => w.a || w.b);
  for (let y = 0; y < side; y++)
    for (let x = 0; x < side; x++) {
      let u = 0,
        v = 0,
        h = 0;
      for (const w of set) {
        const at = ((x * w.a + y * w.b) * Math.PI * 2) / side + w.phase,
          k = Math.hypot(w.a, w.b);
        u += (Math.cos(at) * w.a) / k ** 1.25;
        v += (Math.cos(at) * w.b) / k ** 1.25;
        h += Math.sin(at) / k ** 0.8;
      }
      data.set(
        [u * 20, v * 20, h * 26].map((n) => Math.min(255, Math.max(0, 128 + n))),
        (x + y * side) * 4,
      );
      data[(x + y * side) * 4 + 3] = 255;
    }
  const map = new T.DataTexture(data, side, side);
  map.wrapS = map.wrapT = T.RepeatWrapping;
  map.generateMipmaps = true;
  map.magFilter = T.LinearFilter;
  map.minFilter = T.LinearMipMapLinearFilter;
  map.anisotropy = 4;
  map.needsUpdate = true;
  return map;
}
export const waterClock = { value: 0 };
let shared: T.MeshStandardMaterial | undefined;
/** One river material for the whole map. Needs a "deep" attribute in metres. */
export function water() {
  if (shared) return shared;
  const map = waves();
  const m = (shared = new T.MeshStandardMaterial({
    color: "#ffffff",
    roughness: 0.1,
    metalness: 0,
    envMapIntensity: 1.5,
  }));
  m.onBeforeCompile = (s) => {
    s.uniforms.waves = { value: map };
    s.uniforms.clock = waterClock;
    s.vertexShader =
      "attribute float deep;varying float vDeep;varying vec2 spot;\n" +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\n vDeep=deep;spot=(modelMatrix*vec4(position,1.)).xz;",
      );
    s.fragmentShader =
      "uniform sampler2D waves;uniform float clock;varying float vDeep;varying vec2 spot;\n" +
      s.fragmentShader
        .replace(
          "#include <map_fragment>",
          `vec3 swell=texture2D(waves,spot*.043+clock*vec2(.0021,.0034)).rgb-.5;
          vec3 wind=texture2D(waves,mat2(.8,.6,-.6,.8)*spot*.131+clock*vec2(-.0062,.0091)).rgb-.5;
          vec3 chop=texture2D(waves,mat2(.28,-.96,.96,.28)*spot*.37+clock*vec2(.019,.008)).rgb-.5;
          float d=vDeep+wind.b*.035;
          vec3 body=mix(vec3(.118,.196,.156),vec3(.021,.083,.098),smoothstep(.02,.2,d));
          body=mix(body,vec3(.008,.04,.062),smoothstep(.16,.37,d+swell.b*.12));
          // Water laps at the bank in two thin, broken lines.
          float lap=vDeep-.016-.011*sin(clock*.9+spot.x*1.3+spot.y*.9);
          float torn=smoothstep(-.12,.2,chop.b+wind.b*.7);
          float foam=smoothstep(.022,.002,abs(lap))*torn+.45*smoothstep(.014,.002,abs(lap-.052))*smoothstep(.02,.25,chop.b);
          diffuseColor.rgb=mix(body,vec3(.62,.66,.63),clamp(foam,0.,.85));`,
        )
        .replace(
          "#include <normal_fragment_maps>",
          `vec2 tilt=swell.xy*.05+wind.xy*.12+chop.xy*.13;
          tilt*=smoothstep(-.01,.09,vDeep)*.75+.25;
          normal=normalize((viewMatrix*vec4(normalize(vec3(-tilt.x,1.,-tilt.y)),0.)).xyz);`,
        );
  };
  return m;
}
