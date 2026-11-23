import { describe, expect, it } from "vitest";
import { fitActionWidth } from "./fit";

describe("fitActionWidth", () => {
  const limits = { min: 80, max: 400 };

  it("uses the widest row plus the cell's own padding and border", () => {
    // 内容 150，单元格外宽 120、可用 95 → 边距和边框共 25
    const w = fitActionWidth(
      [
        { content: 100, outer: 120, available: 95 },
        { content: 150, outer: 120, available: 95 }
      ],
      limits
    );
    expect(w).toBe(176); // 150 + 25 + 1 像素余量
  });

  it("rounds sub-pixel widths up", () => {
    const w = fitActionWidth(
      [{ content: 100.2, outer: 120, available: 96 }],
      limits
    );
    expect(w).toBe(126);
  });

  it("never goes below min or above max", () => {
    expect(
      fitActionWidth([{ content: 20, outer: 100, available: 76 }], limits)
    ).toBe(80);
    expect(
      fitActionWidth([{ content: 900, outer: 100, available: 76 }], limits)
    ).toBe(400);
  });

  it("returns null when nothing measurable is on screen", () => {
    expect(fitActionWidth([], limits)).toBeNull();
    // 表格藏在未激活的标签页里：宽度全是 0
    expect(
      fitActionWidth([{ content: 0, outer: 0, available: 0 }], limits)
    ).toBeNull();
  });
});
