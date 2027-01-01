import { test } from "node:test";
import assert from "node:assert/strict";
import { fresh, plan, execute, key, adjacent } from "./city.ts";
import { survey, streetPose, parcel, sampleStroke } from "./survey.ts";
import { connected } from "./network.ts";
import { portable, restore } from "./archive.ts";
import { start } from "./world.ts";
import { roads } from "./config.ts";

const city = { ...fresh(21), cash: 100000, peak: 250 };
test("Tüm sokak, ana yol ve patika türlerinde serbest uçlar korunur", () => {
  for (const kind of Object.keys(roads)) {
    for (const bend of [0, -0.09]) {
      const path = {
        ...road,
        road: kind,
        alignment: bend ? "arc" : "free",
        stroke: { ...stroke, bend },
      };
      const result = plan(city, path, "local");
      assert.equal(result.error, "", kind);
      const town = execute(city, path, "local");
      const copy = restore(
        portable({ city: town, title: "Güzergâh", camera: start }),
      ).city;
      assert.equal(copy.board[key(end)].road, kind);
      assert.deepEqual(copy.board[key(end)].trace, stroke.finish);
      assert.equal(city.cash - town.cash, result.cost);
    }
  }
});
const stroke = {
  start: { x: 14, z: 0 },
  finish: { x: 8.2, z: 2.27 },
  bend: -0.09,
};
const at = parcel(stroke.start),
  end = parcel(stroke.finish);
const road = {
  type: "road",
  road: "boulevard",
  turn: 0,
  alignment: "arc",
  at,
  end,
  stroke,
};

test("Kavisli bulvar girişe bağlanır, geri alındığında eski yol korunur", () => {
  const built = execute(city, road, "local");
  assert.deepEqual(built.board[key(end)].trace, stroke.finish);
  assert.equal(connected(built.board).size, Object.keys(built.board).length);
  const undone = execute(built, { type: "undo" }, "local");
  assert.deepEqual(undone.board, city.board);
  assert.equal(undone.cash, city.cash);
});
test("Ev yola doğru döner ve kayıt açılınca aynı açıda kalır", () => {
  const built = execute(city, road, "local");
  for (const q of Object.values(built.board).filter((p) => p.trace)) {
    for (const a of adjacent(q)) {
      const cmd = { type: "house", at: a, turn: 0 };
      if (plan(built, cmd, "local").error) continue;
      const town = execute(built, cmd, "local");
      const pose = streetPose(town.board, town.board[key(a)], 0, 1, 1);
      if (Math.abs(Math.sin(2 * pose.angle)) < 0.05) continue;
      const saved = restore(
        portable({ city: town, title: "Kavis", camera: start }),
      ).city;
      assert.deepEqual(
        streetPose(saved.board, saved.board[key(a)], 0, 1, 1),
        pose,
      );
      assert.deepEqual(saved.board[key(end)].trace, stroke.finish);
      assert(pose.scale > 0 && pose.scale <= 1);
      assert(pose.clearance > 0);
      return;
    }
  }
  assert.fail("Eğri yola bakan arsa bulunamadı");
});
test("Kavis tersine çevrilebilir, geçersiz koordinatlar kabul edilmez", () => {
  const opposite = { ...stroke, bend: 0.09 };
  const a = sampleStroke(stroke, 0.5),
    b = sampleStroke(opposite, 0.5);
  assert(a.z > b.z);
  for (const bad of [
    { bend: NaN },
    { bend: -0.66 },
    { start: { x: 3, z: 7 } },
    { finish: { x: 8, z: Infinity } },
  ]) {
    assert.deepEqual(survey({ ...stroke, ...bad }, at, end), []);
    assert(
      plan(city, { ...road, stroke: { ...stroke, ...bad } }, "local").error,
    );
  }
});
