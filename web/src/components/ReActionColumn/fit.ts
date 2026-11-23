/** 一个操作单元格的测量结果（像素） */
export interface ActionCellSample {
  /** 按钮这一行内容的实际宽度（不换行时） */
  content: number;
  /** 单元格 td 的外宽 */
  outer: number;
  /** .cell 里扣掉左右内边距后给内容的宽度 */
  available: number;
}

export interface ActionWidthLimits {
  min: number;
  max: number;
}

/**
 * 按当前页各行按钮的实际宽度算出操作列宽：最宽那行 + 单元格自身的内边距和边框，
 * 再夹在 [min, max] 之间。没有可测的行（空表、表格还没显示）时返回 null，
 * 调用方保持原宽度不动。
 */
export function fitActionWidth(
  samples: readonly ActionCellSample[],
  { min, max }: ActionWidthLimits
): number | null {
  const needed = samples
    .filter(s => s.outer > 0 && s.content > 0)
    .map(s => s.content + (s.outer - s.available));
  if (needed.length === 0) return null;
  // 多留 1px，避免亚像素取整后最后一个字被裁掉
  const width = Math.ceil(Math.max(...needed)) + 1;
  return Math.min(max, Math.max(min, width));
}
