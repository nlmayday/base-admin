# 基础组件与示例中心

在仓库根目录执行以下命令。首次使用先在 web 目录安装项目依赖。

```sh
cd web
pnpm examples
```

命令自动打开 [组件示例](http://127.0.0.1:8849/examples.html)。专用启动命令固定使用本机 8849 端口，遇到端口占用会明确报错。如需改用其他端口，在 web 目录运行 `pnpm exec vite --host 127.0.0.1 --port 8850 --strictPort --open /examples.html`。无需登录或启动后端。页面右上角可切换明暗主题。每组示例的「复制代码」会复制完整 Vue 单文件组件，包含导入和演示数据，可粘贴到本项目的 Vue 页面中。

| 示例源码 | 可以试什么 |
| --- | --- |
| [工作台](../web/src/examples/Dashboard.vue) | 比较独立与紧凑指标，切换 7 天和 14 天，调整窗口宽度观察图表分栏 |
| [列表与详情](../web/src/examples/Listing.vue) | 展开筛选、查询、重置、分页、调整列和密度，点击名称打开详情抽屉 |
| [表单与弹窗](../web/src/examples/Editor.vue) | 试填空名称、保存草稿、查看动态、复制文本 |
| [菜单与空状态](../web/src/examples/Navigation.vue) | 折叠分组、加载环图、对比缺失值和零值 |

示例位于 `web/src/examples`，入口为 `web/examples.html`。主应用构建仅以 index.html 为入口。业务项目可一起移除这两个示例路径。示例使用本地数据，刷新后重置。

## 在同一端口查看完整后台

运行 `pnpm examples` 后，[组件示例](http://127.0.0.1:8849/examples.html) 和 [后台首页](http://127.0.0.1:8849/) 共用前端服务。后台首页会向本机 8080 端口请求会话信息。若后端没有启动，首页会进入 `#/server-error`。

要同时查看后台，在仓库根目录的另一个终端运行以下命令。这里只允许本机 8849 作为该开发实例的登录来源。

```sh
make deps-up
make migrate-up
ADMIN_HTTP_ADDR=127.0.0.1:8080 ADMIN_AUTH_ALLOWED_ORIGINS=http://127.0.0.1:8849 make run
```

后端启动后重新打开后台首页。初次登录按 [快速开始](../README.md#快速开始) 设置密码。

## 从一张卡片开始

```vue
<script setup lang="ts">
import { PageContainer, StatCard } from "@/components/ReUI";
import Timer from "~icons/ri/time-line";
</script>

<template>
  <PageContainer title="概览">
    <StatCard
      title="响应时间"
      :icon="Timer"
      :value="186"
      unit="ms"
      :trend="-8.6"
      trend-label="较上周"
      reverse
    />
  </PageContainer>
</template>
```

由调用方决定比较周期、计算方式和颜色含义。这里用 reverse 表示耗时下降时用正向颜色。组件不会请求接口、推算环比或判断权限。

## 组件接口

从 [ReUI 入口](../web/src/components/ReUI/index.ts) 按名称导入。下表中带问号的参数可省略，布尔选项默认关闭。除 SearchForm 外，以下组件没有自定义事件。数字与指标类型见 [metric.ts](../web/src/components/ReUI/metric.ts)。

| 组件 | 参数及默认行为 | 插槽与事件 |
| --- | --- | --- |
| PageContainer | title?、description? 为字符串，纵向排列内容 | 默认内容，有标题时提供 #actions |
| BaseCard | 同上，loading? 控制加载遮罩 | 默认内容，有标题时提供 #actions |
| SectionTitle | title 必填，description? 为说明文字 | #actions |
| GridLayout | ratio? 取 2:1、7:5 或 1:1。省略时四列，容器小于 900px 时两列，小于 460px 时单列。指定比例时小于 900px 直接单列 | 默认插槽按顺序放子项 |
| MenuGroup | title 为组名，collapsed? 为真时显示分隔线 | 放在菜单列表内 |
| NumberDisplay | value 为 number 或 null，precision? 指定 0–20 位小数，省略时最多 20 位。unit? 为后缀。非有限值或 null 显示短横线并隐藏单位 | 无 |
| TrendTag | value 为百分数，12.5 显示 +12.5%。reverse? 交换颜色，方向保持不变，零值中性 | 无 |
| StatCard | title 与 NumberDisplay 参数，icon? 为 Vue 组件，trend? 为百分数，trendLabel? 为比较说明，reverse?、compact? 控制颜色和密度。缺值时隐藏默认趋势 | #icon、#footer 替换图标和底部 |
| StatGroup | items 为 Metric 数组，按标题区分，紧凑排列 | 无 |
| BaseChart | option 为 ECharts 配置或 null，内置折线、柱状、饼图。height 默认 280px，label 默认为“图表”。传完整配置，更新时替换旧配置 | #empty 为空状态操作 |
| RankList | items 每项包含唯一 label、数字 value 和可选 unit，保留传入顺序 | #value 接收 item |
| ActivityList | items 每项包含唯一 id、RFC 3339 字符串 time 和文本 text，跟随显示时区 | 默认插槽接收 item |
| EmptyState | text 默认为“暂无数据” | 默认插槽放操作 |
| SearchForm | 表单状态由调用方持有，收起保留筛选值 | 默认插槽放常用条件，#extra 放折叠条件。@search、@reset 无参数，调用方清空条件并重置页码 |

## 侧边栏分组

在 [platform-config.json](../web/public/platform-config.json) 的顶层合并以下字段，保留原有配置。键对应当前侧栏菜单节点的 path，值为组名。

```json
{
  "MenuGroups": {
    "/": "概览",
    "/system": "管理",
    "/security": "管理"
  }
}
```

刷新后生效。垂直布局使用顶层菜单路径，混合布局桌面端使用当前侧栏的子菜单路径。横向导航不变。相邻同名组共享标题，未配置的路径独立显示且中断分组。分组只处理权限过滤后可见的节点，不改变菜单顺序或权限。省略 MenuGroups 可关闭分组。

## 复用已有能力

- 表格沿用 PureTableBar 和 usePagedTable，列配置、分页、排序与接口接入见[表格指南](table-guide.md)。
- 表单使用 el-form 和 el-form-item，弹窗使用 el-dialog 或已有 [ReDialog](../web/src/components/ReDialog/index.ts)，详情侧栏使用 el-drawer。
- ReStatusTag 接受 status 为 1（启用）或 2（停用）。其他状态可用 el-tag 自定义。
- ReDateTime 接受 value 为时间字符串或空值。复制非空字符串使用 `v-copy:click="text"`，默认双击使用 `v-copy="text"`。
- 按钮可用 `v-perm="'module:resource:edit'"` 控制可见性，服务端仍需校验权限。

## 调整主题

[ui.scss](../web/src/style/ui.scss) 复用 Element Plus 的背景、文字与主题色。全局数字采用等宽数字样式。正负颜色由 --ba-positive 和 --ba-negative 控制，深色模式使用 html.dark。可在页面容器上覆盖变量，局部调整密度。

```css
.compact-page {
  --ba-gap: 12px;
  --ba-padding: 14px;
  --ba-radius: 8px;
  --ba-row: 34px;
  --ba-number: 24px;
}
```

--ba-row 控制排行与动态列表的最小行高。表格密度继续由 PureTableBar 的 size 控制。图表使用主题色作为首色，也可在 option.color 中指定调色板。
