import * as T from "three";
import { tile, limit } from "./world";
export function landscape(scene: T.Scene) {
  let seed = 78;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const shapes = {
    box: new T.BoxGeometry(),
    ball: new T.DodecahedronGeometry(0.5),
    pine: new T.CylinderGeometry(0.055, 0.5, 1, 9),
    log: new T.CylinderGeometry(0.4, 0.5, 1, 7),
    shade: new T.CylinderGeometry(0.5, 0.5, 1, 14),
  };
  type Shape = keyof typeof shapes;
  let owner = "";
  const updates: ((occupied: Set<string>) => void)[] = [];
  const batches = new Map<Shape, [T.Matrix4, string, string][]>();
  function add(
    k: Shape,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    color: string,
  ) {
    if (!batches.has(k)) batches.set(k, []);
    batches
      .get(k)!
      .push([
        new T.Matrix4().makeScale(w, h, d).setPosition(x, y, z),
        color,
        owner,
      ]);
  }
  const lines: number[] = [];
  for (let x = -limit; x <= limit; x++)
    for (let z = -limit; z <= limit; z++) {
      owner = "";
      const { y, water } = tile(x, z)!;
      const grass = ["#acd975", "#b3dc79", "#b6df80", "#b0da79"][
        Math.floor(rand() * 4)
      ];
      add(
        "box",
        x,
        (y - 1.3 - (water ? 0 : 0.1)) / 2,
        z,
        1,
        y + 1.3 - (water ? 0 : 0.1),
        1,
        water ? "#52cbd4" : "#eabe82",
      );
      if (!water) add("box", x, y - 0.058, z, 1.001, 0.116, 1.001, grass);
      for (const i of [-0.5, 0.5])
        lines.push(
          x + i,
          y + 0.009,
          z - 0.5,
          x + i,
          y + 0.009,
          z + 0.5,
          x - 0.5,
          y + 0.009,
          z + i,
          x + 0.5,
          y + 0.009,
          z + i,
        );
      owner = x + "," + z;
      const a = x + rand() * 0.42 - 0.21,
        b = z + rand() * 0.42 - 0.21;
      if (water) {
        add(
          "box",
          a,
          y + 0.006,
          b,
          0.1 + rand() * 0.4,
          0.012,
          0.035,
          "#a2f1e6",
        );
        if (rand() < 0.12) add("ball", a, y, b, 0.55, 0.32, 0.4, "#99afb0");
        continue;
      }
      const forest = Math.sin(x * 1.4 + z * 0.7) + Math.cos(z * 1.2 - x * 0.5);
      if (rand() < (forest > 0.5 ? 0.58 : 0.082) && Math.hypot(x, z) > 2.3) {
        const s = 0.66 + rand() * 0.73;
        add(
          "shade",
          a + 0.15,
          y + 0.006,
          b + 0.09,
          s,
          0.01,
          s * 0.76,
          "#000000",
        );
        add("log", a, y + 0.32 * s, b, 0.18 * s, 0.64 * s, 0.18 * s, "#975837");
        if (rand() < 0.53) {
          const dark = rand() < 0.5;
          for (let j = 0; j < 3; j++) {
            const r = s * (1 - j * 0.19);
            add(
              "pine",
              a,
              y + (0.71 + j * 0.32) * s,
              b,
              r,
              0.84 * s,
              r,
              (dark
                ? ["#247560", "#2e9070", "#43a47b"]
                : ["#468c48", "#65ab50", "#88bf59"])[j],
            );
          }
        } else {
          const color =
            rand() < 0.26 ? "#ff9981" : rand() < 0.32 ? "#ffca54" : "#8acb45";
          add("ball", a, y + 0.91 * s, b, s, 1.12 * s, s, color);
          add(
            "ball",
            a + 0.27 * s,
            y + 0.8 * s,
            b + 0.13 * s,
            0.64 * s,
            0.66 * s,
            0.64 * s,
            color,
          );
        }
      } else if (rand() < 0.21) {
        for (let i = 0; i < 3; i++)
          add(
            "ball",
            a + rand() * 0.3,
            y + 0.06,
            b + rand() * 0.3,
            0.105,
            0.14,
            0.105,
            i ? "#fff4cd" : "#ffa434",
          );
      } else if (rand() < 0.13)
        add("ball", a, y + 0.08, b, 0.48, 0.36, 0.41, "#70b956");
    }
  for (const [k, items] of batches) {
    const mesh = new T.InstancedMesh(
      shapes[k],
      k === "shade"
        ? new T.MeshBasicMaterial({
            transparent: true,
            opacity: 0.12,
            depthWrite: false,
          })
        : new T.MeshStandardMaterial({ flatShading: true }),
      items.length,
    );
    items.forEach(([m, c], i) => {
      mesh.setMatrixAt(i, m);
      mesh.setColorAt(i, new T.Color(c));
    });
    updates.push((occupied) => {
      items.forEach(([m, , id], i) =>
        mesh.setMatrixAt(
          i,
          occupied.has(id) ? new T.Matrix4().makeTranslation(0, -10, 0) : m,
        ),
      );
      mesh.instanceMatrix.needsUpdate = true;
    });
    mesh.castShadow = k !== "shade";
    mesh.receiveShadow = true;
    scene.add(mesh);
  }
  const grid = new T.LineSegments(
    new T.BufferGeometry().setAttribute(
      "position",
      new T.Float32BufferAttribute(lines, 3),
    ),
    new T.LineBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.38,
    }),
  );
  scene.add(grid);
  return {
    grid,
    clearLots: (occupied: Set<string>) => updates.forEach((f) => f(occupied)),
  };
}
