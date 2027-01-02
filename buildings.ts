import type { GeometryData, Surface } from "./geometry-data.ts";
import type { Insert } from "./district.ts";
import { roads as specs, carFree } from "./config.ts";
import { position, onAsphalt, smoothPoint, sampleEdge } from "./alignment.ts";
import {frontageModel} from "./frontage-model.ts";
import { streetPose } from "./survey.ts";
import { photoRoofs, photoWalls } from "./detail.ts";
import { shells, enamel } from "./fleet-model.ts";
import { blockMaterial, cityBlock, streetSeed } from "./blocks.ts";
import { catalog, paving, brick, interiorLighting } from "./district.ts";
import {
  canopy,
  canopyMat,
  trunk,
  bark,
  spruce,
  linden,
  foliagePlane,
} from "./foliage.ts";
import { residence } from "./residence.ts";
import { masonry, shingles } from "./surfaces.ts";
import { municipalModel } from "./town-model.ts";
import { signature } from "./signature.ts";
import { scaffold } from "./worksite.ts";
import { railway } from "./rail-model.ts";
import { isTrack, trackFor } from "./rail.ts";
import { colors as busColors } from "./transit.ts";
import { doorway } from "./tunnels.ts";
import { rise, portal, roadSurface } from "./viaduct.ts";
import { joint } from "./config.ts";
import { monument } from "./monuments.ts";
import { ornament } from "./decorations.ts";
import { center, sizes, squares } from "./plots.ts";
import { details, landmark, type Form, type Shape } from "./landmarks.ts";
import { shopSigns } from "./signs.ts";
import { commercial } from "./architecture.ts";
import {
  riverSpan,
  pavement,
  asphaltColor,
  cycleColor,
  walkColor,
  links,
} from "./streets.ts";
import { waterDistance, elevation, type Cuts } from "./world.ts";
import { workshop } from "./workshop.ts";
import { streetMesh, surfaced } from "./street-mesh.ts";
import { streetMaterial } from "./street-material.ts";
import { plant, shop } from "./config.ts";

import { entry, frontage } from "./network.ts";
import { service, home, building } from "./config.ts";
import * as T from "three";
import { adjacent, key, type Board, type Point } from "./city.ts";
import { tile } from "./world.ts";
export const windowGlass = new T.MeshStandardMaterial({
  color: "#344451",
  roughness: 0.19,
  metalness: 0.22,
  emissive: "#ffbe62",
  emissiveIntensity: 0,
});
interiorLighting(windowGlass);
const smallCrown = new T.DodecahedronGeometry(0.5, 0);
const crown = new T.DodecahedronGeometry(0.5, 1);
const forms = {
  orb: crown,
  ring: new T.TorusGeometry(0.45, 0.05, 6, 20),
  drum: new T.CylinderGeometry(0.5, 0.5, 1, 16),
  cone: new T.ConeGeometry(0.5, 1, 14),
  roof: new T.ConeGeometry(0.5, 1, 4).rotateY(Math.PI / 4),
};
const roofProfile = new T.Shape();
roofProfile.moveTo(-0.5, 0);
roofProfile.lineTo(0.5, 0);
roofProfile.lineTo(0, 1);
roofProfile.closePath();
const gableShape = new T.ExtrudeGeometry(roofProfile, {
  depth: 1,
  bevelEnabled: false,
}).translate(0, 0, -0.5);
gableShape.setAttribute(
  "color",
  new T.Float32BufferAttribute(
    new Array(gableShape.attributes.position.count * 3).fill(1),
    3,
  ),
);
const cube = new T.BoxGeometry();
const occlusion = [];
for (let i = 0; i < cube.attributes.position.count; i++) {
  const brightness = cube.attributes.position.getY(i) > 0 ? 1 : 0.71;
  occlusion.push(brightness, brightness, brightness);
}
cube.setAttribute("color", new T.Float32BufferAttribute(occlusion, 3));
const shapes = new Map<number, T.BoxGeometry>();
function roadBox(w: number, d: number, steps: number) {
  const nx = Math.ceil(w * steps),
    nz = Math.ceil(d * steps),
    id = nx * 100 + nz;
  if (!shapes.has(id)) shapes.set(id, new T.BoxGeometry(1, 1, 1, nx, 1, nz));
  return shapes.get(id)!;
}
const parkable = [0, 1, 2, 4];
// Layer builds run synchronously. Only exact-sized copies reach Three.js.
class RoadBuffer {
  data = new Float32Array(16384);
  length = 0;
  push(x: number, y: number, z: number) {
    if (this.length + 3 > this.data.length) {
      const next = new Float32Array(this.data.length * 2);
      next.set(this.data);
      this.data = next;
    }
    this.data[this.length++] = x;
    this.data[this.length++] = y;
    this.data[this.length++] = z;
  }
  attribute() {
    const attr = new T.BufferAttribute(this.data.slice(0, this.length), 3);
    if (this.data.length > 131072) this.data = new Float32Array(16384);
    return attr;
  }
}
const way = new RoadBuffer(), wayNormal = new RoadBuffer(), wayLane = new RoadBuffer();
const palette = new Map<string, T.Color>();
function instanceTint(c: string | T.Color) {
  if (typeof c !== "string") return c;
  let color = palette.get(c);
  if (!color) {
    if (palette.size >= 1024) palette.clear();
    color = new T.Color(c);
    palette.set(c, color);
  }
  return color;
}

