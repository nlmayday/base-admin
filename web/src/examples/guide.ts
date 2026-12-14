export default [
  [
    [
      "PageContainer / BaseCard",
      "页面纵向排列区块，卡片提供背景与内边距。title、description 为可选字符串，有标题时可用 #actions。默认插槽放内容。卡片可传 loading 布尔值，默认关闭。"
    ],
    ["SectionTitle", "title 必填，description 可选，#actions 放右侧操作。"],
    [
      "GridLayout",
      "默认插槽放子项，默认四列，容器不足 900px 转两列，不足 460px 转单列。ratio 支持 2:1、7:5、1:1，双栏不足 900px 时堆叠。"
    ],
    [
      "NumberDisplay",
      "value 为 number 或 null，precision 可选，默认保留原精度，指定后限制在 0–20 位。unit 为可选后缀。缺失或非有限值显示 —。"
    ],
    [
      "TrendTag",
      "value 为百分数，12.5 表示上涨 12.5%。reverse 默认为 false，开启后交换涨跌颜色，零值用中性色。"
    ],
    [
      "StatCard / StatGroup",
      "StatCard 需要 title 和 NumberDisplay 参数。可传 icon 组件、trend 数字、trendLabel 文案、reverse 或 compact 布尔值。#icon 和 #footer 可替换图标与趋势区。StatGroup 接受 items 指标数组，标题唯一，自动紧凑展示。"
    ],
    [
      "BaseChart",
      "option 传 ECharts 配置或 null，支持折线、柱状和饼图。height 默认 280 像素，label 默认为图表。#empty 放空状态操作。更新时替换整份配置。"
    ],
    [
      "RankList",
      "items 为按显示顺序排列的数组，每项含唯一 label、数值 value 和可选 unit。#value 接收 item。"
    ]
  ],
  [
    [
      "SearchForm",
      "默认插槽放常用条件，#extra 放可折叠条件，初始收起。@search 和 @reset 无参数，由调用方查询、清空条件和重置页码。"
    ],
    [
      "PureTableBar",
      "title 默认列表，columns 默认为空数组。#buttons 放工具，默认插槽提供 size 和 dynamicColumns。@refresh 重新查询。分页和排序交给表格或 usePagedTable。"
    ],
    ["ReStatusTag", "status 传 1 或 2，分别显示启用和停用。"],
    [
      "ElDrawer",
      "点击名称查看详情。v-model 控制显隐，title 设置标题，size 控制宽度，默认插槽放详情。"
    ]
  ],
  [
    [
      "ElForm / ElDialog",
      "表单用 model 和 rules 校验。弹窗用 v-model 控制显隐，#footer 放操作按钮。草稿通过校验后更新列表。"
    ],
    [
      "ActivityList",
      "items 每项含唯一 id、RFC 3339 时间 time、内容 text。默认插槽接收 item，可替换文案。"
    ],
    [
      "ReDateTime",
      "value 为时间字符串或空值，跟随框架显示时区，悬停查看另一个时区。"
    ],
    [
      "v-copy:click",
      "绑定非空字符串，点击复制。省略 :click 时默认双击。正式项目可用 v-perm 控制按钮可见性。"
    ]
  ],
  [
    [
      "MenuGroup",
      "放入菜单列表，title 为必填标题，collapsed 默认 false，折叠时显示短分隔线。"
    ],
    [
      "menuSections",
      "按相邻路径合并标题。正式项目在 public/platform-config.json 配置 MenuGroups，键为可见菜单路径，值为标题。"
    ],
    [
      "EmptyState",
      "text 默认为暂无数据，默认插槽放操作。BaseChart 的 option 为 null 时可通过 #empty 放入重试按钮。"
    ],
    ["StatCard", "null 表示缺失，隐藏单位和趋势。零值保留单位、精度和趋势。"]
  ]
];
