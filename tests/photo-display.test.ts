import { expect, it } from "vitest";
import { carCaption, dishCaption, photoDate, swipeStep } from "@/lib/photo-display";

it("keeps manually written captions, including numbers", () => {
  for (const title of ["2026 Christmas dinner", "Steak & potatoes", "7-layer dip"]) {
    expect(dishCaption({ title, tags: ["tomato"] })).toBe(title);
  }
});

it("displays up to three existing tags without rewriting photo metadata", () => {
  for (const title of ["20261011_091731", "IMG_0021.jpg", "1000001923", "20200725102616hdr1", ""]) {
    const item = { title, tags: [" salmon ", "salmon", "", "orange", "avocado", "onion"] };
    expect(dishCaption(item)).toBe("Salmon, orange, avocado");
    expect(item.title).toBe(title);
    expect(item.tags).toHaveLength(6);
  }
  expect(dishCaption({ title: "IMG_0005", tags: [] })).toBe("From the kitchen");
});

it("preserves the recorded calendar day and handles missing dates", () => {
  expect(photoDate("2026-10-11T01:22:00Z")).toBe("Oct 11, 2026");
  expect(photoDate(null)).toBe("");
  expect(photoDate("invalid")).toBe("");
});

it("only navigates on deliberate horizontal swipes", () => {
  expect(swipeStep(65, 2)).toBe(-1);
  expect(swipeStep(-60, 10)).toBe(1);
  expect(swipeStep(60, 70)).toBe(0);
  expect(swipeStep(20, 0)).toBe(0);
});
it("uses written car titles before tags", () => {
  expect(carCaption({ title: "GR Corolla x2", tags: ["toyota", "red"] })).toBe("GR Corolla x2");
});

it.each([
  ["20200725102128hdr1", ["2019", "honda", "civic", "type r", "black"], "2019 Honda Civic Type R"],
  ["1000000040", ["2017", "nissan", "sentra", "nismo", "white"], "2017 Nissan Sentra NISMO"],
  ["1000001923", ["Honda", "B16a"], "Honda B16A"],
  ["1000001921", ["Honda", "B16a", "civic", "1993", "white"], "1993 Honda Civic B16A"],
  ["IMG_1050.jpg", ["toyota", "gr corolla", "2024"], "2024 Toyota GR Corolla"],
  ["", [], "Garage"],
] as const)("labels camera title %s using only its tags", (title, tags, expected) => {
  expect(carCaption({ title, tags: [...tags] })).toBe(expected);
});