export function layer(scene: T.Scene, ghost = false, highlight = false) {
  const mat = new T.MeshStandardMaterial({
    map: ghost ? null : masonry,
    vertexColors: !ghost,
    transparent: ghost,
    opacity: ghost ? 0.78 : 1,
    depthTest: highlight || !ghost,
    depthWrite: !ghost,
  });
  const formMat = mat.clone();
  formMat.vertexColors = false;
  const tileMat = new T.MeshStandardMaterial({
    map: shingles,
    bumpMap: shingles,
    bumpScale: 0.005,
    roughness: 0.81,
  });
  if (!ghost && typeof document !== "undefined") {
    mat.map = null;
    photoWalls(mat);
    tileMat.map = tileMat.bumpMap = null;
    photoRoofs(tileMat);
  }
  const roadMat = mat.clone();
  roadMat.map = null;
  roadMat.vertexColors = true;
  if (!ghost && typeof document !== "undefined") {
    roadMat.onBeforeCompile = (shader) => {
      shader.uniforms.pavementMap = { value: paving("asphalt_02").map };
      shader.vertexShader =
        "varying vec2 pavementPos;\n" +
        shader.vertexShader.replace(
          "#include <begin_vertex>",
          `#include <begin_vertex>
      pavementPos=position.xz;`,
        );
      shader.fragmentShader =
        "uniform sampler2D pavementMap; varying vec2 pavementPos;\n" +
        shader.fragmentShader.replace(
          "#include <color_fragment>",
          `#include <color_fragment>
        if(distance(diffuseColor.rgb,vec3(.05951,.06480,.06848))<.005){
          vec3 layerA=texture2D(pavementMap,pavementPos*2.2).rgb;
          vec3 layerB=texture2D(pavementMap,pavementPos*.484+vec2(.31,.82)).rgb;
          diffuseColor.rgb=mix(layerA,layerB,.27)*1.32;
        }`,
        );
    };
  }
  let roads: T.Mesh | undefined, streets: T.Mesh | undefined;
  const labels = ghost || typeof document === "undefined" ? null : shopSigns(scene);
  const meshes: T.InstancedMesh[] = [];
  return (
    board: Board,
    points?: Point[],
    bad = false,
    cuts: Cuts = [],
    simple = false,
    moods?: ReadonlyMap<Point, { happy: number }>,
    stages?: ReadonlyMap<string, number>,
    far = false,
    input?: GeometryData,
    output?: GeometryData,
    modules?: Set<string>,
  ) => {
    const lettering: Pick<NonNullable<typeof labels>, "add"> | null = output ? {
      add(k, root, large=false) { output.signs.push([k, root.toArray(), large]); }
    } : labels;
    if (roads) {
      scene.remove(roads);
      roads.geometry.dispose();
      roads = undefined;
    }
    if (streets) {
      scene.remove(streets);
      streets.geometry.dispose();
      streets = undefined;
    }
    way.length = wayNormal.length = wayLane.length = 0;
    const vertices: number[] = [],
      tints: number[] = [],
      indices: number[] = [];
    const kit = catalog();
    const pieces: [T.Matrix4, string][] = [];
    const brickwork: typeof pieces = [];
    const asphalt: typeof pieces = [],
      concrete: typeof pieces = [];
    const windows: typeof pieces = [];
    const leaves: typeof pieces = [];
    const extra: Record<Form, typeof pieces> = {
      orb: leaves,
      ring: [],
      drum: [],
      cone: [],
      roof: [],
    };
    const gables: typeof pieces = [];
    const broad: typeof pieces = [];
    const trees: typeof pieces = [],
      pines: typeof pieces = [];
    const blocks: [T.Matrix4, T.Color][] = [];
    const parked = shells.map(() => [] as typeof pieces);
    const roofs: typeof pieces = [];
    const shade = bad ? "#fa3841" : "#24ee84";
    if (input) {
      for(const [k,m,large] of input.signs) labels?.add(k,new T.Matrix4().fromArray(m),large);
      for(const [m,args] of input.inserts) kit.attach(new T.Matrix4().fromArray(m))(...args);
    }
    if (!input) for (const p of points ?? Object.values(board)) {
      const piece =
        "deck" in p && p.deck
          ? (p as import("./city.ts").Piece)
          : board[key(p)];
      const deck = piece?.deck;
      const turn =
        piece?.axis === "z"
          ? 1
          : piece?.kind === "decor"
            ? piece.turn
            : piece && building(piece.kind)
              ? piece.plot
                ? piece.turn
                : frontage(board, piece, piece.turn)
              : 0;
      let mouth = false;
      const height = (x: number, z: number) =>
        mouth
          ? Math.max(0, elevation(x, z, cuts))
          : roadSurface(deck, x, z, cuts);
      const base = height(p.x, p.z);
      const origin = piece ? center(piece) : p;
      const [width, depth] =
        piece?.plot && building(piece.kind) ? sizes[piece.kind] : [1, 1];
      const samples =
        piece && building(piece.kind)
          ? squares(piece).flatMap((q) =>
              [-0.49, 0, 0.49].flatMap((a) =>
                [-0.49, 0, 0.49].map((b) => height(q.x + a, q.z + b)),
              ),
            )
          : [base];
      const pad = Math.max(...samples);
      const pose =
        piece && building(piece.kind)
          ? streetPose(board, piece, turn, width, depth)
          : { angle: (turn * Math.PI) / 2, scale: 1, clearance: 0,offset:0 };
      const root = new T.Matrix4()
        .makeRotationY(pose.angle)
        .scale(new T.Vector3(pose.scale, 0.32 + 0.68 * pose.scale, pose.scale))
        .setPosition(origin.x+Math.sin(pose.angle)*pose.offset, piece?.kind === "bridge" ? 0 : pad, origin.z+Math.cos(pose.angle)*pose.offset);
      function tree(x: number, y: number, z: number, size: number) {
        if (ghost || (far && size < 0.35)) return;
        const at = new T.Vector3(x, y, z).applyMatrix4(root);
        const seed = streetSeed({
          x: Math.round(at.x * 100),
          z: Math.round(at.z * 100),
        });
        const pine =
          piece.kind === "decor"
            ? piece.decor === "pine" ||
              (piece.decor === "forest" && seed % 3 === 1)
            : size > 0.31 && seed % 6 === 1;
        const h = size * (0.93 + (seed % 7) * 0.037);
        const w = h * (pine ? 0.76 : 0.76 + ((seed >>> 5) % 8) * 0.047);
        (pine ? pines : !simple && size > 0.3 ? broad : trees).push([
          new T.Matrix4()
            .makeRotationY((seed % 60) * 0.105)
            .scale(new T.Vector3(w, h, w))
            .setPosition(at.x, at.y + h * 0.425, at.z),
          piece.decor === "cherry"
            ? "#ffadbb"
            : [
                "#e8edd4",
                "#becda8",
                "#bccbbf",
                "#cfdcae",
                "#ced7ac",
                "#a9c4a6",
              ][(seed >>> 9) % 6],
        ]);
      }
      const shape: Shape = (kind, x, y, z, w, h, d, c, rx = 0, rz = 0) => {
        if (simple && (kind === "ring" || Math.max(w, h, d) < (far ? 0.32 : 0.18))) return;
        const m = new T.Matrix4()
          .makeRotationFromEuler(new T.Euler(rx, 0, rz))
          .scale(new T.Vector3(w, h, d))
          .setPosition(x, y, z)
          .premultiply(root);
        extra[kind].push([m, ghost ? shade : c]);
      };
      // Sample in world coordinates so adjoining tiles share a continuous surface.
      const bend =
        (piece?.kind === "road" || isTrack(piece?.decor)) &&
        (!!deck?.tunnel ||
          [0, -0.5, 0.5].some((dx) =>
            [0, -0.5, 0.5].some((dz) => height(p.x + dx, p.z + dz) > 0),
          ));
      function box(
        x: number,
        y: number,
        z: number,
        w: number,
        h: number,
        d: number,
        color: string,
        slant = 0,
        yaw = 0,
        tiled = false,
      ) {
        if (
          simple &&
          piece &&
          building(piece.kind) &&
          Math.max(w * h, h * d, w * d) < (far ? 0.032 : 0.009)
        )
          return;
        const m = new T.Matrix4()
          .makeRotationY(yaw)
          .multiply(new T.Matrix4().makeRotationZ(slant))
          .scale(new T.Vector3(w, h, d))
          .setPosition(x, y, z);
        m.premultiply(root);
        if (!bend) {
          if (!ghost && !simple && (output || typeof document !== "undefined")) {
            if (color === "#9f6952") {
              brickwork.push([m, "#ffffff"]);
              return;
            }
            if (color === asphaltColor) {
              asphalt.push([m, "#e2e4e6"]);
              return;
            }
            if (["#c5beb0", "#c2bdb1", "#b6b4ad", "#bcb9b0"].includes(color)) {
              concrete.push([m, "#ece6da"]);
              return;
            }
          }
          if (!ghost && !simple && tiled) {
            roofs.push([m, color]);
            return;
          }
          if (
            !ghost &&
            piece?.incident?.kind !== "neon" &&
            (color === "#365461" || color === "#405f6b" || color === "#547681")
          )
            windows.push([m, "#ffffff"]);
          else pieces.push([m, ghost ? shade : color]);
          return;
        }
        const shape = roadBox(w, d, simple ? 4 : 8),
          pos = shape.attributes.position,
          off = vertices.length / 3;
        const tint = new T.Color(ghost ? shade : color),
          q = new T.Vector3();
        for (let i = 0; i < pos.count; i++) {
          q.fromBufferAttribute(pos, i).applyMatrix4(m);
          vertices.push(q.x, q.y - base + height(q.x, q.z), q.z);
          tints.push(tint.r, tint.g, tint.b);
        }
        for (const i of shape.index!.array) indices.push(i + off);
      }
      if (highlight && piece) {
        if (piece.kind === "bridge")
          box(0, 0.066, 0, 1, 0.006, 0.72, "#23ea89");
        else
          pavement(piece, board, (x, y, z, w, h, d, color, slant, yaw) => {
            if (
              color === asphaltColor ||
              color === cycleColor ||
              color === walkColor
            )
              box(x, 0.057, z, w, 0.005, d, color, slant, yaw);
          });
        continue;
      }
      if (ghost && (bad || piece?.kind !== "road"))
        box(0, 0.04, 0, width - 0.03, 0.05, depth - 0.03, shade);
      if (!piece || (bad && piece.kind !== "house")) continue;
      if (piece.town) {
        if(piece.town==="hall"&&cuts[0]?.hub){
          shape("drum",0,.012,0,4.86,.035,4.86,"#d4bea1");
          shape("drum",0,.033,0,4.52,.018,4.52,"#84aa66");
          box(0,.047,0,2.08,.046,1.74,"#f4bd46");
          box(0,.07,0,1.96,.035,1.62,"#f6e6c6");
          for(let i=0;i<8;i++){
            const a=i*Math.PI/4;
            box(1.61*Math.sin(a),.048,1.61*Math.cos(a),.33,.026,1.59,"#f9e4bf",0,a);
            tree(1.79*Math.sin(a+.39),.05,1.79*Math.cos(a+.39),.55);
          }
          root.scale(new T.Vector3(1.95,1.55,1.95));
        }
        if(piece.town==="office"){
          // Long façade follows the tangent of the central roundabout.
          const angle = Math.atan2(10-origin.x,-origin.z);
          root.makeRotationY(angle).setPosition(10-4.08*Math.sin(angle),base,-4.08*Math.cos(angle));
          lettering?.add("wardHall",root);
        }
        municipalModel(piece.town, box, shape);
        continue;
      }
      if (piece.kind === "decor" && piece.decor) {
        if (isTrack(piece.decor) || trackFor(piece.decor)) {
          railway(box, piece, board);
          continue;
        }
        if (piece.bus)
          box(0, 0.741, 0, 0.81, 0.026, 0.46, busColors[piece.bus - 1]);
        if (
          !ghost &&
          ["pine", "oak", "forest", "cherry"].includes(piece.decor)
        ) {
          tree(0, 0.04, 0, 0.99 + (streetSeed(p) % 6) * 0.081);
          if (piece.decor === "forest")
            for (const a of [-1, 1])
              tree(
                a * 0.26,
                0.04,
                -a * 0.26,
                0.62 + (streetSeed(p) % 5) * 0.058,
              );
          continue;
        }
        ornament(piece.decor, box, shape, Math.abs(p.x * 31 + p.z * 17));
        continue;
      }
      if (building(piece.kind)) {
        if (!ghost && pose.clearance > 0) {
          const distance = pose.clearance / pose.scale,
            run = distance - depth * 0.464;
          if (run > 0.012 && run < 1.2) {
            const pathY = 0.042 / (0.32 + 0.68 * pose.scale);
            const outer = width * (shop(piece.kind) ? 0.83 : 0.32);
            box(
              0,
              pathY - 0.015,
              distance - run * 0.5,
              outer,
              0.068,
              run + 0.04,
              "#bcb9b0",
            );
            if (!simple && run > 0.14 && home(piece.kind))
              for (const sign of [-1, 1]) {
                box(
                  sign * width * 0.39,
                  pathY - 0.02,
                  distance - run * 0.5,
                  width * 0.28,
                  0.047,
                  run,
                  "#63764d",
                );
                tree(
                  sign * width * 0.39,
                  pathY + 0.012,
                  distance - run * 0.46,
                  0.28,
                );
              }
          }
        }
        const drop =
          (pad - Math.min(...samples) + 0.25) / (0.32 + 0.68 * pose.scale);
        box(
          0,
          -drop / 2,
          0,
          width - 0.052,
          drop + 0.046,
          depth - 0.052,
          "#96816c",
        );
        const stage = stages?.get(key(piece));
        if (stage) {
          scaffold(box, width, depth, stage);
          continue;
        }
        box(0, 0.008, 0, width - 0.027, 0.054, depth - 0.027, "#d3c4ae");
        if (piece.signature) {
          signature(piece.signature, box, shape);
          continue;
        }
        if (
          piece.plot &&
          (piece.kind === "mall" ||
            piece.kind === "hospital" ||
            piece.kind === "university")
        ) {
          landmark(piece.kind, box, shape);
          if (!simple) lettering?.add(piece.kind, root, true);
          continue;
        }
        if (piece.kind === "parking") {
          if (!piece.plot) root.scale(new T.Vector3(0.5, 1, 0.5));
          box(0, 0.045, 0, 1.91, 0.034, 1.91, "#586571");
          for (const s of [-1, 1]) {
            box(s * 0.91, 0.113, 0, 0.07, 0.115, 1.88, "#e6dac1");
            box(s * 0.65, 0.105, -0.88, 0.48, 0.1, 0.11, "#60954c");
            for (let i = 0; i < 6; i++) {
              const z = -0.78 + i * 0.315;
              box(s * 0.6, 0.064, z, 0.51, 0.006, 0.016, "#fff2ca");
              if (i === 5 || i === (s === 1 ? 1 : 3) || (i === 4 && s === -1))
                continue;
              box(
                s * 0.6,
                0.121,
                z + 0.155,
                0.373,
                0.102,
                0.186,
                ["#ffc15c", "#488ab3", "#fff5d9", "#d45543", "#87c6a3"][
                  s === 1 ? i : 4 - i
                ],
              );
              box(s * 0.61, 0.193, z + 0.155, 0.213, 0.064, 0.162, "#28475b");
              box(s * 0.61, 0.23, z + 0.155, 0.144, 0.019, 0.166, "#edf4e8");
            }
          }
          box(-0.42, 0.24, 0.87, 0.034, 0.38, 0.034, "#334456");
          box(-0.42, 0.474, 0.87, 0.253, 0.259, 0.036, "#2264af");
          for (const [x, y, w, h] of [
            [-0.055, 0, 0.03, 0.18],
            [0, 0.078, 0.126, 0.03],
            [0.051, 0.039, 0.029, 0.09],
            [0, 0, 0.126, 0.028],
          ])
            box(-0.42 + x, 0.474 + y, 0.892, w, h, 0.01, "#fffefa");
          box(0.32, 0.16, 0.89, 0.085, 0.22, 0.09, "#ffc44d");
          for (let i = 0; i < 6; i++)
            box(
              0.265 - i * 0.09,
              0.247,
              0.89,
              0.09,
              0.032,
              0.033,
              i % 2 ? "#fff5da" : "#e15542",
            );
          continue;
        }
        if (joint(piece.kind)) {
          monument(piece.kind, box, shape);
          continue;
        }
        root.scale(new T.Vector3(width, 1, depth));
      }
      const insert: Insert | undefined = ghost || simple ? undefined : output ? (...args) => {
        if(!modules?.has(args[0])) return false;
        output.inserts.push([root.toArray(), args]);
        return true;
      } : kit.attach(root);
      if (piece.kind === "road") {
        const crossing=riverSpan(piece,cuts);
        if (!ghost && crossing) {
          const a=position(piece);
          for(const q of links(board,piece)){
            if(!q.spoke) continue;
            const b=sampleEdge(piece,q,.5);
            const dx=b.x-a.x,dz=b.z-a.z,len=Math.hypot(dx,dz);
            if(!len)continue;
            const yaw=-Math.atan2(dz,dx);
            for(const side of [-1,1]){
              const offset=side*.34;
              const x=a.x-p.x-dz*offset/len,z=a.z-p.z+dx*offset/len;
              box(x+dx/2,-.014,z+dz/2,len+.012,.115,.078,"#86949c",0,yaw);
              box(x+dx/2,.175,z+dz/2,len+.012,.028,.035,"#e4ba76",0,yaw);
              box(x+dx*.55,.106,z+dz*.55,.035,.15,.035,"#35576a",0,yaw);
            }
          }
          if(waterDistance(a.x,a.z,cuts)>1.1)
            box(a.x-p.x,-.28,a.z-p.z,.26,.55,.26,"#89959a");
        }
        if (ghost || piece.hubRing || !surfaced(piece)) pavement(piece, board, box);
        else
          streetMesh(
            board,
            piece,
            (a, b, c, kind, half, n = [0, 1, 0]) => {
              const wa = height(a[0], a[1]) + a[2],
                wb = height(b[0], b[1]) + b[2],
                wc = height(c[0], c[1]) + c[2];
              // Keep the outward side in front whatever order the outline used.
              let nx = (wb - wa) * (c[1] - a[1]) - (b[1] - a[1]) * (wc - wa),
                ny = (b[1] - a[1]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[1] - a[1]),
                nz = (b[0] - a[0]) * (wc - wa) - (wb - wa) * (c[0] - a[0]);
              const size = Math.hypot(nx, ny, nz);
              if (size < 1e-9) return;
              const flip = nx * n[0] + ny * n[1] + nz * n[2] < 0;

              if (bend && n[1] === 1) {
                const s = (flip ? -1 : 1) / size;
                nx *= s;
                ny *= s;
                nz *= s;
              } else {
                const s = Math.hypot(n[0], n[1], n[2]);
                nx = n[0] / s;
                ny = n[1] / s;
                nz = n[2] / s;
              }
              for (let i = 0; i < 3; i++) {
                const second = (i === 1) !== flip;
                const v = !i ? a : second ? b : c;
                way.push(v[0], !i ? wa : second ? wb : wc, v[1]);
                wayNormal.push(nx, ny, nz);
                wayLane.push(kind, v[3], half);
              }
            },
            bend,
            simple,
          );
        if (crossing) continue;
        if (piece.trace && !piece.hubRing && !ghost && !piece.circle && !carFree(piece.road)) {
          const ns = links(board, piece),
            seed = streetSeed(p);
          if (ns.length === 2) {
            const sample = smoothPoint(
              sampleEdge(piece, ns[0], 0.5),
              piece.trace,
              sampleEdge(piece, ns[1], 0.5),
              0.5,
            );
            const edge = specs[piece.road ?? "street"].width * 0.5;
            const heading = -Math.atan2(sample.dz, sample.dx);
            for (const sign of [-1, 1]) {
              const x = sample.x - p.x - sample.dz * (edge + 0.071) * sign,
                z = sample.z - p.z + sample.dx * (edge + 0.071) * sign;
              if (onAsphalt(board, { x: p.x + x, z: p.z + z })) continue;
              const y = height(p.x + x, p.z + z) - base;
              if (
                piece.road === "grove" ||
                (seed + (sign === 1 ? 1 : 0)) % 4 === 1
              ) {
                tree(x, y + 0.065, z, 0.53 + (seed % 4) * 0.058);
              } else if (!simple && sign === 1 && seed % 2 === 1) {
                shape("drum", x, y + 0.363, z, 0.015, 0.616, 0.015, "#4b5257");
                box(
                  x + sample.dz * 0.084 * sign,
                  0.664,
                  z - sample.dx * 0.084 * sign,
                  0.016,
                  0.013,
                  0.18,
                  "#4b5257",
                  0,
                  heading,
                );
                box(
                  x + sample.dz * 0.175 * sign,
                  0.655,
                  z - sample.dx * 0.175 * sign,
                  0.047,
                  0.021,
                  0.083,
                  "#b3bab8",
                  0,
                  heading,
                );
              } else if (
                !simple &&
                piece.road === "street" &&
                sign === 1 &&
                seed % 3 === 1
              ) {
                parked[parkable[seed % 4]].push([
                  new T.Matrix4()
                    .makeRotationY(heading)
                    .scale(new T.Vector3(0.75, 0.76, 0.688))
                    .setPosition(
                      sample.x - p.x - sample.dz * 0.243,
                      y + 0.049,
                      sample.z - p.z + sample.dx * 0.243,
                    )
                    .premultiply(root),
                  ["#819399", "#e5e3de", "#3e5268", "#787574"][seed % 4],
                ]);
              }
            }
          }
        }
        if (!deck && !piece.trace && (!piece.road || piece.road === "street")) {
          const ns = links(board, piece);
          if (ns.length === 2 && (ns[0].x === ns[1].x || ns[0].z === ns[1].z)) {
            const vertical = ns[0].x === ns[1].x;
            if (
              !simple &&
              !ghost &&
              !bend &&
              !piece.bus &&
              streetSeed(p) % 3 !== 0
            ) {
              // Leave the cycle lane, crossing and through traffic clear.
              const paint = ["#706f6b", "#c4c1b5", "#364a60", "#883b35"][
                Math.abs(p.x + p.z) % 4
              ];
              const seed = streetSeed(p),
                side = seed % 2 ? 1 : -1;
              parked[parkable[(seed >>> 6) % 4]].push([
                new T.Matrix4()
                  .makeRotationY(
                    (vertical ? -Math.PI / 2 : 0) + (side < 0 ? Math.PI : 0),
                  )
                  .scale(new T.Vector3(0.78, 0.8, 0.715))
                  .setPosition(
                    vertical ? 0.247 * side : 0,
                    0.045,
                    vertical ? 0 : 0.247 * side,
                  )
                  .premultiply(root),
                paint,
              ]);
            }
            if (!simple && !ghost) {
              if (!bend && (p.x + p.z) % 3 === 0) {
                const pole = streetSeed(p) % 2 ? 0.38 : -0.38,
                  iron = "#535d60";
                shape(
                  "drum",
                  vertical ? pole : -0.24,
                  0.354,
                  vertical ? -0.24 : pole,
                  0.016,
                  0.59,
                  0.016,
                  iron,
                );
                shape(
                  "drum",
                  vertical ? pole : -0.24,
                  0.139,
                  vertical ? -0.24 : pole,
                  0.03,
                  0.152,
                  0.03,
                  iron,
                );
                box(
                  vertical ? pole * 0.83 : -0.24,
                  0.648,
                  vertical ? -0.24 : pole * 0.83,
                  vertical ? 0.148 : 0.012,
                  0.014,
                  vertical ? 0.012 : 0.148,
                  iron,
                );
                box(
                  vertical ? pole * 0.64 : -0.24,
                  0.64,
                  vertical ? -0.24 : pole * 0.64,
                  vertical ? 0.1 : 0.048,
                  0.022,
                  vertical ? 0.048 : 0.1,
                  iron,
                );
                box(
                  vertical ? pole * 0.64 : -0.24,
                  0.625,
                  vertical ? -0.24 : pole * 0.64,
                  vertical ? 0.084 : 0.035,
                  0.009,
                  vertical ? 0.035 : 0.084,
                  "#e4deca",
                );
              }
              if (Math.abs(p.x * 11 + p.z * 5) % 5 === 1)
                insert?.(
                  "hydrant",
                  vertical ? -0.4 : -0.21,
                  0.115,
                  vertical ? -0.21 : -0.4,
                  0.035,
                  0.093,
                  0,
                );
              if (!bend && (p.x + p.z) % 3 === 0) {
                const a = vertical ? 0.19 : 0,
                  b = vertical ? 0 : 0.19;
                shape("drum", a, 0.044, b, 0.074, 0.003, 0.074, "#272b2d");
                for (let j = -2; j <= 2; j++)
                  box(a, 0.046, b + j * 0.011, 0.046, 0.001, 0.004, "#55595e");
              }
            }
            for (const sign of [-1, 1]) {
              if (Math.abs(piece.x * 7 + piece.z * 11 + sign) % 2 !== 0)
                continue;
              const x = vertical ? 0.413 * sign : 0.23,
                z = vertical ? 0.23 : 0.413 * sign;
              tree(
                x,
                height(p.x + x, p.z + z) - base + 0.064,
                z,
                0.52 + (Math.abs(piece.x + piece.z) % 3) * 0.072,
              );
            }
          }
        }
        if (!ghost && piece.road === "grove") {
          const near = links(board, piece);
          const horizontal = near.some((q) => q.x !== piece.x),
            vertical = near.some((q) => q.z !== piece.z);
          if (!(horizontal && vertical)) {
            const alongZ =
              vertical || (!horizontal && (piece.dir ?? 0) % 2 === 1);
            for (const s of [-1, 1]) {
              const x = alongZ ? 0.429 * s : 0,
                z = alongZ ? 0 : 0.429 * s;
              const dy = height(p.x + x, p.z + z) - base;
              box(
                x,
                0.046,
                z,
                alongZ ? 0.124 : 0.32,
                0.075,
                alongZ ? 0.32 : 0.124,
                "#789a51",
              );
              tree(x, dy + 0.074, z, 0.54);
            }
          }
        }
        if (deck) {
          const vertical = deck.start.x === deck.end.x;
          if (deck.tunnel) {
            if (portal(piece)) {
              mouth = true;
              doorway(
                box,
                vertical,
                (vertical ? p.z - deck.start.z : p.x - deck.start.x) === 1
                  ? 1
                  : -1,
              );
            }
            continue;
          }
          const cross = (
            a: number,
            y: number,
            b: number,
            w: number,
            h: number,
            d: number,
            c: string,
          ) => (vertical ? box(b, y, a, d, h, w, c) : box(a, y, b, w, h, d, c));
          const lift = rise(deck, p.x, p.z);
          cross(0, -0.065, 0, 1, 0.076, 0.74, "#92999c");
          for (const side of [-1, 1]) {
            cross(0, -0.045, side * 0.365, 1, 0.083, 0.045, "#466567");
            cross(0, 0.155, side * 0.347, 1, 0.026, 0.032, "#f8d699");
            for (const x of [-0.35, 0, 0.35])
              cross(x, 0.115, side * 0.347, 0.026, 0.09, 0.026, "#53656b");
          }
          if (!board[key(p)] && lift > 0.35) {
            cross(0, -0.136, 0, 0.24, 0.09, 0.67, "#b8b6aa");
            for (const s of [-1, 1]) {
              cross(
                0,
                -lift / 2 - 0.06,
                s * 0.205,
                0.16,
                lift - 0.09,
                0.125,
                "#d6d3c6",
              );
              cross(0, -lift + 0.01, s * 0.205, 0.28, 0.09, 0.23, "#899494");
            }
          }
        }
        if (!board["20,0"]?.spoke && p.x === entry.x && p.z === entry.z) {
          for (const a of [-0.43, 0.43])
            box(0, 0.345, a, 0.032, 0.69, 0.04, "#394845");
          box(0, 0.69, 0, 0.075, 0.24, 0.91, "#faf6dc");
          box(0, 0.69, 0, 0.087, 0.2, 0.86, "#126755");
          for (const a of [-0.2, 0.2])
            box(0, 0.69, a, 0.1, 0.12, 0.035, "#fff9df");
        }
      } else if (piece.kind === "bridge") {
        const along = (step: number) => {
          let n = 0;
          while (true) {
            const next =
              board[
                key({
                  x: p.x + (turn ? 0 : (n + 1) * step),
                  z: p.z - (turn ? (n + 1) * step : 0),
                })
              ];
            if (next?.kind !== "bridge" || next.axis !== piece.axis) return n;
            n++;
          }
        };
        const left = along(-1),
          length = left + 1 + along(1),
          inset = length === 1 ? 0.2 : 0.5;
        if (piece.shared) root.scale(new T.Vector3(1, 1.5, 1.1));
        const red = piece.shared ? "#217a7a" : "#bc4938",
          cream = "#ffebbd",
          steel = "#384954";
        box(0, 0.005, 0, 1, 0.09, 0.86, steel);
        box(0, 0.052, 0, 1, 0.012, 0.72, "#626568");
        for (const x of [-0.25, 0.25])
          box(x, 0.061, 0, 0.26, 0.006, 0.022, cream);
        const cable = (t: number) => {
          const d = Math.min(t, length - t);
          return d < inset
            ? 0.18 + (0.98 * d) / inset
            : 0.4 + 0.76 * ((2 * t - length) / (length - 2 * inset)) ** 2;
        };
        for (const z of [-0.4, 0.4]) {
          box(0, 0.068, z, 1, 0.05, 0.1, cream);
          box(0, 0.17, z, 1, 0.032, 0.036, red);
          for (let i = 0; i < 10; i++) {
            const x = i / 10,
              a = cable(left + x),
              b = cable(left + x + 0.1);
            box(
              x - 0.45,
              (a + b) / 2,
              z,
              Math.hypot(0.1, b - a) + 0.01,
              0.032,
              0.032,
              red,
              Math.atan2(b - a, 0.1),
            );
            if (i % 2 === 1)
              box(x - 0.5, (a + 0.09) / 2, z, 0.015, a - 0.09, 0.015, steel);
          }
        }
        for (const t of [inset, length - inset]) {
          const x = t - left - 0.5;
          if (Math.abs(x) > 0.49) continue;
          for (const z of [-0.4, 0.4]) {
            box(x, -0.16, z, 0.2, 0.38, 0.19, "#a7957d");
            box(x, 0.59, z, 0.11, 1.26, 0.1, red);
            box(x, 1.24, z, 0.13, 0.05, 0.12, cream);
          }
          if (piece.shared) {
            box(x, 1.32, 0, 0.16, 0.08, 1.02, "#edb745");
            for (const a of [-1, 1])
              box(x, 1.413, 0.4 * a, 0.095, 0.144, 0.095, "#fff0ac");
          }
          for (const y of [0.88, 1.11]) box(x, y, 0, 0.1, 0.075, 0.8, red);
        }
      } else if (piece.kind === "park") {
        details(piece.kind, 0, box, shape);
        box(0, 0.04, 0, 0.96, 0.08, 0.96, "#788956");
        box(0, 0.09, 0, 0.2, 0.03, 0.94, "#c0b8a6");
        for (const a of [-1, 1]) {
          tree(a * 0.27, 0.08, -0.19, 0.69);
          for (const i of [-1, 1])
            box(
              0.28 * a + 0.11 * i,
              0.135,
              0.26,
              0.025,
              0.11,
              0.092,
              "#604534",
            );
          for (let j = 0; j < 3; j++)
            box(
              0.28 * a,
              0.19,
              0.21 + j * 0.045,
              0.31,
              0.025,
              0.039,
              "#bb7948",
            );
          box(0.28 * a, 0.264, 0.2, 0.31, 0.093, 0.022, "#965132");
          for (let j = 0; j < 4; j++)
            leaves.push([
              new T.Matrix4()
                .makeScale(0.083, 0.078, 0.085)
                .setPosition(0.17 * a + j * a * 0.08, 0.117, 0.42)
                .premultiply(root),
              ghost ? shade : j % 2 ? "#ffbc44" : "#fff3db",
            ]);
        }
      } else if (
        [
          "office",
          "bureau",
          "skyscraper",
          "hotel",
          "flats",
          "loft",
          "studio",
          "tower",
          "residence",
          "mansion",
          "terrace",
          "duplex",
          "bank",
        ].includes(piece.kind) ||
        ([
          "fashion",
          "cafe",
          "book",
          "market",
          "bakery",
          "restaurant",
          "pharmacy",
          "flower",
          "barber",
        ].includes(piece.kind) &&
          streetSeed(p) % 3 !== 0)
      ) {
        const modern= ["office","bureau","skyscraper","hotel","tower","residence"].includes(piece.kind)||(["flats","studio","loft","mansion"].includes(piece.kind)&&streetSeed(p)%3!==0);
        const model=modern?frontageModel:cityBlock;
        model(
          piece,
          box,
          tree,
          (x, y, z, w, h, d, style, floors, bays) => {
            if (ghost || (!output && typeof document === "undefined")) {
              box(x, y, z, w, h, d, shade);
              return;
            }
            blocks.push([
              new T.Matrix4()
                .makeScale(w, h, d)
                .setPosition(x, y, z)
                .premultiply(root),
              new T.Color(style, floors, bays),
            ]);
          },
          simple,
          width,
          depth,
          insert,
        );
        if (
          !simple &&
          shop(piece.kind) &&
          piece.kind !== "hotel" &&
          !["office", "bureau", "skyscraper"].includes(piece.kind)
        )
          lettering?.add(piece.kind, root);
      } else if (plant(piece.kind)) {
        workshop(piece.kind, box, shape, simple, insert, streetSeed(p));
      } else if (service(piece.kind) || shop(piece.kind)) {
        const h = commercial(piece.kind, box, insert);
        if (
          !simple &&
          service(piece.kind) &&
          !["clinic", "dental", "pharmacy"].includes(piece.kind)
        )
          details(piece.kind, h, box, shape);
        if (shop(piece.kind) && !simple) {
          if (streetSeed(p) % 2)
            for (let i = -1; i <= 1; i++)
              box(
                i * 0.143,
                h + 0.071,
                0.151,
                0.133,
                0.017,
                0.216,
                "#344653",
                -0.08,
              );
          tree(-0.432, 0.06, 0.346, 0.36);
        }
        if (
          !["pool", "garden", "fire", "guard", "police", "rescue"].includes(
            piece.kind,
          )
        )
          if (
            !simple &&
            piece.incident?.kind !== "neon" &&
            piece.incident?.kind !== "cooler"
          )
            lettering?.add(piece.kind, root);
      } else if (home(piece.kind)) {
        residence(
          piece,
          box,
          tree,
          simple,
          (w, h, d, y, c, z) =>
            gables.push([
              new T.Matrix4()
                .makeScale(w, h, d)
                .setPosition(0, y, z)
                .premultiply(root),
              ghost ? shade : c,
            ]),
          insert,
        );
      }
    }
    for (const mesh of meshes) {
      scene.remove(mesh);
      mesh.dispose();
    }
    meshes.length = 0;
    // Identical batch order on both sides keeps materials and shared meshes local.
    let slot = 0;
    function batch(
      geometry: T.BufferGeometry,
      parts: [T.Matrix4, string | T.Color][],
    ) {
      const packed = input?.batches[slot++];
      if (output) {
        if (!parts.length) { output.batches.push(null); return; }
        const matrix = new Float32Array(parts.length*16);
        const color = new Float32Array(parts.length*3);
        parts.forEach(([m,c],i)=>{
          m.toArray(matrix,i*16);
          instanceTint(c).toArray(color,i*3);
        });
        output.batches.push({matrix,color});
        return;
      }
      if (!packed && !parts.length) return;
      const mesh = new T.InstancedMesh(
        geometry,
        geometry === trunk
          ? bark
          : geometry === canopy
            ? canopyMat
            : shells.includes(geometry)
              ? enamel
              : parts === blocks
                ? blockMaterial
                : parts === pines
                  ? spruce
                  : geometry !== cube &&
                      geometry !== gableShape &&
                      geometry !== foliagePlane
                    ? formMat
                    : parts === brickwork
                      ? brick()
                      : parts === asphalt
                        ? paving("asphalt_02")
                        : parts === concrete
                          ? paving("concrete_pavement")
                          : parts === trees
                            ? linden
                            : parts === windows
                              ? windowGlass
                              : parts === roofs
                                ? tileMat
                                : mat,
        packed ? 0 : parts.length,
      );
      if(packed){
        mesh.instanceMatrix = new T.InstancedBufferAttribute(packed.matrix,16);
        mesh.instanceColor = new T.InstancedBufferAttribute(packed.color,3);
        mesh.count = packed.matrix.length/16;
      } else parts.forEach(([m, c], i) => {
        mesh.setMatrixAt(i, m);
        mesh.setColorAt(i, instanceTint(c));
      });
      mesh.receiveShadow = !ghost;
      mesh.castShadow = !ghost && (!simple || (parts !== windows && geometry !== foliagePlane));
      mesh.renderOrder = ghost ? 10 : 0;
      scene.add(mesh);
      meshes.push(mesh);
    }
    function restore(surface: Surface) {
      const g = new T.BufferGeometry();
      for(const k of ["position","normal","color","lane"] as const) {
        const a = surface[k];
        if(a) g.setAttribute(k,new T.BufferAttribute(a,3));
      }
      if(surface.index) g.setIndex(new T.BufferAttribute(surface.index,1));
      return g;
    }
    if (vertices.length || input?.roads) {
      const g = input?.roads ? restore(input.roads) : new T.BufferGeometry();
      if(!input) {
      g.setAttribute("position", new T.Float32BufferAttribute(vertices, 3));
      g.setAttribute("color", new T.Float32BufferAttribute(tints, 3));
      g.setIndex(indices);
      g.computeVertexNormals();
      }
      if(output) output.roads = {
        position:g.attributes.position.array as Float32Array,
        color:g.attributes.color.array as Float32Array,
        normal:g.attributes.normal.array as Float32Array,
        index:g.index!.array as Uint16Array|Uint32Array
      };
      roads = new T.Mesh(g, roadMat);
      roads.receiveShadow = !ghost;
      roads.castShadow = !ghost && !far;
      roads.renderOrder = ghost ? 10 : 0;
      scene.add(roads);
    }
    if (way.length || input?.streets) {
      const g = input?.streets ? restore(input.streets) : new T.BufferGeometry();
      if(!input) {
      g.setAttribute("position", way.attribute());
      g.setAttribute("normal", wayNormal.attribute());
      g.setAttribute("lane", wayLane.attribute());
      }
      if(output) output.streets = {
        position:g.attributes.position.array as Float32Array,
        normal:g.attributes.normal.array as Float32Array,
        lane:g.attributes.lane.array as Float32Array
      };
      streets = new T.Mesh(
        g,
        typeof document === "undefined" ? roadMat : streetMaterial(),
      );
      streets.receiveShadow = true;
      scene.add(streets);
    }
    labels?.finish();
    kit.flush(scene, meshes);
    batch(cube, brickwork);
    batch(cube, asphalt);
    batch(cube, concrete);
    batch(cube, pieces);
    batch(cube, windows);
    batch(gableShape, gables);
    batch(cube, roofs);
    batch(trunk, broad);
    batch(canopy, broad);
    batch(foliagePlane, trees);
    batch(foliagePlane, pines);
    batch(cube, blocks);
    shells.forEach((g, i) => batch(g, parked[i]));
    for (const k of Object.keys(extra) as Form[])
      batch(simple && k === "orb" ? smallCrown : forms[k], extra[k]);
  };
}
