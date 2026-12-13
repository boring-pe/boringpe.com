import assert from "node:assert/strict";
import test from "node:test";
import { accessText, isRight } from "../src/lib/privacy.ts";

test("a privacy request kind is one of the rights, nothing else", () => {
  assert.equal(isRight("access"), true);
  assert.equal(isRight("nominate"), true);
  assert.equal(isRight("delete-everything"), false);
});

test("the access pack says what is held and when nothing is", () => {
  const text = accessText(
    [{ name: "Asha", organisation: "Northwind", phone: "+91 98", topic: "Own", note: "", slot: "2026-12-14 10:00", whatsapp: false, consent: "2026-12-13 on 2026-12-13" }],
    null,
  );
  assert.match(text, /Asha, Northwind/);
  assert.match(text, /Portal seat: none/);
  assert.match(accessText([], "Asha, admin, active"), /Portal seat: Asha, admin, active/);
});
