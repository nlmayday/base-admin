import { describe, it, expect } from "vitest";
import { createApp, h } from "vue";
import { menuSections } from "./menu";
import { formatNumber } from "./metric";
import StatCard from "./StatCard.vue";
describe("ReUI", () => {
  it("keeps precision, zero and missing values distinct", () => {
    expect(formatNumber(12345.6, 2)).toBe("12,345.60");
    expect(formatNumber(0)).toBe("0");
    expect(formatNumber(null)).toBe("—");
    expect(formatNumber(NaN)).toBe("—");
  });
  it("groups visible adjacent paths without reordering", () => {
    const items = ["/a", "/b", "/c", "/d"].map(path => ({ path }));
    expect(menuSections(items)).toEqual([{ title: "", items }]);
    const groups = menuSections(items, {
      "/a": "A",
      "/b": "A",
      "/hidden": "X",
      "/d": "A"
    });
    expect(groups.map(s => s.title)).toEqual(["A", "", "A"]);
    expect(groups.flatMap(s => s.items)).toEqual(items);
  });
  it("reverses tone without changing direction", () => {
    const el = document.createElement("div");
    const app = createApp(() =>
      h(StatCard, { title: "A", value: 0, trend: 2, reverse: true })
    );
    app.mount(el);
    expect(el.querySelector(".negative")?.textContent).toContain("↑ +2%");
    app.unmount();
  });
});
