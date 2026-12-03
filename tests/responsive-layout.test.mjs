import assert from "node:assert/strict";
import test from "node:test";
import { getLayoutSizing } from "../src/components/LayoutWrapper/layoutSizing.ts";

test("选用响应式布局后窄屏使用紧凑侧栏，宽屏恢复配置宽度", () => {
  const horizontal = {
    preferredWidth: 216,
    compactWidth: 80,
    minPageWidth: 1024,
    showSider: true,
  };
  assert.deepEqual(getLayoutSizing({ ...horizontal, compact: true }), {
    sideWidth: 80,
    contentMinWidth: 944,
  });
  assert.deepEqual(getLayoutSizing({ ...horizontal, compact: false }), {
    sideWidth: 216,
    contentMinWidth: 808,
  });
});

test("无侧栏时保留完整最小宽度，宽侧栏也不会产生负宽度", () => {
  assert.deepEqual(
    getLayoutSizing({
      preferredWidth: 216,
      compactWidth: 80,
      minPageWidth: 1024,
      showSider: false,
      compact: true,
    }),
    { sideWidth: 0, contentMinWidth: 1024 },
  );
  assert.equal(
    getLayoutSizing({
      preferredWidth: 216,
      compactWidth: 80,
      minPageWidth: 50,
      showSider: true,
      compact: false,
    }).contentMinWidth,
    0,
  );
});
