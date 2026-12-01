---
id: sh-classic
name: SH Classic
country: KR
category: desktop-business
homepage: 'https://github.com/coolmarvel/sh-design-system'
primary_color: '#2f6fed'
omd: '0.1'
mode: owned # 남의 브랜드를 관찰한 것이 아니라 이성현이 소유한 디자인 시스템
created: '2026-10-13'
updated: '2026-10-13'
author: 이성현 (SeongHyun Lee)
lineage:
  base: [sh-web-editor, sh-messenger] # 2026-10-13 사용자 지정 - 두 프로젝트가 기준, 나머지는 이 둘을 차용
  sh-web-editor: '크롬 실측값(DEXT5 3.5, 기본 회색 스킨, 2026-10-13 사용자 결정), 스킨 13종, 베벨 버튼, hover 테두리, 메뉴·툴바·대화상자 배치'
  sh-messenger: '중립 팔레트(글자·선·면), accent, 그림자, 타입 스케일, 프레임리스 타이틀바, 컨텍스트 메뉴 문법, 다크'
  refined_by: [sh-compositor, sh-econsent, sh-form-designer, remote-assist, pdf-editor-live]
platforms: [css, scss, less, js, tailwind3, tailwind4, dtcg, wpf, avalonia, ios, android, compose, flutter]
components:
  button:
    {
      bg: gradient.bevel,
      border: '1px color.control.border',
      radius: radius.none,
      height: size.control.md,
      padding: '0 space.12',
      font: 'font.size.body / font.weight.semibold',
      hover: 'bg color.canvas + border color.hover-edge',
      pressed: 'bg color.control.pressed',
      focus: '1px dotted color.text, inset 3px',
    }
  button-primary:
    {
      bg: color.accent,
      border: '1px color.accent-pressed',
      fg: color.on-accent,
      hover: color.accent-hover,
      pressed: color.accent-pressed,
      rule: '화면·대화상자마다 하나',
    }
  tool-button:
    {
      bg: transparent,
      border: '1px transparent',
      size: size.tool-button,
      icon: size.icon,
      hover: 'bg color.canvas + border color.hover-edge',
      on: 'bg gradient.pressed + border color.chrome.toolbar-edge',
    }
  input:
    {
      bg: color.canvas,
      border: '1px color.border-strong',
      height: size.control.md,
      padding: '0 space.4',
      hover: 'border color.hover-edge',
      focus: 'border color.accent (링 없음)',
    }
  menubar: { height: size.menubar, bg: gradient.chrome, border-bottom: '1px color.chrome.frame', item-hover: 'bg color.canvas + border color.chrome.frame' }
  menu:
    {
      bg: color.canvas,
      border: '1px color.border-strong',
      shadow: shadow.raised,
      item-height: size.menu-item,
      item-hover: color.chrome.toolbar-face,
      min-width: size.menu-min-width,
    }
  toolbar: { height: size.toolbar, bg: gradient.toolbar, border-bottom: '1px color.chrome.toolbar-hairline', separator: '1px color.chrome.separator' }
  statusbar: { height: size.statusbar, bg: gradient.status, border-top: '1px color.chrome.status-top', pane: '오목 칸 size.status-pane, font.size.caption' }
  tab: { height: size.tab, active: 'color.canvas + 1px color.chrome.frame, 아래선 없음', inactive: gradient.status, rule: '선택해도 크기·굵기 불변' }
  table:
    {
      row: size.row,
      header: 'size.table-header, gradient.bevel, font.weight.regular',
      grid: '1px color.grid',
      hover: color.hover,
      selected: color.accent-subtle,
    }
  tree:
    {
      row: size.tree-row,
      indent: size.tree-indent,
      line: '1px dotted color.tree.line',
      box: 'size.tree-box, 1px color.tree.box',
      selected: '라벨만 color.accent-subtle + 1px color.hover-edge',
    }
  dialog:
    {
      bg: color.canvas,
      border: '1px color.chrome.frame',
      shadow: shadow.dialog,
      title: 'size.dialog-title, gradient.chrome, font.size.emphasis bold',
      buttons: 'gradient.status, 오른쪽 정렬, min size.dialog-button-min',
      scrim: color.scrim,
    }
  checkbox: { size: size.checkbox, bg: color.canvas, border: '1px color.border-strong', check: 'color.text ✓' }
  tooltip: { bg: color.warning-subtle, border: '1px color.border-strong', font: font.size.caption, shadow: shadow.raised, arrow: none }
tokens:
  source: tokens/base/*.json (sh-design-system SSOT) - npm run build 가 생성
  colors:
    accent: '#2f6fed'
    accent-hover: '#255fd1'
    accent-pressed: '#1f4fb0'
    accent-subtle: '#e9f0ff'
    accent-subtle-hover: '#dbe6fc'
    hover-edge: '#2a8dd4'
    canvas: '#ffffff'
    sunken: '#f5f6f8'
    hover: '#eef0f3'
    border: '#e3e5ea'
    border-strong: '#8a919e'
    grid: '#d4d4d4'
    text: '#1f2329'
    text-secondary: '#5c6370'
    text-muted: '#6e7683'
    text-disabled: '#a2a8b3'
    on-accent: '#ffffff'
    link: '#1d5fd6'
    danger: '#d42f37'
    danger-subtle: '#fef2f2'
    danger-border: '#f1a9ad'
    success: '#15803d'
    success-subtle: '#e7f5ec'
    warning: '#8a5a00'
    warning-subtle: '#fff4d6'
    scrim: '#00000026'
    control-top: '#ffffff'
    control-bottom: '#e6e6e6'
    control-pressed: '#d6d9df'
    control-border: '#b5b5b5'
    chrome-frame: '#b8babc'
    chrome-menubar-top: '#f4f4f4'
    chrome-menubar-bottom: '#dfdfdf'
    chrome-toolbar-light: '#fafbff'
    chrome-toolbar-face: '#eaeaea'
    chrome-toolbar-row2-bottom: '#eaeaea'
    chrome-toolbar-hairline: '#b8babc'
    chrome-toolbar-edge: '#b8babc'
    chrome-pressed: '#d5d5d5'
    chrome-pressed-light: '#f2f2f2'
    chrome-separator: '#c6c6c6'
    chrome-status-top: '#d4d4d4'
    chrome-status-light: '#f8f8f8'
    chrome-status-face: '#ececec'
    chrome-tab-active: '#e2e2e3'
    chrome-tab-divider: '#b8babc'
    stage-image: '#1e2025'
    stage-document: '#8a8f98'
    stage-viewer: '#5a5e66'
    stage-checker-a: '#3a3d45'
    stage-checker-b: '#2a2c32'
    tree-line: '#9aa0a8'
    tree-box: '#7b8490'
    icon-blue: '#2f7ed8'
    icon-blue-dark: '#1a5499'
    icon-blue-light: '#cfe3f9'
    icon-green: '#3aa14b'
    icon-green-dark: '#237a33'
    icon-green-light: '#d3eecf'
    icon-orange: '#f28c1e'
    icon-orange-dark: '#b0600d'
    icon-orange-light: '#fde3c3'
    icon-red: '#e0413a'
    icon-red-dark: '#a8261f'
    icon-red-light: '#fad5d2'
    icon-purple: '#8c58c7'
    icon-purple-dark: '#62389c'
    icon-purple-light: '#e8dcf7'
    icon-teal: '#16a2a0'
    icon-teal-dark: '#0d7473'
    icon-teal-light: '#caedec'
    icon-yellow: '#f7c531'
    icon-yellow-dark: '#a27904'
    icon-yellow-light: '#fff1c2'
    icon-line: '#56616f'
    icon-line-light: '#a7b0bc'
    icon-ink: '#2d3540'
    icon-paper: '#ffffff'
    icon-paper-shade: '#e2e7ee'
  gradients:
    chrome: 'linear-gradient(to bottom, #f4f4f4 0%, #dfdfdf 100%)'
    toolbar: 'linear-gradient(to bottom, #fafbff 0%, #eaeaea 100%)'
    toolbar2: 'linear-gradient(to bottom, #ffffff 0%, #eaeaea 100%)'
    status: 'linear-gradient(to bottom, #f8f8f8 0%, #ececec 100%)'
    pressed: 'linear-gradient(to bottom, #f2f2f2 0%, #d5d5d5 100%)'
    bevel: 'linear-gradient(to bottom, #ffffff 0%, #e6e6e6 100%)'
  typography:
    family-ui: "'Malgun Gothic', '맑은 고딕', 'Apple SD Gothic Neo', 'Noto Sans CJK KR', 'Noto Sans KR', sans-serif"
    family-ui-skia: "'Malgun Gothic', '맑은 고딕', 'Apple SD Gothic Neo', 'Noto Sans CJK KR', 'Noto Sans KR', sans-serif"
    family-content: 굴림, Gulim, 'Malgun Gothic', '맑은 고딕', 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif
    family-mono: "'Cascadia Mono', Consolas, D2Coding, ui-monospace, monospace"
    size-caption: 11px
    size-body: 12px
    size-emphasis: 13px
    size-title: 14px
    size-heading: 16px
    weight-regular: 400
    weight-semibold: 600
    weight-bold: 700
    line-height-tight: 1.2
    line-height-dense: 1.3
    line-height-normal: 1.45
  spacing:
    '0': 0px
    '2': 2px
    '4': 4px
    '6': 6px
    '8': 8px
    '12': 12px
    '16': 16px
    '20': 20px
    '24': 24px
    '32': 32px
    '48': 48px
  sizes:
    control-sm: 22px
    control-md: 24px
    control-lg: 28px
    tool-button: 24px
    icon: 16px
    icon-large: 32px
    titlebar: 28px
    menubar: 22px
    toolbar: 30px
    statusbar: 22px
    status-pane: 16px
    panel-title: 22px
    dialog-title: 28px
    dialog-button-min: 72px
    row: 22px
    table-header: 24px
    menu-item: 22px
    menu-min-width: 180px
    tab: 24px
    tree-row: 19px
    tree-indent: 16px
    tree-box: 9px
    checkbox: 13px
    scrollbar: 12px
    splitter: 5px
    window-button: 40px
  rounded:
    none: 0px
    round: 9999px
  borders:
    width: 1px
    focus-offset: -3px
  shadows:
    raised: '2px 2px 4px 0px #0000002e'
    dialog: '3px 3px 6px 0px #00000038'
    page: '2px 2px 0px 0px #00000059'
  motion:
    duration-none: 0ms
    duration-fast: 100ms
themes:
  brand-compositor:
    description: '앱 브랜드 파랑 #3b74f2 - sh-compositor·file-converter·pdf-editor 의 accent'
    tokens:
      color-accent: '#336ef1'
      color-accent-hover: '#2c5cd9'
      color-accent-pressed: '#2149b3'
      color-accent-subtle: '#eef3fe'
  dark:
    description: 다크 - sh-messenger 다크 팔레트. 클래식 기본은 라이트, 어두운 작업실·야간용
    tokens:
      color-accent: '#3c71df'
      color-accent-hover: '#4f80e8'
      color-accent-pressed: '#2f5fc4'
      color-accent-subtle: '#263651'
      color-accent-subtle-hover: '#2d4063'
      color-hover-edge: '#6fa3ff'
      color-canvas: '#2a2c32'
      color-sunken: '#212328'
      color-hover: '#33353c'
      color-border: '#3a3d45'
      color-border-strong: '#7a808b'
      color-grid: '#3a3d45'
      color-text: '#dde0e5'
      color-text-secondary: '#a0a6b1'
      color-text-muted: '#9098a5'
      color-text-disabled: '#6b717c'
      color-link: '#6fa3ff'
      color-danger: '#f5686c'
      color-danger-subtle: '#3d2326'
      color-danger-border: '#7a3236'
      color-success: '#4cc47a'
      color-success-subtle: '#1f3327'
      color-warning: '#e3b341'
      color-warning-subtle: '#3a3120'
      color-scrim: '#000000a6'
      color-control-top: '#3a3d45'
      color-control-bottom: '#2a2c32'
      color-control-pressed: '#212328'
      color-control-border: '#7a808b'
      color-chrome-frame: '#17181c'
      color-chrome-menubar-top: '#33353c'
      color-chrome-menubar-bottom: '#2a2c32'
      color-chrome-toolbar-light: '#33353c'
      color-chrome-toolbar-face: '#2a2c32'
      color-chrome-toolbar-row2-bottom: '#26282d'
      color-chrome-toolbar-hairline: '#3a3d45'
      color-chrome-toolbar-edge: '#5e636d'
      color-chrome-pressed: '#1c1d21'
      color-chrome-pressed-light: '#26282d'
      color-chrome-separator: '#3a3d45'
      color-chrome-status-top: '#3a3d45'
      color-chrome-status-light: '#2a2c32'
      color-chrome-status-face: '#212328'
      color-chrome-tab-active: '#33353c'
      color-chrome-tab-divider: '#3a3d45'
      color-tree-line: '#5e636d'
      shadow-raised: '2px 2px 4px 0px #00000080'
      shadow-dialog: '3px 3px 6px 0px #00000099'
      gradient-chrome: 'linear-gradient(to bottom, #33353c 0%, #2a2c32 100%)'
      gradient-toolbar: 'linear-gradient(to bottom, #33353c 0%, #2a2c32 100%)'
      gradient-toolbar2: 'linear-gradient(to bottom, #2a2c32 0%, #26282d 100%)'
      gradient-status: 'linear-gradient(to bottom, #2a2c32 0%, #212328 100%)'
      gradient-pressed: 'linear-gradient(to bottom, #26282d 0%, #1c1d21 100%)'
      gradient-bevel: 'linear-gradient(to bottom, #3a3d45 0%, #2a2c32 100%)'
  pacsplus:
    description: PACSPLUS Viewer 하늘색 - 의료 영상 뷰어 계열 (remote-assist 실측)
    tokens:
      color-accent: '#0062df'
      color-accent-hover: '#1375ec'
      color-accent-pressed: '#003597'
      color-border-strong: '#707070'
      color-text: '#000000'
      color-text-secondary: '#565d6a'
      color-text-disabled: '#8e929b'
      color-control-bottom: '#dddddd'
      color-control-border: '#707070'
      color-chrome-frame: '#a0a0a0'
      color-chrome-menubar-top: '#bee1ff'
      color-chrome-menubar-bottom: '#bee1ff'
      color-chrome-toolbar-light: '#bee1ff'
      color-chrome-toolbar-face: '#bee1ff'
      color-chrome-toolbar-row2-bottom: '#bee1ff'
      color-chrome-toolbar-hairline: '#a0a0a0'
      color-chrome-toolbar-edge: '#707070'
      color-chrome-pressed: '#dddddd'
      color-chrome-pressed-light: '#f0f0f0'
      color-chrome-separator: '#a0a0a0'
      color-chrome-status-top: '#a0a0a0'
      color-chrome-status-light: '#bee1ff'
      color-chrome-status-face: '#bee1ff'
      color-chrome-tab-active: '#31adff'
      color-chrome-tab-divider: '#a0a0a0'
      color-stage-image: '#000000'
      gradient-chrome: 'linear-gradient(to bottom, #bee1ff 0%, #bee1ff 100%)'
      gradient-toolbar: 'linear-gradient(to bottom, #bee1ff 0%, #bee1ff 100%)'
      gradient-toolbar2: 'linear-gradient(to bottom, #ffffff 0%, #bee1ff 100%)'
      gradient-status: 'linear-gradient(to bottom, #bee1ff 0%, #bee1ff 100%)'
      gradient-pressed: 'linear-gradient(to bottom, #f0f0f0 0%, #dddddd 100%)'
      gradient-bevel: 'linear-gradient(to bottom, #ffffff 0%, #dddddd 100%)'
      font-family-ui: 굴림, Gulim, 'Malgun Gothic', 'Apple SD Gothic Neo', sans-serif, 'Noto Sans CJK KR', 'Noto Sans KR', sans-serif
  skin-blue:
    description: DEXT5 파랑 스킨 - sh-web-editor·sh-compositor 기본이던 크롬 색 (DEXT5 3.5 blue 실측)
    tokens:
      color-chrome-frame: '#a1abb9'
      color-chrome-menubar-top: '#edf2f6'
      color-chrome-menubar-bottom: '#d9e1ec'
      color-chrome-toolbar-face: '#e6edf6'
      color-chrome-toolbar-row2-bottom: '#ecf1f7'
      color-chrome-toolbar-hairline: '#bbc5d4'
      color-chrome-toolbar-edge: '#afb6c6'
      color-chrome-pressed: '#d3dbe7'
      color-chrome-pressed-light: '#eff1f5'
      color-chrome-separator: '#c5ccd9'
      color-chrome-tab-active: '#d7dde9'
      color-chrome-tab-divider: '#dbdbdb'
      gradient-chrome: 'linear-gradient(to bottom, #edf2f6 0%, #d9e1ec 100%)'
      gradient-toolbar: 'linear-gradient(to bottom, #fafbff 0%, #e6edf6 100%)'
      gradient-toolbar2: 'linear-gradient(to bottom, #ffffff 0%, #ecf1f7 100%)'
      gradient-pressed: 'linear-gradient(to bottom, #eff1f5 0%, #d3dbe7 100%)'
  skin-brown:
    description: DEXT5 갈색 스킨 - 크롬 색만 교체 (sh-web-editor skins.css 실측)
    tokens:
      color-chrome-frame: '#cb9958'
      color-chrome-menubar-top: '#f7e2c1'
      color-chrome-menubar-bottom: '#e9bf7f'
      color-chrome-toolbar-light: '#fef8ea'
      color-chrome-toolbar-face: '#e2cba3'
      color-chrome-toolbar-row2-bottom: '#e4cea8'
      color-chrome-toolbar-hairline: '#ddae70'
      color-chrome-toolbar-edge: '#cb9958'
      color-chrome-pressed: '#d6b884'
      color-chrome-pressed-light: '#f8f4eb'
      color-chrome-separator: '#dcad70'
      color-chrome-status-top: '#e1cc99'
      color-chrome-status-light: '#fff8ec'
      color-chrome-status-face: '#fff6e7'
      color-chrome-tab-active: '#e8d5b0'
      color-chrome-tab-divider: '#cb9958'
      gradient-chrome: 'linear-gradient(to bottom, #f7e2c1 0%, #e9bf7f 100%)'
      gradient-toolbar: 'linear-gradient(to bottom, #fef8ea 0%, #e2cba3 100%)'
      gradient-toolbar2: 'linear-gradient(to bottom, #ffffff 0%, #e4cea8 100%)'
      gradient-status: 'linear-gradient(to bottom, #fff8ec 0%, #fff6e7 100%)'
      gradient-pressed: 'linear-gradient(to bottom, #f8f4eb 0%, #d6b884 100%)'
  skin-darkgray:
    description: DEXT5 진회색 스킨 - 크롬 색만 교체 (sh-web-editor skins.css 실측)
    tokens:
      color-chrome-frame: '#7d7d7d'
      color-chrome-menubar-top: '#bbbbbb'
      color-chrome-menubar-bottom: '#969696'
      color-chrome-toolbar-light: '#e8e8e8'
      color-chrome-toolbar-face: '#bababa'
      color-chrome-toolbar-row2-bottom: '#b0aeae'
      color-chrome-toolbar-hairline: '#929292'
      color-chrome-toolbar-edge: '#7d7d7d'
      color-chrome-pressed: '#b8b8b8'
      color-chrome-pressed-light: '#f4f4f4'
      color-chrome-separator: '#969390'
      color-chrome-status-top: '#c8c8c8'
      color-chrome-status-light: '#f5f5f5'
      color-chrome-status-face: '#ebebeb'
      color-chrome-tab-active: '#c1c1c1'
      color-chrome-tab-divider: '#7d7d7d'
      gradient-chrome: 'linear-gradient(to bottom, #bbbbbb 0%, #969696 100%)'
      gradient-toolbar: 'linear-gradient(to bottom, #e8e8e8 0%, #bababa 100%)'
      gradient-toolbar2: 'linear-gradient(to bottom, #ffffff 0%, #b0aeae 100%)'
      gradient-status: 'linear-gradient(to bottom, #f5f5f5 0%, #ebebeb 100%)'
      gradient-pressed: 'linear-gradient(to bottom, #f4f4f4 0%, #b8b8b8 100%)'
  skin-gold:
    description: DEXT5 금색 스킨 - 크롬 색만 교체 (sh-web-editor skins.css 실측)
    tokens:
      color-chrome-frame: '#c9be7d'
      color-chrome-menubar-top: '#f3eed1'
      color-chrome-menubar-bottom: '#dad2a1'
      color-chrome-toolbar-light: '#fefce9'
      color-chrome-toolbar-face: '#e8e1b4'
      color-chrome-toolbar-row2-bottom: '#e8e1b4'
      color-chrome-toolbar-hairline: '#cfc527'
      color-chrome-toolbar-edge: '#c9be7d'
      color-chrome-pressed: '#d8cd8a'
      color-chrome-pressed-light: '#f9f7e0'
      color-chrome-separator: '#cfc58b'
      color-chrome-status-top: '#ded395'
      color-chrome-status-light: '#f3efd1'
      color-chrome-status-face: '#f6f2da'
      color-chrome-tab-active: '#f6edba'
      color-chrome-tab-divider: '#c9be7d'
      gradient-chrome: 'linear-gradient(to bottom, #f3eed1 0%, #dad2a1 100%)'
      gradient-toolbar: 'linear-gradient(to bottom, #fefce9 0%, #e8e1b4 100%)'
      gradient-toolbar2: 'linear-gradient(to bottom, #ffffff 0%, #e8e1b4 100%)'
      gradient-status: 'linear-gradient(to bottom, #f3efd1 0%, #f6f2da 100%)'
      gradient-pressed: 'linear-gradient(to bottom, #f9f7e0 0%, #d8cd8a 100%)'
  skin-green:
    description: DEXT5 초록 스킨 - 크롬 색만 교체 (sh-web-editor skins.css 실측)
    tokens:
      color-chrome-frame: '#98c331'
      color-chrome-menubar-top: '#eafbc5'
      color-chrome-menubar-bottom: '#c5e282'
      color-chrome-toolbar-light: '#f7fee4'
      color-chrome-toolbar-face: '#d1ed8f'
      color-chrome-toolbar-row2-bottom: '#d1ed8f'
      color-chrome-toolbar-hairline: '#b0db49'
      color-chrome-toolbar-edge: '#98c331'
      color-chrome-pressed: '#c1e272'
      color-chrome-pressed-light: '#f4fae8'
      color-chrome-separator: '#b0db4a'
      color-chrome-status-top: '#b5e249'
      color-chrome-status-light: '#f2fade'
      color-chrome-status-face: '#e8f6c6'
      color-chrome-tab-active: '#e1f3b5'
      color-chrome-tab-divider: '#98c331'
      gradient-chrome: 'linear-gradient(to bottom, #eafbc5 0%, #c5e282 100%)'
      gradient-toolbar: 'linear-gradient(to bottom, #f7fee4 0%, #d1ed8f 100%)'
      gradient-toolbar2: 'linear-gradient(to bottom, #ffffff 0%, #d1ed8f 100%)'
      gradient-status: 'linear-gradient(to bottom, #f2fade 0%, #e8f6c6 100%)'
      gradient-pressed: 'linear-gradient(to bottom, #f4fae8 0%, #c1e272 100%)'
  skin-orange:
    description: DEXT5 주황 스킨 - 크롬 색만 교체 (sh-web-editor skins.css 실측)
    tokens:
      color-chrome-frame: '#ffa52f'
      color-chrome-menubar-top: '#ffe8bd'
      color-chrome-menubar-bottom: '#ffbb50'
      color-chrome-toolbar-light: '#fff7e9'
      color-chrome-toolbar-face: '#ffce89'
      color-chrome-toolbar-row2-bottom: '#ffcc85'
      color-chrome-toolbar-hairline: '#ffb452'
      color-chrome-toolbar-edge: '#ffa52f'
      color-chrome-pressed: '#ffc679'
      color-chrome-pressed-light: '#fff6ea'
      color-chrome-separator: '#ffb34f'
      color-chrome-status-top: '#ffbf6b'
      color-chrome-status-light: '#fdf5e7'
      color-chrome-status-face: '#fbe9cc'
      color-chrome-tab-active: '#ffd49d'
      color-chrome-tab-divider: '#ffa52f'
      gradient-chrome: 'linear-gradient(to bottom, #ffe8bd 0%, #ffbb50 100%)'
      gradient-toolbar: 'linear-gradient(to bottom, #fff7e9 0%, #ffce89 100%)'
      gradient-toolbar2: 'linear-gradient(to bottom, #ffffff 0%, #ffcc85 100%)'
      gradient-status: 'linear-gradient(to bottom, #fdf5e7 0%, #fbe9cc 100%)'
      gradient-pressed: 'linear-gradient(to bottom, #fff6ea 0%, #ffc679 100%)'
  skin-pink:
    description: DEXT5 분홍 스킨 - 크롬 색만 교체 (sh-web-editor skins.css 실측)
    tokens:
      color-chrome-frame: '#d5a8d5'
      color-chrome-menubar-top: '#fcecfb'
      color-chrome-menubar-bottom: '#f0c6f0'
      color-chrome-toolbar-light: '#fef8fe'
      color-chrome-toolbar-face: '#f8def8'
      color-chrome-toolbar-row2-bottom: '#f8def8'
      color-chrome-toolbar-hairline: '#dfbcdf'
      color-chrome-toolbar-edge: '#d5a8d5'
      color-chrome-pressed: '#e6bbe6'
      color-chrome-pressed-light: '#f4e4f3'
      color-chrome-separator: '#dfbcdf'
      color-chrome-status-top: '#e7c4e7'
      color-chrome-status-light: '#f9f1f8'
      color-chrome-status-face: '#fcf6fa'
      color-chrome-tab-active: '#f2deee'
      color-chrome-tab-divider: '#d5a8d5'
      gradient-chrome: 'linear-gradient(to bottom, #fcecfb 0%, #f0c6f0 100%)'
      gradient-toolbar: 'linear-gradient(to bottom, #fef8fe 0%, #f8def8 100%)'
      gradient-toolbar2: 'linear-gradient(to bottom, #ffffff 0%, #f8def8 100%)'
      gradient-status: 'linear-gradient(to bottom, #f9f1f8 0%, #fcf6fa 100%)'
      gradient-pressed: 'linear-gradient(to bottom, #f4e4f3 0%, #e6bbe6 100%)'
  skin-purple:
    description: DEXT5 보라 스킨 - 크롬 색만 교체 (sh-web-editor skins.css 실측)
    tokens:
      color-chrome-frame: '#ae9bd5'
      color-chrome-menubar-top: '#f3ecff'
      color-chrome-menubar-bottom: '#d8c9f2'
      color-chrome-toolbar-light: '#fbfaff'
      color-chrome-toolbar-face: '#e4daf7'
      color-chrome-toolbar-row2-bottom: '#ddd0f1'
      color-chrome-toolbar-hairline: '#c5b3e7'
      color-chrome-toolbar-edge: '#b5a2da'
      color-chrome-pressed: '#ded3f1'
      color-chrome-pressed-light: '#faf8fd'
      color-chrome-separator: '#b5a3d9'
      color-chrome-status-top: '#ccb8ec'
      color-chrome-status-light: '#f2eef6'
      color-chrome-status-face: '#f1e8f6'
      color-chrome-tab-active: '#e1d6f3'
      color-chrome-tab-divider: '#ae9bd5'
      gradient-chrome: 'linear-gradient(to bottom, #f3ecff 0%, #d8c9f2 100%)'
      gradient-toolbar: 'linear-gradient(to bottom, #fbfaff 0%, #e4daf7 100%)'
      gradient-toolbar2: 'linear-gradient(to bottom, #ffffff 0%, #ddd0f1 100%)'
      gradient-status: 'linear-gradient(to bottom, #f2eef6 0%, #f1e8f6 100%)'
      gradient-pressed: 'linear-gradient(to bottom, #faf8fd 0%, #ded3f1 100%)'
  skin-red:
    description: DEXT5 빨강 스킨 - 크롬 색만 교체 (sh-web-editor skins.css 실측)
    tokens:
      color-chrome-frame: '#eb644e'
      color-chrome-menubar-top: '#ffd6d3'
      color-chrome-menubar-bottom: '#ff968c'
      color-chrome-toolbar-light: '#ffeaea'
      color-chrome-toolbar-face: '#ffc0b9'
      color-chrome-toolbar-row2-bottom: '#febbb4'
      color-chrome-toolbar-hairline: '#ff8f87'
      color-chrome-toolbar-edge: '#f96c55'
      color-chrome-pressed: '#ffaea6'
      color-chrome-pressed-light: '#fff2f1'
      color-chrome-separator: '#ff8f87'
      color-chrome-status-top: '#ffbab5'
      color-chrome-status-light: '#fff2ec'
      color-chrome-status-face: '#ffefe7'
      color-chrome-tab-active: '#ffd2cc'
      color-chrome-tab-divider: '#eb644e'
      gradient-chrome: 'linear-gradient(to bottom, #ffd6d3 0%, #ff968c 100%)'
      gradient-toolbar: 'linear-gradient(to bottom, #ffeaea 0%, #ffc0b9 100%)'
      gradient-toolbar2: 'linear-gradient(to bottom, #ffffff 0%, #febbb4 100%)'
      gradient-status: 'linear-gradient(to bottom, #fff2ec 0%, #ffefe7 100%)'
      gradient-pressed: 'linear-gradient(to bottom, #fff2f1 0%, #ffaea6 100%)'
  skin-silver:
    description: DEXT5 은색 스킨 - 크롬 색만 교체 (sh-web-editor skins.css 실측)
    tokens:
      color-chrome-frame: '#acaba7'
      color-chrome-menubar-top: '#ebebe8'
      color-chrome-menubar-bottom: '#c8c7c1'
      color-chrome-toolbar-light: '#f5f5f5'
      color-chrome-toolbar-face: '#d6d5cf'
      color-chrome-toolbar-row2-bottom: '#d6d5cf'
      color-chrome-toolbar-hairline: '#b7b6b1'
      color-chrome-toolbar-edge: '#acaba7'
      color-chrome-pressed: '#bab8ad'
      color-chrome-pressed-light: '#ebeae6'
      color-chrome-separator: '#b7b6b1'
      color-chrome-tab-active: '#dbdad4'
      color-chrome-tab-divider: '#acaba7'
      gradient-chrome: 'linear-gradient(to bottom, #ebebe8 0%, #c8c7c1 100%)'
      gradient-toolbar: 'linear-gradient(to bottom, #f5f5f5 0%, #d6d5cf 100%)'
      gradient-toolbar2: 'linear-gradient(to bottom, #ffffff 0%, #d6d5cf 100%)'
      gradient-pressed: 'linear-gradient(to bottom, #ebeae6 0%, #bab8ad 100%)'
  skin-white:
    description: DEXT5 흰색 스킨 - 크롬 색만 교체 (sh-web-editor skins.css 실측)
    tokens:
      color-chrome-frame: '#b1b2b4'
      color-chrome-menubar-top: '#ffffff'
      color-chrome-menubar-bottom: '#f3f3f3'
      color-chrome-toolbar-light: '#ffffff'
      color-chrome-toolbar-face: '#ffffff'
      color-chrome-toolbar-row2-bottom: '#ffffff'
      color-chrome-toolbar-hairline: '#b1b2b4'
      color-chrome-toolbar-edge: '#b1b2b4'
      color-chrome-pressed: '#f6f6f6'
      color-chrome-pressed-light: '#fefefe'
      color-chrome-separator: '#b7b8ba'
      color-chrome-status-light: '#f3f3f3'
      color-chrome-status-face: '#f3f3f3'
      color-chrome-tab-active: '#ffffff'
      color-chrome-tab-divider: '#b1b2b4'
      gradient-chrome: 'linear-gradient(to bottom, #ffffff 0%, #f3f3f3 100%)'
      gradient-toolbar: 'linear-gradient(to bottom, #ffffff 0%, #ffffff 100%)'
      gradient-toolbar2: 'linear-gradient(to bottom, #ffffff 0%, #ffffff 100%)'
      gradient-status: 'linear-gradient(to bottom, #f3f3f3 0%, #f3f3f3 100%)'
      gradient-pressed: 'linear-gradient(to bottom, #fefefe 0%, #f6f6f6 100%)'
  skin-yellow:
    description: DEXT5 노랑 스킨 - 크롬 색만 교체 (sh-web-editor skins.css 실측)
    tokens:
      color-chrome-frame: '#cfc700'
      color-chrome-menubar-top: '#fdfed8'
      color-chrome-menubar-bottom: '#e6de6e'
      color-chrome-toolbar-light: '#fefee9'
      color-chrome-toolbar-face: '#f3ee96'
      color-chrome-toolbar-row2-bottom: '#f7f07b'
      color-chrome-toolbar-hairline: '#dcd400'
      color-chrome-toolbar-edge: '#cfc700'
      color-chrome-pressed: '#f1ea8d'
      color-chrome-pressed-light: '#fdfced'
      color-chrome-separator: '#dad20b'
      color-chrome-status-top: '#e6de1b'
      color-chrome-status-light: '#fdfde7'
      color-chrome-status-face: '#fbfbcc'
      color-chrome-tab-active: '#ebe486'
      color-chrome-tab-divider: '#d8d003'
      gradient-chrome: 'linear-gradient(to bottom, #fdfed8 0%, #e6de6e 100%)'
      gradient-toolbar: 'linear-gradient(to bottom, #fefee9 0%, #f3ee96 100%)'
      gradient-toolbar2: 'linear-gradient(to bottom, #ffffff 0%, #f7f07b 100%)'
      gradient-status: 'linear-gradient(to bottom, #fdfde7 0%, #fbfbcc 100%)'
      gradient-pressed: 'linear-gradient(to bottom, #fdfced 0%, #f1ea8d 100%)'
  touch:
    description: 터치 밀도 - 환자용 화면·coarse 포인터. 색은 그대로, 크기만 키운다 (sh-econsent .touch, pdf-editor coarse)
    tokens:
      size-control-sm: 40px
      size-control-md: 48px
      size-control-lg: 52px
      size-tool-button: 48px
      size-icon: 24px
      size-toolbar: 56px
      size-statusbar: 28px
      size-row: 45px
      size-menu-item: 40px
      size-tab: 40px
      size-tree-row: 32px
      size-checkbox: 24px
      size-scrollbar: 16px
      size-splitter: 12px
      font-size-caption: 13px
      font-size-body: 16px
      font-size-emphasis: 17px
      font-size-title: 18px
---

# SH Classic - 디자인 계약

> 이 문서는 **AI 에이전트와 사람이 함께 따르는 UI 계약**이다. 값은 위 머리말의 `tokens:` 와 `design-tokens/`
> 생성 파일에서만 가져온다. 화면 코드에 hex·px 리터럴을 새로 쓰지 않는다.
> 머리말의 `tokens:`·`themes:` 는 sh-design-system 빌드가 생성한다. 손으로 고치지 않는다.

## 1. Visual Theme & Atmosphere

옛 Windows 업무 프로그램처럼 **사각사각하고 촘촘한** 화면이다. 2000년대 국산 업무용 소프트웨어(DEXT5 에디터,
PACS 뷰어, 메신저 PC 판)의 문법을 지금 기술로 다시 만든다.

- 반경 0, 모든 선 1px, 맑은 고딕 12px, 컨트롤 높이 24px.
- 크롬(메뉴바·툴바·상태 줄)은 얕은 세로 그라데이션 띠. 버튼은 흰색에서 회색으로 내려가는 베벨.
- 색은 아낀다. 크롬은 회색·옅은 파랑, 채도 있는 색은 주 동작·선택·포커스와 hover 테두리에만.
- 기능은 메뉴에서 찾는다. 툴바·버튼은 메뉴의 지름길이다.
- 웹처럼 넉넉한 여백, 둥근 카드, 큰 그림자, 히어로 영역은 이 시스템에 없다.

사용자 정의 (2026-09-05): "옛스러우면서 사각사각하고 컴팩트한 UI". (2026-09-28): "밝은 카드형 대시보드나 큰
둥근 버튼으로 재해석하지 않는다. 상단 메뉴·탭·베벨 버튼·조밀한 표·셀렉트박스/드롭다운."

## 2. Color & surface roles

| 역할         | 토큰                                                                                                                                  | 쓰는 곳                                                                       |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| 흰 면        | `--sh-color-canvas`                                                                                                                   | 입력·표·목록·대화상자 본문·활성 탭·메뉴 판                                    |
| 앱 바탕      | `--sh-color-sunken`                                                                                                                   | 창 바탕, 사이드바, 비활성 입력 면                                             |
| hover 면     | `--sh-color-hover`                                                                                                                    | 목록·표 행, 트리 라벨                                                         |
| 선택 면      | `--sh-color-accent-subtle`                                                                                                            | 선택 행, 선택 라벨, 켜진 세그먼트. 글자는 진한 색 그대로                      |
| 강조         | `--sh-color-accent`                                                                                                                   | 주 버튼 채움, 입력 포커스 테두리, 진행 막대. **배지·성공 표시에 재사용 금지** |
| hover 테두리 | `--sh-color-hover-edge`                                                                                                               | 베벨·도구 버튼·입력·탭의 hover 1px 테두리. 크롬에서 유일한 채도               |
| 글자         | `--sh-color-text` · `--sh-color-text-secondary` · `--sh-color-text-muted` · `--sh-color-text-disabled`                                | 본문 / 보조 라벨 / 단축키·설명 / 비활성                                       |
| 선           | `--sh-color-border` · `--sh-color-border-strong` · `--sh-color-grid` · `--sh-color-chrome-frame`                                      | 안쪽 헤어라인 / 입력·메뉴 판 / 표 격자 / 패널·창 테두리                       |
| 베벨         | `--sh-color-control-top` 에서 `--sh-color-control-bottom` 으로, 테두리 `--sh-color-control-border`, 눌림 `--sh-color-control-pressed` | 버튼·표 머리글·패널 제목 띠                                                   |
| 크롬         | `--sh-color-chrome-*` (16개)                                                                                                          | 메뉴바·툴바·상태 줄·탭. **스킨 테마가 이 그룹만 바꾼다**                      |
| 의미         | danger · success · warning (+ `-subtle`)                                                                                              | 삭제·오류 / 완료 / 주의. 툴팁 면은 `--sh-color-warning-subtle`                |
| 스테이지     | `--sh-color-stage-image` · `--sh-color-stage-document` · `--sh-color-stage-viewer`                                                    | 이미지 보기 / 종이 편집 / 작성 뷰어의 바탕                                    |

- 라이트 테마에서 본문에 순검정(#000)을 쓰지 않는다. `--sh-color-text` 를 쓴다.
- 대비 기준은 `tokens/contrast.json` 이 모든 테마에서 강제한다. 본문 글자 4.5:1, 비텍스트 표시 3:1.

## 3. Typography & font evidence

| 역할          | 토큰                       | 값                                                                                                             |
| ------------- | -------------------------- | -------------------------------------------------------------------------------------------------------------- |
| UI 글꼴       | `--sh-font-family-ui`      | 맑은 고딕, Apple SD Gothic Neo, Noto Sans CJK KR, Noto Sans KR 순 (sh-design-system 0.1.2 부터, 상류 ADR-0004) |
| Avalonia/Skia | `--sh-font-family-ui-skia` | UI 글꼴과 같은 값. 0.1.1 까지 쓰던 이름을 호환용으로 남긴다                                                    |
| 편집 콘텐츠   | `--sh-font-family-content` | 굴림 (문서·에디터 본문)                                                                                        |
| 고정폭        | `--sh-font-family-mono`    | Cascadia Mono, Consolas, D2Coding 순                                                                           |

크기는 다섯 단계만 쓴다: caption 11 · **body 12 (기본)** · emphasis 13 · title 14 · heading 16.
굵기는 400 · 600(버튼) · 700(제목·legend, 상한). 줄 높이는 1.2 / 1.3 / 1.45.

- 크롬 글자는 14px 를 넘지 않는다. 16px 는 문서·안내 페이지 제목에만.
- 글자 크기는 정수 px 만. 11.5px 같은 값은 힌팅이 흐트러져 글자가 흐려진다.
- 눈금자 숫자·배지 같은 작은 표시 글자도 **10px 미만으로 쓰지 않고**, 돋움으로 그리지 않는다(작은 크기에서 비트맵 글리프라 깨진다,
  sh-design-system 0.1.3). 편집기의 가장 작은 글자는 caption 11 이다(타임라인 눈금 숫자·배지·상태 칸 포함, SVG `<text>` 도 토큰 크기).
- 크롬 글자의 굵게는 실제 굵은 글꼴(맑은 고딕 Bold)로만 그린다. 굵은 글꼴이 없는 돋움·굴림을 UI 글꼴로 쓰지 않는다(흉내 낸 굵게는
  12px 에서 획이 번진다, 2026-10-15 사용자 피드백). 편집기는 크롬 뿌리(`.ve-root`, `shell/layout.css`)에만 `font-synthesis: none` 을
  둔다. 편집기에는 굴림 콘텐츠 영역이 없다(자막·텍스트 클립은 엔진이 그린다). 상류는 굴림 본문의 사용자 굵게 때문에 전역으로 끄지 않는다.
- 화면에 보이는 일시는 `yyyy-mm-dd hh:mm:ss` 하나(`packages/editor/src/datetime.ts`). 괄호 일시 `(yyyy-mm-dd hh:mm:ss)` 는 줄바꿈으로
  가르지 않는다(`shell/StampText.tsx`, `.ve-nowrap`): 모자라면 덩어리째 다음 줄로.
- `letter-spacing`·대문자 변환을 쓰지 않는다. 글꼴 스무딩(`-webkit-font-smoothing`)을 건드리지 않는다.
- 숫자 열(크기·시간·좌표)은 `font-variant-numeric: tabular-nums`.
- 한국어 본문은 `word-break: keep-all`. 크롬 라벨은 줄바꿈하지 않는다(`nowrap` + 말줄임).

## 4. Components

모든 부품은 **반경 0, 1px 선, 12px 글자**다. 상태 다섯 가지(기본·hover·눌림·포커스·비활성)와 해당하면 선택/켜짐을
모두 그린다. 쇼케이스 `showcase/index.html` 이 각 상태의 기준 화면이다.

### 4.1 버튼

| 종류         | 기본                                                                   | hover                                                     | 눌림                                    | 비활성                                                                              |
| ------------ | ---------------------------------------------------------------------- | --------------------------------------------------------- | --------------------------------------- | ----------------------------------------------------------------------------------- |
| 기본(베벨)   | `--sh-gradient-bevel` 면, 1px `--sh-color-control-border`, 글자 600    | 흰 면 + 1px `--sh-color-hover-edge`                       | `--sh-color-control-pressed` 단색(오목) | 면 `--sh-color-sunken`, 테두리 `--sh-color-border`, 글자 `--sh-color-text-disabled` |
| 주(primary)  | `--sh-color-accent` 채움, 1px `--sh-color-accent-pressed`, 흰 글자     | `--sh-color-accent-hover`                                 | `--sh-color-accent-pressed`             | 면 `--sh-color-control-bottom`, 글자 비활성                                         |
| 위험(외곽선) | 베벨 면 + 글자 `--sh-color-danger` + 테두리 `--sh-color-danger-border` | 면 `--sh-color-danger-subtle`, 테두리 `--sh-color-danger` | 눌림 면                                 | 기본과 같음                                                                         |
| 위험(채움)   | `--sh-color-danger` 채움 + 흰 글자                                     | 조금 어둡게                                               | -                                       | -                                                                                   |

- 높이 24 (`--sh-size-control-md`), 좌우 패딩 12, 작은 버튼 22. 대화상자 버튼 최소 폭 72.
- **주 버튼은 한 화면·한 대화상자에 하나.** 버튼 순서는 보조 다음에 주. 위험 동작이 주이면 맨 오른쪽.
- 삭제류 버튼은 빨강 외곽선. 되돌릴 수 없는 확인 대화상자의 주 버튼만 빨강 채움.
- 로딩 중에는 폭을 유지하고 라벨 자리에 12px 스피너.

### 4.2 도구 버튼·툴바

- 툴바 높이 30, 면 `--sh-gradient-toolbar`, 아래 1px `--sh-color-chrome-toolbar-hairline`. 두 번째 줄(옵션 바)은 `--sh-gradient-toolbar2`.
- 도구 버튼 24×24, 아이콘 16. 평소 투명 면·투명 테두리. hover = 흰 면 + 1px hover-edge.
  눌림·켜짐 = `--sh-gradient-pressed` 면 + 1px `--sh-color-chrome-toolbar-edge`. 비활성 = 아이콘 불투명도 0.35.
- 라벨이 있는 도구 버튼은 아이콘 16 + 12px 라벨을 가로로. 데스크톱 툴바에서 라벨 없는 아이콘 버튼은 툴팁 필수.
- 구분선은 1px `--sh-color-chrome-separator` 단선, 높이 18, 좌우 여백 4. 흰 하이라이트를 붙이지 않는다 (2026-09-08 실측).
- 툴바 안의 글자·입력·콤보·버튼은 **모두 세로 가운데, 높이 24 한 줄**로 맞춘다 (2026-10-01).
- 넘치면 오른쪽 `»` 버튼이 남은 항목을 펼친다.

### 4.3 메뉴바·드롭다운·컨텍스트 메뉴

- 메뉴바 높이 22, 면 `--sh-gradient-chrome`, 아래 1px frame. 제목 12px, 좌우 패딩 8.
  제목 hover·열림 = 흰 면 + 1px frame 테두리. 열린 상태에서 옆 제목에 올리면 그 메뉴로 바뀐다. Alt 로 첫 메뉴.
- 메뉴 판: 흰 면, 1px `--sh-color-border-strong`, `--sh-shadow-raised`, 위아래 패딩 2, 최소 폭 180.
- 항목 높이 22, 왼쪽 16px 체크·아이콘 열, 오른쪽에 단축키(11px muted), 하위 메뉴는 ▸.
  hover = `--sh-color-chrome-toolbar-face` 면. 비활성 = 글자 `--sh-color-text-disabled`. 구분선 1px `--sh-color-border`.
- 컨텍스트(우클릭) 메뉴도 같은 부품이다. 호버로만 드러나는 보조 아이콘 대신 우클릭 메뉴에 넣는다.
- 화면 밖으로 나가면 안쪽·위로 연다. Esc·바깥 클릭·창 크기 변경에 닫는다. ↑↓ Home End Enter.
- **모든 기능은 메뉴에도 있다.** 툴바·패널 버튼에만 있는 기능을 만들지 않는다. 단축키는 메뉴 오른쪽에 적는다.

### 4.4 탭

- 높이 24 고정. 활성 = 흰 면 + 1px frame 테두리(아래선 없음, 본문과 이어짐), 글자 `--sh-color-text`.
  비활성 = `--sh-gradient-status` 면, 글자 `--sh-color-text-secondary`. hover 테두리 hover-edge.
- **선택해도 크기·굵기가 변하지 않는다. 면과 글자 색만 바뀐다** (2026-10-01 "커지는 탭이 어색하다").
  밑줄 indicator 를 쓰지 않는다.
- 탭을 바꿔도 대화상자 크기는 고정한다(가장 큰 탭 기준).
- 편집기 미디어 패널처럼 탭이 여섯 개 이상인 줄은 탭 좌우 여백을 16 에서 8(`--sh-space-8`)로 줄여 한 줄에 둔다. 그래도 넘칠 때만 두 줄로 접는다(2026-10-15, 1440 창에서 "템플릿" 하나만 둘째 줄로 떨어지던 것).
- 문서 탭 닫기 버튼 15×15, 가는 ✕, hover 시 danger 채움 + 흰 ✕. 수정됨 표시는 6px accent 점(유일한 원형).

### 4.5 입력·콤보·날짜

- 높이 24, 흰 면, 1px `--sh-color-border-strong`, 좌우 패딩 4, 12px. hover 테두리 hover-edge.
  포커스 = 테두리만 `--sh-color-accent` (바깥 링 없음). 오류 = 테두리·도움말 danger. 비활성 = 면 sunken, 글자 muted.
- 콤보: 같은 상자 + 오른쪽 7×4 삼각형. 목록 판은 메뉴 판과 같고 항목 22, hover `--sh-color-hover`, 현재 값 `--sh-color-accent-subtle`.
- 라벨은 왼쪽 열(같은 x 에서 컨트롤 시작) 또는 위 4px. 숫자 스피너 화살표는 숨긴다.
- 날짜는 입력칸 + 달력 아이콘 버튼. 숫자만 쳐도 하이픈을 넣는다. Fluent CalendarDatePicker 를 쓰지 않는다.

### 4.6 체크박스·라디오·세그먼트

- 체크박스 13×13, 흰 면, 1px border-strong, **체크 = 진한 글자색 ✓** (accent 채움 아님). 중간 상태 = 7×7 사각. hover 테두리 hover-edge.
- 라디오 13×13 원 - 반경 예외. 선택 점은 글자색.
- 세그먼트: 1px border-strong 묶음, 항목 22, 베벨 면, 항목 사이 1px. 선택 = `--sh-color-accent-subtle` 면 + 진한 글자 + 600.

### 4.7 표·목록

- 바깥 1px frame, 격자 1px `--sh-color-grid`(가로·세로 모두), 행 22, 셀 패딩 0 4, 줄무늬 없음.
- 머리글 24, `--sh-gradient-bevel` 면, 오른쪽·아래 1px control-border, **보통 굵기**, 왼쪽 정렬.
- hover `--sh-color-hover`, 선택 `--sh-color-accent-subtle` + 글자 그대로. 표 안 체크박스 14.
- 셀은 줄바꿈하지 않는다. 숫자 열은 오른쪽 정렬 + tabular-nums.

### 4.8 트리 (클래식 연결선)

- 행 19, 들여쓰기 16, 단계마다 1px 점선 `--sh-color-tree-line` 세로줄 + 항목으로 꺾이는 가로 점선.
- 자식이 있으면 9×9 [+]/[-] 상자(흰 면, 1px `--sh-color-tree-box`, 기호 글자색).
- hover·선택은 **글자 라벨만** 칠한다(선택 = accent-subtle + 1px hover-edge). 행 전체를 칠하지 않는다.
- 폴더·사람 아이콘과 체크박스를 두지 않는다 (2026-10-01).

### 4.9 대화상자

- 흰 면, 1px frame, `--sh-shadow-dialog`, 덮개 `--sh-color-scrim`(검정 15%) 화면 전체.
- 제목 띠 28, `--sh-gradient-chrome`, 13px bold, 아래 1px frame. **제목 띠를 끌어 화면 어디로든 옮긴다.** 오른쪽 ✕.
- 본문 패딩 12. 섹션은 그룹 박스(fieldset 1px frame + 12px bold legend). 카드를 쓰지 않는다.
- 버튼 줄: `--sh-gradient-status` 면 + 위 1px border, 오른쪽 정렬, 간격 8, 최소 폭 72.
- Enter = 주 버튼, Esc = 취소. 파괴 확인 대화상자는 덮개 클릭으로 닫히지 않는다.

### 4.10 상태 줄

- 높이 22, `--sh-gradient-status`, 위 1px `--sh-color-chrome-status-top`. 칸 사이 2.
- 칸 = 오목: 높이 16, 패딩 0 6, 위·왼 1px status-top, 아래·오른 1px 흰색, 11px secondary, 말줄임.
- 진행은 상태 줄의 10px 막대(1px border-strong 테두리, accent 채움)로 보여 준다. 떠 있는 로딩 카드를 쓰지 않는다.

### 4.11 타이틀바 (프레임리스 앱)

- 높이 28, `--sh-gradient-chrome`, 아래 1px frame. 앱 아이콘 16 + 제목 12px bold + 문서명 secondary.
- 창 버튼 40×28, 글리프 10×10 1px. hover = toolbar-face 면, **닫기 hover = danger 채움 + 흰 글리프**.
- 타이틀바에 기능 버튼(검색·초대)을 두지 않는다. 그 아래 30px 도구 행으로.
- OS 둥근 창 모서리·Mica 를 끈다.

### 4.12 패널·사이드바·스플리터

- 패널 = 흰 면 + 1px frame + 제목 띠 22(`--sh-gradient-bevel`, 12px bold, 오른쪽 액션 슬롯). 카드 대신 이것.
- 사이드바는 sunken 면 + 오른쪽 1px frame, 폭 조절 핸들 5px(크롬 면).

### 4.13 툴팁·알림·칩·진행

- 툴팁: `--sh-color-warning-subtle` 면, 1px border-strong, 11px, 패딩 2 6, raised 그림자, **화살표 없음**, 400ms 지연, 마우스 전용.
- 알림 띠: 직각, 1px border-strong, 12px 한 줄, 아이콘 16. 토스트는 오른쪽 아래, 폭 320, 최대 3개.
- 칩: 높이 18, 11px, sunken 면 + 1px border-strong. 의미 칩은 `-subtle` 면 + 의미색 글자.
- 진행 막대 10px, 1px border-strong, accent 채움. 원형 스피너 14.

### 4.14 스크롤바

- 폭 12, 트랙 sunken + 안쪽 1px border, 엄지 `--sh-gradient-bevel` + 1px border-strong, hover 엄지 흰 면. 화살표 버튼 없음.
- WPF·Avalonia 는 같은 규격의 ScrollBar 스타일을 프로젝트에서 만든다.

### 4.15 타임라인 (편집기 전용, 2026-10-14)

구현: `packages/editor/src/features/timeline/` (`timeline.css`). 값은 전부 `--sh-*` 토큰과 그 `calc` 조합이다.

- 골격: 패널(4.12) 안에 툴바(4.2) 한 줄, 그 아래 스크롤 영역(4.14 `.sh-scroll`). 스크롤 영역의 첫 줄은 눈금자, 왼쪽 열은 트랙
  머리이며 둘 다 sticky 로 붙어 있다. 트랙 순서는 위에서 V3 V2 V1, 그 아래 A1 A2 A3.
- 치수: 트랙 머리 폭 112 (`space.48 * 2 + space.16`), 눈금자 높이 22 (`size.row`), 영상 트랙 44 (`size.row * 2`),
  음성 트랙 30 (`size.row + space.8`), 트림 핸들 폭 6 (`space.6`). 데스크톱 패널 높이는 이 합(6트랙이 다 보이게).
  모바일(900 이하)은 머리 48 (`space.48`), 영상 30, 음성 22 로 줄이고 머리의 토글을 숨긴다. 세로 스크롤 허용.
- 트랙 머리: `--sh-gradient-bevel` 면 + 오른쪽 1px control-border + 아래 1px border. 짧은 이름(V1·A1) 12px bold,
  옆에 도구 버튼(4.2) 높이 22, 11px 라벨 "잠금" 과 "음소거"(음성) 또는 "숨김"(영상). 켜짐은 `aria-pressed` 로 4.2 와 같은 눌림 면.
- 눈금자: `--sh-gradient-status` 면, 아래 1px frame. 작은 눈금 1x4 border-strong, 큰 눈금 1x8 + 11px muted 타임코드
  (00:00:00:00, 프레임 경계에 맞춘 정수 프레임 단위). 플레이헤드 머리는 8x8 `--sh-color-accent` 사각(둥근 모양 없음).
- 레인: 영상 `--sh-color-sunken`, 음성 `--sh-color-stage-image`, 아래 1px border. 잠긴 트랙은 sunken 과 canvas 의
  135도 줄무늬(6/2). 끌어다 놓을 때 대상 레인은 `--sh-color-hover` 면, 놓일 자리는 2px accent 세로선.
- 클립 블록: 위아래 2px 띄우고 1px control-border + `--sh-gradient-bevel`(영상) / `--sh-color-hover` 면 + border-strong
  (음성, 글자 secondary). 이름 12px 한 줄 말줄임. hover = 테두리 hover-edge. 선택 = `--sh-color-accent-subtle` 면 +
  1px accent-pressed(4.7 선택과 같음, 글자 그대로). 비활성(클립 꺼짐·트랙 숨김·음소거) = 글자 text-disabled. 드래그 중
  고스트 = 점선 accent 테두리. 양 끝 6px 트림 핸들은 hover·선택 때 accent-pressed 로 채운다.
- 플레이헤드 선: 1px accent, 눈금자·트랙 머리 아래로 지나간다. 눈금자나 빈 레인을 누르고 끌면 스크럽.
- 동작과 단축키(패널에 포커스가 있을 때): 자르기 Ctrl+K, 삭제 Delete, 실행 취소 Ctrl+Z, 다시 실행 Ctrl+Shift+Z, 줌 +/-
  와 Ctrl+휠(커서 아래 시간 고정), 스냅 S, 프레임 이동 좌우 화살표(Shift 는 5프레임), Home/End. 툴바 토글 리플·삽입·스냅은
  `aria-pressed`. 모든 편집은 엔진 커맨드로 보내고 `sequence.inspect` 를 다시 읽어 그린다.
- 미디어 패널에서 끌어오기: `dataTransfer` 의 `application/x-sh-media-item` 에 미디어 항목 id(`project.inspect` 의 `item`).
  계약 파일 `features/timeline/dnd.ts`.
- 전환 블록(`features/transitions/`, 2026-10-14): 레인 위쪽에 컷을 가운데 두고 걸친 작은 블록. 위 2px(`space.2`) 띄우고
  높이 12(`space.12`), 1px accent-pressed 테두리 + `--sh-color-accent-subtle` 면, 11px 전환 이름 한 줄 말줄임, 클립보다 위에
  놓인다. 선택 = `--sh-color-accent` 면 + on-accent 글자(`aria-pressed`). 양 끝 6px 길이 핸들은 hover·선택 때 accent-pressed
  로 채우고 끌면 프레임 단위로 양쪽이 같이 늘어난다(두 클립 사이는 가운데 정렬 고정). 한쪽 편집점(페이드 인·아웃)은 컷 반대쪽
  핸들만 보인다. 끌어다 놓을 때 놓일 자리는 점선 accent 고스트 블록. 모바일은 높이 8(`space.8`), 이름 숨김. 갤러리에서
  끌어오기는 `application/x-sh-transition` 에 엔진 전환 id(`effects.list`), 편집점 24px 안에서만 받는다.

### 4.16 스플리터 (편집기 전용, 2026-10-14)

구현: `packages/editor/src/features/layout/` (`Splitter.tsx`, `splitter.css`, `store.ts`). 배치는 `shell/layout.css`.
4.12 의 "폭 조절 핸들 5px" 을 편집기 세 패널(미디어, 미리보기, 타임라인) 사이에 적용한 것이다.

- 모양: 히트 영역 5 (`size.splitter`), 면은 바탕 그대로(투명). 가운데 1px 선(`--sh-color-chrome-frame`)만 보인다.
  hover, 포커스, 드래그 중에는 선이 `--sh-color-accent`. 포커스 링은 공통 점선(1px dotted text, 안쪽 1px). 둥근 모양·그림자 없음.
- 자리: 미디어와 미리보기 사이(세로 선, 커서 col-resize), 본문과 타임라인 사이(가로 선, 커서 row-resize). 한 열 배치(900 이하)에서는
  숨기고 세로로 쌓는다.
- 한계(px, 뷰포트 기준): 미디어 너비 200 이상 60% 이하, 미리보기에는 320 을 남긴다. 타임라인 높이 120 이상 70% 이하, 위 본문에는
  200 을 남긴다. 기본값은 미디어 본문의 1/4, 타임라인은 4.15 의 6트랙 합. 창 크기가 바뀌면 저장값을 다시 한계 안으로 자른다.
- 동작: 포인터 캡처로 끌기(드래그 중 루트에 `data-resizing`, 글자 선택 금지, 커서 고정). 더블클릭과 Enter 는 기본값 복귀. 키보드 화살표
  (세로 선은 좌우, 가로 선은 상하) 8px, Home/End 는 최소/최대.
- 접근성: `role="separator"`, `aria-orientation`, `aria-valuemin/max/now`(px), 한국어 `aria-label`("미디어와 미리보기 너비 조절",
  "미리보기와 타임라인 높이 조절"). 툴팁 title 에 "더블클릭하면 기본 크기".
- 저장: `localStorage` 키 `sh-video-editor.layout.v1` 에 `{ mediaWidth, timelineHeight }`(px, null 은 기본값). 읽기·쓰기는 try/catch.

### 4.17 속도 탭·속도 배지 (편집기 전용, 2026-10-14)

구현: `packages/editor/src/features/speed/` (`SpeedForm.tsx`, `SpeedTab.tsx`, `SpeedBadge.tsx`, `speed.css`). 값은 전부 `--sh-*` 토큰이다.
클립 메뉴 "속도, 길이" 대화상자(`features/shortcuts/SpeedDialog.tsx`)도 같은 폼과 같은 store 를 쓴다.

- 폼 한 줄: 슬라이더(브라우저 기본 range, `accent-color` 만 accent, 높이 24) + 배속 숫자 입력(4.5, 폭 72, 오른쪽 정렬 tabular) + "x".
  슬라이더는 로그 스케일(왼쪽 끝 0.1x, 가운데 1x, 오른쪽 끝 10x). 그 아래 빠른 선택 세그먼트(4.6) 0.5x 1x 2x 4x,
  보간 콤보(프레임 샘플링, 프레임 블렌딩, 옵티컬 플로), 체크박스(4.6) "역방향 재생", "음정 유지(소리 음높이 그대로)", "리플".
  음정 유지 체크박스 아래 안내 줄(`.ve-speed__note`): 체크박스 글자와 같은 들여쓰기, caption 크기, warning 색. 0.5x~2x 밖이면 품질 경고,
  역방향이면 적용되지 않는다는 안내. 켜지 않았거나 범위 안이면 그리지 않는다.
- 적용 후 길이 줄: secondary 글자, "적용 후 길이 00:00:08:00 (지금 00:00:16:00)". 클립이 없으면 안내 문장.
- 버튼 줄: 주 버튼 "적용" 하나 + 기본 버튼 "이 프레임 고정"(플레이헤드가 선택 클립 위에 없으면 비활성, 툴팁에 이유).
- 속도 배지: 클립 블록(4.15) 이름 오른쪽, 오른쪽 트림 핸들 앞에 붙는 11px tabular 글자. accent-subtle 면 + 1px accent-pressed
  테두리 + accent-pressed 글자, 좌우 패딩 4, 줄 높이 16, 반경 0. 원래 속도·정방향이면 그리지 않는다. 문구는 "2x", "0.5x", "역",
  둘 다면 "2x 역". 포인터 이벤트를 받지 않는다(클립 선택·드래그를 막지 않는다).

### 4.18 화면 비율·SNS 프리셋 (편집기 전용, 2026-10-14)

구현: `packages/editor/src/features/ratio/` (`RatioDialog.tsx`, `RatioBar.tsx`, `SnsPresets.tsx`, `ratio.css`).

- 화면 비율 대화상자(4.9, 시퀀스 메뉴): 안내 문장("지금 1920 x 1080 (16:9). ...") + 그룹 박스 "비율"(라디오 4개: 가로 16:9, 세로 9:16,
  정사각 1:1, 세로 4:5. 라벨 600 + 11px secondary 로 크기와 용도) + 그룹 박스 "클립 맞춤"(라디오 채우기, 맞추기). 버튼 취소, 적용(주).
- 내보내기 대화상자 상단 비율 막대: "화면 비율 1920 x 1080 (16:9)" 글자 + 세그먼트(4.6) 16:9 9:16 1:1 4:5(현재 비율이 선택) +
  클립 맞춤 콤보. 누르면 바로 적용하고 결과 줄을 다시 해석한다. 내보내는 중에는 비활성.
- SNS 프리셋: 그룹 박스 "SNS 프리셋" 안 2열 격자의 선택 버튼(카드가 아니라 세그먼트 항목의 세로 확장이다). 각 버튼은 베벨 면 + 1px
  border-strong, 패딩 4 8, 왼쪽 정렬 세 줄: 이름 600("YouTube 1080p", "Shorts, Reels", "Instagram 정사각", "YouTube 4K"),
  11px secondary tabular "1920 x 1080, 30 fps, 16 Mbps"(엔진 export.resolve 값), 11px secondary 용도. 선택 = accent-subtle 면 +
  1px accent-pressed(4.7 선택과 같음). hover = 흰 면 + hover-edge. 반경 0, 그림자 없음. 고르면 프리셋 콤보도 같은 값이 된다.

### 4.19 슬라이더·효과 패널 (편집기 전용, 2026-10-14)

구현: `packages/editor/src/features/effects/` (`effects.css`, 미디어 패널 탭은 `features/media/panel-tabs.css`). 값은 전부 `--sh-*` 토큰.

- 파라미터 줄(`.fx-param`): 높이 24 한 줄. 왼쪽 라벨 열 48 (11px secondary, 말줄임), 가운데 슬라이더, 오른쪽 숫자 입력(4.5 입력, 폭 56,
  오른쪽 정렬, tabular-nums) + 단위 20. 불은 4.6 체크박스, 선택은 4.5 콤보, 색은 색 입력 + hex 글자, 위치는 X, Y 두 입력.
- 슬라이더(`.fx-range`): 트랙 높이 4, 면 sunken + 1px border-strong. 엄지 10x16, `--sh-gradient-bevel` + 1px control-border, 반경 0.
  hover, 포커스 = 흰 면 + hover-edge 테두리. 눌림 = control-pressed 면. 비활성 = sunken 면 + border 테두리. 바깥 포커스 링 없음.
  끄는 동안 50ms 로 모아 엔진에 보내고(실행 취소 한 단계로 묶음), 놓으면 확정. 숫자 입력은 Enter 또는 포커스 이탈에 한 번.
- 효과 목록(`.fx-list`): 1px frame 테두리, 항목 사이 1px grid 선, 줄무늬 없음. 항목 머리는 베벨 면 24: 체크박스(켜기) + 이름 bold +
  작은 버튼 "초기화" 와 빨강 외곽선 "삭제". 꺼진 효과는 이름이 text-disabled. 파라미터는 머리 아래 4px 들여쓰기.
- 기본 묶음은 4.9 의 그룹 박스("기본": 불투명도, 크기, 회전, 위치. "기본 보정": 노출, 대비, 채도, 온도, 틴트).
- 툴바(4.2): "효과 추가" 는 드롭다운(4.3 메뉴 판), "비교(원본 보기)" 는 `aria-pressed` 토글. 모든 항목은 클립 메뉴에도 있다.
- 필터 갤러리(미디어 패널 "필터" 탭, 4.4 탭): 폴더 제목 12px bold, 카드 격자(최소 폭 104, 간격 6). 카드 = 베벨 면 + 1px control-border,
  16:9 썸네일(1px border) + 11px 라벨 말줄임. hover = 흰 면 + hover-edge, 선택 = accent-subtle 면 + accent-pressed 테두리(4.7 선택과 같음).
  클릭 = 적용(앞 필터 교체), 더블클릭 = 해제. 썸네일은 선택 클립 첫 프레임에 근사 필터를 입힌 색 견본이며 클립별 캐시.

### 4.20 오디오 부품 (편집기 전용, 2026-10-14)

구현: `packages/editor/src/features/audio/` (`audio.css`). 값은 전부 `--sh-*` 토큰이다.

- 모니터 툴바의 소리: 도구 버튼(4.2) 하나(스피커 아이콘 16, 7절 두 색: 청록 몸통 + 소리 결, 음소거면 결 대신 빨강 X. 켜짐 = 음소거,
  `aria-pressed`) + 폭 64 의 마스터 볼륨 range
  (`accent-color` 는 accent). 음소거 중에는 슬라이더 불투명도 0.35. 단축키 M, 보기 메뉴에도 같은 항목.
- 타임라인 파형: 음성 클립 블록(4.15) 전체를 덮는 SVG 한 장. 가운데선 기준 위는 max, 아래는 min 의 계단 다각형,
  채움 `currentColor`(기본 text-secondary 불투명도 0.55, 선택 accent-pressed, 비활성 text-disabled). 열 하나 = 1px.
  영상에 붙은 소리(연결 클립)도 음성 트랙에 있으므로 같은 파형을 가진다. 트림·이동·속도는 소스 구간만 바꾸고 줌은 열 수만 바꾼다.
- 인스펙터 "오디오" 탭: 그룹 박스(4.9 fieldset) 세 개 "볼륨", "페이드", "음성 구간 자동 낮춤". 행 높이 24, 왼쪽 라벨 열 48.
  볼륨은 range(-48..+12 dB) + 오른쪽 수치(tabular), 음소거는 체크박스(4.6). 페이드는 콤보(길이) + 작은 버튼 "적용" + 11px muted 현재값.
  덕킹은 기본 버튼 하나와 11px muted 설명 한 줄.
- 미디어 패널 탭 "음악": 패널 제목 아래 탭(4.4) "미디어 | 음악". 음악 탭은 툴바(4.2) + 목록 두 개("프로젝트의 소리", "생성 음원").
  행 22, 1px grid 선, hover 면 hover, 오른쪽 작은 버튼 "넣기"/"추가". 행은 끌어서 타임라인에 놓을 수 있다(4.15 의 dnd 계약).

- 오디오 탭 위쪽 두 묶음(2026-10-14 M3-8): "음성 깨끗하게" = 세그먼트(4.6, 대상: 선택 클립 | 모든 소리 클립) + range(강도 3단, 최대 폭 144)
  - 오른쪽 단계 글자 + 주 버튼 "음성 깨끗하게", 기본 버튼 "원래대로", 11px muted 상태("적용됨(보통)" / "적용 안 됨"). "소리 크기 맞추기" =
    라디오(4.6) 세 줄(목표 LUFS + 11px muted 용도) + 기본 버튼 + 결과 한 줄(본문 글자색 11px) + 설명 한 줄.

### 4.21 컨텍스트 메뉴·토스트·안내 카드 (편집기 전용, 2026-10-14)

구현: `packages/editor/src/features/context-menu/` (`ContextMenu.tsx`, `store.ts`, `context-menu.css`, 항목은 `media-menu.ts`·`clip-menu.ts`),
`features/project/` (토스트 `ProjectHost.tsx`, `project.css`), `features/onboarding/` (안내 카드 `OnboardingCard.tsx`, `onboarding.css`).
값은 전부 `--sh-*` 토큰이다. 사용자에게 보이는 문구에 "시퀀스" 를 쓰지 않는다: 엔진의 sequence 는 "편집본", 메뉴와 패널은 "타임라인".

- 컨텍스트 메뉴: 4.3 의 `sh-menu sh-menu--float` 그대로, `position: fixed` 로 포인터 자리에 연다. 오른쪽·아래로 넘치면 안쪽·위로.
  Esc, 바깥 클릭, 창 크기 변경에 닫힌다. 위아래 화살표, Home, End, Enter. 삭제류 항목은 글자만 `--sh-color-danger`
  (hover 면은 다른 항목과 같다). 메뉴바에도 있는 동작은 오른쪽에 같은 단축키를 적는다. 우클릭한 대상이 선택에 없으면 그것을 먼저
  선택하고, 선택 안에 있으면 선택 전체가 대상이다. 미디어 트리(항목·편집본·폴더·빈 자리)와 타임라인(클립·빈 레인)에 있다.
- 작은 대화상자: 이름 바꾸기·폴더 만들기는 한 칸 입력 대화상자(4.9, 폭 400, Enter 확인, Esc 취소, 빈 값은 주 버튼 비활성).
  되돌리기 어려운 삭제(미디어 항목·열린 편집본·폴더)는 `alertdialog` 확인 대화상자, 주 버튼은 빨강 채움 "삭제".
- 토스트: 4.13 의 알림 띠를 오른쪽 아래에 쌓는다(폭 320, 최대 3개). 글 + 닫기 아이콘 버튼(16x16, 10px X 선 1.5px, 테두리 없음,
  hover 때 hover 면 + hover-edge 테두리, `aria-label="알림 닫기"`, 2026-10-15). 글은 낱말 사이에서만 줄을 바꾸고(`keep-all`), 괄호 일시는
  가르지 않는다. 정보·성공·경고는 6초 뒤 저절로 닫히고, 오류(danger)는 닫기 버튼으로만 닫힌다(`role="alert"`). 패널 안에 인라인 알림을
  두지 않는다. 상태 줄 문구는 그대로다. 엔진의 영어 토스트는 `features/i18n/engine-messages.ts` 표로 옮기고, 화면이 같은 사건을 이미
  알렸으면(같은 key, 5초) 하나만 남긴다.
- 첫 화면 안내 카드: 편집본이 없을 때 타임라인 패널 본문을 채운다. 점선 1px border-strong 상자(canvas 면), 머리글 13px bold,
  네 단계(번호는 24px accent 사각 + 흰 숫자, 제목 bold + 설명 secondary)를 `auto-fit` 격자로, 아래에 버튼 "파일 가져오기"(기본)와
  "데모 영상 넣기"(주). 미디어 항목을 끌어다 놓는 대상이기도 하다(놓이면 accent 점선 + accent-subtle 면). 도움말 > 사용 안내는 같은
  카드를 4.9 대화상자에 넣어 보인다(끌어다 놓기 없음). 900 이하에서는 단계를 한 열로.
- 미디어 트리의 편집본: 편집본 유형 아이콘(4.28, 보라 클립 두 줄)과 이름 옆 칩 모양(4.13) "편집본" 표시. 영상과 같은 이름이어도 구분된다.
- 타임라인 클립의 연결 표시: 영상·소리가 연결된 클립은 이름 앞 12px 연결 글리프(currentColor, 클립 글자색을 따른다. 7절의 단색 예외). 트림 핸들 툴팁 "끌어서 길이 조절.
  Alt 를 누르면 소리/영상만". Alt+드래그(이동·트림)는 연결 상대를 두고 그 클립만 움직인다.

### 4.22 모션 탭·키프레임 마커·변형 상자 (편집기 전용, 2026-10-14)

구현: `packages/editor/src/features/keyframes/` (`MotionTab.tsx`, `ClipKeyframeMarkers.tsx`, `MonitorTransformOverlay.tsx`, `keyframes.css`).
값은 전부 `--sh-*` 토큰이다. 키프레임 기호는 유니코드 마름모가 아니라 SVG(`icons.tsx`)다.

- 모션 탭(인스펙터, 영상·텍스트·스티커 클립): 툴바(4.2)에 이전·다음 키프레임 도구 버튼(16 격자 두 색 그림: 가는 쪽의 파랑 삼각형 +
  작은 파랑 마름모, 폭 `size.tool-button`) + 11px muted 안내 문장. 그룹 박스(4.9) "모션" 안에 4.19 파라미터 줄(위치 X, 위치 Y, 크기, 회전,
  불투명도) 오른쪽에 24px 키프레임 토글(도구 버튼, 16 격자 마름모). 마름모: 애니메이션 없음 = `icon-line-light` 빈 마름모, 애니메이션 중 =
  `icon-blue` 빈 마름모, 플레이헤드가 키프레임 위 = `icon-blue` 면 + `icon-blue-dark` 윤곽(`aria-pressed`, 켜짐 면은 4.2). 애니메이션 중인 줄 아래에는 11px muted "키프레임 N개", 플레이헤드가 키프레임 위면 보간 콤보(4.5, 폭 80:
  선형·홀드·이즈인·이즈아웃·이즈인아웃)와 작은 버튼 "모두 지우기". 그룹 박스 "등장, 퇴장 애니메이션" 은 줄마다 라벨(32px) + 작은 버튼 세 개.
- 타임라인 클립 마커: 클립 블록(4.15) 바닥에 높이 8 의 SVG 띠. 키프레임마다 7x7 마름모, `--sh-color-accent` 채움 + 1px canvas 외곽선.
  선택 클립에서는 on-accent 채움 + accent-pressed 외곽선. 포인터를 받지 않는다. 같은 시각의 여러 파라미터는 마름모 하나.
- 모니터 변형 상자: 플레이헤드에 걸린 선택 클립(텍스트 제외)마다 1px `--sh-color-accent` 상자 + 네 모서리 8x8 핸들(canvas 면 +
  accent 테두리, 장식). 끌면 accent-subtle 면, 불투명도 0.8. 상자 크기는 소재 크기 x 크기(%), 중심은 위치 값. 텍스트 오버레이(4.21 의
  `tx-overlay`, z 2) 아래(z 1)에 둔다. 재생 중 숨김.

### 4.23 스티커 갤러리·템플릿 갤러리 (편집기 전용, 2026-10-14)

구현: `packages/editor/src/features/stickers/` (`StickerGallery.tsx`, `stickers.css`, 에셋 `assets/*.svg` + `.attribution` + `ATTRIBUTION.md`),
`packages/editor/src/features/templates/` (`TemplateGallery.tsx`, `templates.css`). 미디어 패널 탭(4.4) "스티커", "템플릿".

- 스티커 갤러리: 분류 제목 12px bold(말풍선, 화살표, 모양, 배지, 강조), 카드 격자(최소 폭 72, 간격 6). 카드 = 4.19 필터 카드와 같은
  베벨 면 + 1px control-border, 안에 48x48 미리보기(stage-image 면 + 1px border, 안쪽 여백 4, 직접 그린 SVG) + 11px 라벨 말줄임.
  hover = 흰 면 + hover-edge. 편집본이 없으면 비활성(불투명도 0.6). 클릭 = 플레이헤드에 5초 스티커 클립. 스티커 그림은 콘텐츠 색이라
  토큰이 아니며, 글자(text 요소)를 쓰지 않는다. 움직이는 스티커(Lottie, 분류 "움직이는 스티커", 2026-10-15) 카드는 정지 자세
  미리보기 오른쪽 아래에 12x12 재생 표식(accent 면 + 1px accent-pressed 테두리, 흰 삼각형 8px)이 붙고, 툴팁에 "(움직이는 스티커, 반복)".
- 템플릿 갤러리: 세로 목록, 카드 = 베벨 면 + 1px control-border, 패딩 6. 왼쪽 48x48 도식(stage-image 면, 16:9 또는 9:16 틀 안에
  제목·자막 자리를 text, text-secondary 막대로, 슬라이드쇼는 accent-subtle 칸 세 개), 가운데 이름 bold + 비율 칩(4.13) + 11px secondary 설명
  - 11px muted 미디어 안내, 오른쪽 작은 버튼 "만들기"(미디어가 필요한데 선택이 없으면 비활성, 툴팁에 이유). 900 이하에서는 버튼이 둘째 줄.
- 템플릿 탭 도구 줄(2026-10-15): 4.2 툴바에 도구 버튼 "지금 편집본을 템플릿으로 저장"(편집본이 없으면 비활성), "가져오기"(숨긴 file input, .json).
  아래 목록은 절 제목 11px bold secondary("기본 템플릿", "내 템플릿") 두 개로 나뉘고 하나의 스크롤 영역이다.
- 내 템플릿 카드(`tpl-card--user`): 기본 카드와 같은 틀. 왼쪽 48x48 에 저장 때 플레이헤드 썸네일(PNG, `object-fit: contain`, stage-image 면)이 없으면
  비율 틀만. 가운데 이름 bold(말줄임) + 비율 칩, 설명(있을 때), 11px secondary 메타 한 줄("1920x1080, 00:00:16:00, 슬롯 1개" 또는 "미디어 없음"),
  11px muted 슬롯 안내. 오른쪽 세로로 작은 버튼 "만들기"(슬롯이 있는데 선택이 없으면 비활성)와 "메뉴". 900 이하에서는 둘이 가로로 둘째 줄.
  우클릭 또는 "메뉴" = 4.3 컨텍스트 메뉴(이름 바꾸기..., 설명 바꾸기..., 구분선, 파일로 내보내기 (.json), 구분선, 삭제(danger)).
- 저장 대화상자: 4.9 대화상자 폭 400, 제목 "편집본을 템플릿으로 저장", 본문에 안내 문단 + 4.5 입력 "이름"(비면 제출 불가) + 세 줄 textarea "설명"
  (`sh-input` 모양, 세로 크기 조절만). 버튼 줄 "취소", "저장"(primary). Enter 는 이름 칸에서만 제출, Esc 취소. 삭제는 4.9 확인 대화상자(danger 채움).

### 4.24 속도 곡선 편집기·크로마키·작은 화면·흔들림 줄이기 (편집기 전용, 2026-10-14)

구현: `packages/editor/src/features/motion-fx/` (`CurveEditor.tsx`, `SpeedCurveSection.tsx`, `EffectsExtras.tsx`, `ChromaKeyPickOverlay.tsx`,
`motion-fx.css`). 속도 탭(4.17) 아래 그룹 박스 "속도 곡선", 효과 탭(4.19) "기본" 아래 그룹 박스 "배경 지우기(크로마키)", "작은 화면(PIP)",
"흔들림 줄이기". 값은 전부 `--sh-*` 토큰.

- 곡선 편집기: 높이 96 의 SVG, 폭은 그룹 박스 폭(ResizeObserver). canvas 면 + 1px border, 포커스는 안쪽 1px 점선. 가로 = 클립 시간
  (양쪽 여백 10), 세로 = 속도 0.1x~10x 로그 눈금(위아래 여백 8). 눈금선 세 개(10x, 1x, 0.1x)는 grid 색, 1x 는 border-strong, 라벨은
  11px muted 오른쪽 정렬. 곡선은 accent 2px(엔진 보간을 64칸으로 따라 그림). 점은 반지름 5 원, canvas 면 + accent 1px 테두리, hover·선택 =
  accent 채움, 끄는 중 = accent-pressed. 끌기는 3px 넘어야 시작, 놓으면 한 번에 커밋(실행 취소 한 단계). 빈 곳 더블클릭 = 점 추가(최대 8),
  Delete = 선택 점 삭제. 아래 11px muted 안내 한 줄("점 N개, 0.5x ~ 3x. ..."). 프리셋은 작은 버튼 세 개 + "곡선 지우기".
- 크로마키 절: 작은 버튼 줄(켜기 전: "배경 지우기 켜기", "스포이트로 켜기"; 켠 뒤: "스포이트"(aria-pressed 토글), "끄기") + 켠 뒤에만 4.19
  파라미터 줄(키 색 color 입력, 허용치·부드러움 슬라이더). 스포이트 모드에서는 모니터 스테이지를 투명 레이어(z 3, 십자 커서)가 덮고
  클릭 한 번으로 끝난다(Esc 취소). 상태 줄이 안내한다.
- 작은 화면 절: 세그먼트(4.6) 25% / 33% + 2x2 작은 버튼(왼쪽 위, 오른쪽 위, 왼쪽 아래, 오른쪽 아래). 현재 값이 프리셋과 같으면 그 버튼이
  `aria-pressed`. 아래 11px muted 안내(V1 에 있으면 V2 로 옮기라는 문장).
- 흔들림 줄이기 절: 작은 버튼 "흔들림 줄이기"(적용 뒤 "해제") + 분석 중에는 폭 48 의 4.13 진행 막대(엔진 잡의 진행률만큼 accent 채움,
  애니메이션 없음) + "분석 중... N%" 11px secondary, 끝나면 "분석 N초" 11px muted. 취소는 상태 줄의 잡 칸(4.25)에서 한다. 켠 뒤 부드러움
  슬라이더(0~200%). 아래 2D 근사 안내 한 줄.
- 타임라인 속도 배지(4.17)는 "램프" 문구를 더 가진다("2x 램프"). 모양은 같다.

### 4.25 상태 줄 잡 진행 칸 (편집기 전용, 2026-10-15)

구현: `packages/editor/src/features/jobs/` (`JobsPane.tsx`, `jobs.css`). 엔진이 잡(흔들림 분석, 장면 찾기)의 진행률을 `jobProgress` 이벤트로
내고 화면 store 가 모은다. 값은 전부 `--sh-*` 토큰이다.

- 자리: 상태 줄(4.10 `.sh-statusbar`)의 상태 글 칸 바로 오른쪽, 모니터 상태 칸 앞. 진행 중인 잡이 있을 때만 칸이 생긴다(없으면 DOM 에 없다).
  내보내기 잡은 자기 대화상자가 진행률을 보이므로 여기 나오지 않는다.
- 한 개: 4.13 진행 막대 폭 96 (`space.48 * 2`, 모바일 900 이하는 48) + 12px tabular 글 "흔들림 분석 42%" + 작은 버튼(4.2 `sh-btn--sm`) "취소".
  글은 한 줄(nowrap). 종류 이름은 한국어 표(흔들림 분석, 장면 찾기, 마스크 추적, 미리보기 렌더, 소리 미리보기, 미디어 준비, 프로젝트 정리),
  모르는 종류는 엔진의 영문 라벨.
- 둘 이상: 막대는 가장 느린 잡, 글은 "작업 N개 42%", 버튼은 "목록"(`aria-expanded`). 누르면 상태 줄 위로 메뉴 면(4.3 `.sh-menu`)의 팝오버가
  열리고 잡마다 한 줄(이름 1fr, 막대, 퍼센트, "취소")이 들어간다. 잡이 하나로 줄면 팝오버는 저절로 닫힌다.
- 접근성: 막대는 `role="progressbar"` + `aria-valuenow`, `aria-label` 은 잡 이름. 취소 버튼의 이름은 목록에서 "<잡 이름> 취소".
- 상태: 취소하면 엔진이 `cancelled` 로 끝내고 칸이 사라진다. 기능 쪽(흔들림 줄이기 절, 장면 찾기)이 결과를 상태 줄 글과 토스트(4.13)로 알린다.
- 좁은 화면(900 이하): 막대 48. 상태 줄은 진단 칸(엔진 버전, 렌더 시간)과 호스트 칸을 숨기고, 프로젝트 이름(최대 40%)·상태 칸은 제 폭을 지킨다.
  남는 폭은 상태 글이 쓰고 넘치면 말줄임이다. 상태 줄 자체는 가로로 넘치지 않는다(2026-10-15, 390 폭에서 이름·수정됨이 한 글자로 잘리던 것).

### 4.26 창 제목 줄 (편집기 전용, 데스크톱, 2026-10-15)

구현: `packages/editor/src/shell/TitleBar.tsx`, `shell/layout.css`(`.ve-chrome`, `.ve-titlebar`), 창 옵션 `apps/desktop/src/main/index.ts`.
4.11 타이틀바를 바탕으로 하되 OS 창 버튼을 그대로 쓴다.

- Windows·Linux 데스크톱 창은 OS 제목 줄을 숨기고(`titleBarStyle: 'hidden'`) 창 버튼(최소화·최대화·닫기)만 화면 오른쪽 위에 겹친다
  (`titleBarOverlay`, Window Controls Overlay). 버튼 면은 투명이라 아래 크롬 그라데이션이 비치고, 글리프 색은 `--sh-color-text`, 높이는
  `--sh-size-titlebar`(28). OS 의 닫기 hover 빨강·스냅 레이아웃은 OS 가 그린다. macOS 는 OS 제목 줄 그대로.
- 띠: 4.11 과 같은 높이 28, `--sh-gradient-chrome`. 왼쪽 8px 에 앱 아이콘 16(32px 래스터), **창 가운데** 에 "문서 이름 (수정됨) -
  SH Video Editor" 12px 보통 굵기 `--sh-color-text`, 넘치면 말줄임. 창 버튼 자리는 비우고 양쪽 여백을 같게 둬 제목이 창 가운데 온다.
  글은 `document.title`(작업 표시줄)과 같다(`windowTitle`).
- 제목 줄과 메뉴바(4.3)는 한 덩어리(`.ve-chrome`)로 쌓고 **둘 사이에 선을 두지 않는다**. 아래 경계선은 메뉴바의 1px frame 하나다.
  OS 의 흰 제목 줄이 어두운 크롬 위에 따로 얹히던 것을 없애, 제목·메뉴가 하나로 이어진 크롬 띠가 된다(한글 2024 같은 문법).
- 띠 전체가 창 손잡이(`app-region: drag`, 더블클릭 최대화는 OS 동작)다. 띠에 버튼을 두지 않는다.
- 창 버튼 겹침이 꺼진 창(웹, 전체 화면, macOS)에서는 그리지 않는다(`navigator.windowControlsOverlay.visible`).

### 4.27 전사 패널 (편집기 전용, 2026-10-14)

구현: `packages/editor/src/features/transcript/` (`TranscriptTab.tsx`, `transcript.css`). 값은 전부 `--sh-*` 토큰이다.

- 인스펙터 탭 "전사"(자막 탭 뒤). 위에서부터 검색 줄(입력 4.5 + 오른쪽 11px muted 수), 툴바(4.2) "지우기 (N)", "구간 표시", "선택 해제",
  문장 목록, "자동 정리" 묶음(자막 탭과 같은 `tx-group`: 무음 기준 입력, 군말 입력, 툴바 "무음 자동 제거", "군말 제거").
- 문장 목록: 1px chrome-frame 틀, canvas 면, 최대 높이 40vh 스크롤. 행 = 체크박스(4.6) + 본문 버튼(투명, 왼쪽 정렬). 본문은 메타 줄
  (11px muted: mm:ss.s tabular + 화자 칩 4.13) 과 글(줄바꿈, keep-all). 행 사이 1px grid. hover 면 hover, 선택 행 accent-subtle 면,
  검색에 맞는 글은 warning-subtle 면, 플레이헤드가 있는 문장은 왼쪽 2px accent 띠(`aria-current="time"`).
- 빈 상태: `tx-group` 제목 "전사가 없습니다" + 안내 한 줄 + (데스크톱) 기본 버튼 "자막 탭으로". 웹은 안내만.

### 4.28 미디어 썸네일 (편집기 전용, 2026-10-14)

구현: `packages/editor/src/features/media/` (`thumbs.ts`, `MediaTree.tsx`, `media.css`), 타임라인 클립은 `features/timeline/Track.tsx`.
엔진(`renderItemThumbnail`)이 포스터 프레임(없으면 첫 프레임)을 RGBA 로 만들고 화면은 PNG data URL 로 바꿔 메모리 LRU 에 둔다.

- 치수: 48x27 (`size.tree-indent * 3`, 16:9). 트리(4.8)의 항목 행은 썸네일 + 위아래 2px 로 31 (`--ve-thumb-row`), 빈(폴더) 행은 19 그대로.
  타임라인 클립 안의 썸네일은 영상 트랙 안쪽 높이(44 - 8 - 4 = 32)에 16:9, 클립 폭 64px 미만이면 넣지 않는다.
- 모양: `--sh-color-canvas` 면 + 1px border, 반경 0, 그림자 없음. `object-fit: cover`(비율이 다른 원본은 가운데를 잘라 보인다).
  썸네일이 오기 전과 그림이 없는 항목(소리·조정 레이어)은 같은 상자 안에 유형 아이콘 16(`icons.tsx`, 7절 두 색: 영상 파랑 필름, 소리 청록
  음표, 사진 하늘·초록 풍경, 편집본 보라 클립 두 줄, 그 밖 흰 종이). 줄 높이가 흔들리지 않는다.
- 요청: 한 번에 하나씩(직렬) 엔진에 보내 모니터 프레임을 오래 막지 않는다. 같은 항목은 한 번만 만들고 실패는 기억해 재시도하지 않는다.
  시퀀스 항목은 프로젝트 revision 을 키에 섞어 편집하면 새로 만든다. 저장소(SQLite·OPFS)로 옮길 때는 `ThumbnailLoader` 의 캐시만 바꾼다.
- 접근성: 썸네일 `img` 는 `alt=""`(장식). 이름·유형은 옆 글자와 `title` 이 전한다. 끌기 금지(`draggable=false`, 항목 끌기는 라벨이 맡는다).

### 4.29 미리보기 스크러버·재생 조작 줄 (편집기 전용, 2026-10-14, 계약은 2026-10-15)

구현: `packages/editor/src/features/monitor/` (`MonitorPanel.tsx`, `Scrubber.tsx`, `monitor.css`). 값은 `--sh-*` 토큰. 스테이지 바탕 검정은
영상 레터박스라 토큰이 아니다.

- 골격: 패널(4.12) 안에 위에서부터 스테이지(남은 높이 전부, 영상은 비율을 지켜 가운데), 스크러버 줄, 재생 조작 툴바(4.2). 한 열 배치(900 이하)는
  스테이지 최소 높이 160.
- 스크러버 줄: canvas 면 + 위 1px frame, 안쪽 여백 4/8. 스크러버는 높이 `size.control-sm`, 트랙은 높이 6 의 sunken 면 + 1px border-strong,
  재생한 부분은 accent 면으로 채운다. 손잡이는 폭 8, 위아래 꽉 찬 `--sh-gradient-bevel` 면 + 1px control-border(둥근 모양 없음), hover 면
  테두리 hover-edge. 비활성(편집본 없음)은 불투명도 0.5. 누르고 끌면 그 위치로 스크럽(포인터 캡처), 좌우 화살표 1프레임, Home/End.
  `role="slider"`, `aria-label="재생 위치"`, 값 0..1000.
- 재생 조작 툴바: 위 1px toolbar-hairline. 도구 버튼(4.2) 처음으로, 이전 프레임, 재생/정지(`aria-pressed`), 다음 프레임, 끝으로(7절 두 색:
  이동은 `icon-blue-light` 면 + `icon-blue-dark` 윤곽, 재생은 `icon-green` 면, 정지는 파랑 막대 두 개), 구분선, 재생
  배율 콤보(폭 64, J/K/L), 재생 화질 콤보(폭 64, "자동·전체·1/2·1/4", `aria-label="재생 화질"`, 2026-10-16), 소리(4.20), 오른쪽 끝에 타임코드
  "현재 / 전체"(현재는 text, 전체는 secondary, 정수 프레임 tabular-nums). 좁으면 두 줄로 접힌다(높이 auto, 최소 `size.toolbar`).
- 준비 중(2026-10-16): 재생을 눌렀는데 첫 프레임 준비(프리롤)가 300ms 를 넘으면 타임코드 왼쪽에 caption 크기 secondary 글 "준비 중" 을
  보인다(`role="status"`). 재생 버튼은 정지 모양(누르면 취소)이다. 300ms 안에 끝나면 아무것도 보이지 않는다.
- 단축키: Space 재생/정지, J/K/L, 좌우 화살표, Home/End(패널에 포커스가 있을 때, 4.15 와 같은 규칙).

## 5. Elevation

그림자는 세 가지뿐이고 짧고 옅다. 다른 곳에는 그림자가 없다.

| 토큰                 | 값              | 쓰는 곳                 |
| -------------------- | --------------- | ----------------------- |
| `--sh-shadow-raised` | 2px 2px 4px 18% | 메뉴·팝오버·툴팁·토스트 |
| `--sh-shadow-dialog` | 3px 3px 6px 22% | 대화상자                |
| `--sh-shadow-page`   | 2px 2px 0 35%   | 문서 스테이지 위 종이   |

높낮이는 그림자 대신 **베벨(볼록)과 오목 칸**으로 표현한다.

## 6. Imagery & illustration

일러스트·사진·장식 이미지를 쓰지 않는다. 이미지는 사용자의 콘텐츠(문서·의료 영상·사진)뿐이고,
`--sh-color-stage-*` 바탕 위에 보여 준다. 투명 영역은 어두운 체커(`checker-a`/`checker-b`).
제작자 얼굴 사진을 아이콘·인스톨러·UI 에 쓰지 않는다. 저작자 표기는 이름 텍스트로.

## 7. Iconography

**데스크톱 앱(리본·도구모음·트리)은 두 색 평면 아이콘이 기본이다** (sh-design-system 0.1.3, 2026-12-01). 가는 단색 선 아이콘은
사무용 프로그램 옆에서 "잘 안 보인다" 는 피드백을 받았다.

- **격자·크기**: 16×16 격자(`--sh-size-icon`). 리본 큰 버튼은 같은 아이콘의 32×32 그림(`--sh-size-icon-large`)을 따로 그린다.
  16 그림을 2배로 키우는 것은 정수 배율이라 괜찮지만, 24 같은 비정수 배율(12 그림을 16 으로 그리는 것 포함)은 흐려진다.
- **픽셀 맞춤**: 1px 윤곽은 x.5 좌표(픽셀 가운데), 면의 가장자리는 정수 좌표. 작은 글자·화살표는 픽셀 단위로 그린다.
  원·대각선은 어쩔 수 없이 부드럽게 보이므로 크게 쓰지 않는다. 겹친 면은 nonzero 채움(구멍 방지).
- **색**: `--sh-color-icon-*` 팔레트만. 색 면은 `-light` 또는 기본색, 윤곽은 같은 색의 `-dark`. 종이·문서 몸통은 `paper` 면 + `line` 윤곽,
  종이 안 글줄은 `line-light`, 글자 아이콘은 `ink`. 의미 색: 파랑 = 입력 컨트롤·문서 동작, 초록 = 추가·확인, 빨강 = 삭제·경고,
  보라 = 섹션·구조, 청록 = 데이터, 주황 = 계산·나누기, 노랑 = 강조·폴더.
- **상태**: 비활성은 불투명도 0.35~0.4(색은 그대로). 켜진 도구는 버튼 면으로 표시하고 아이콘 색은 바꾸지 않는다.
- 웹 문서·안내 페이지처럼 아이콘이 적은 화면은 16px 단색 선 아이콘(`currentColor`, 1~1.25px, crispEdges)을 써도 된다.
- 아이콘은 직접 그리거나 공개 라이선스(Lucide 등)에서 가져온다. 남의 제품 아이콘 이미지를 복사하지 않는다(모양·메타포 모두 clean-room).

편집기 적용 (2026-12-01, v0.1.12):

- 팔레트와 공통 속성은 `packages/editor/src/shell/icon-palette.ts` 하나(`IC`, `ICON16`, `face()`, `stroke()`). 그림은 SVG 속성에
  `var(--sh-color-icon-*)` 를 직접 넣고, currentColor 를 쓰지 않는다. 그래서 `.sh-tool[aria-pressed='true'] svg` 의 글자색 규칙이 닿지 않는다.
- **다크 테마 가독성**: 이 앱은 dark 테마라 도구모음·트리 바탕이 `#2a2c32` 안팎이다. `-dark` 윤곽·`line`·`ink` 는 이 바탕에서 거의 사라지므로
  모양을 만드는 것은 면이다. 큰 면은 `-light`(바탕 대비 10:1 이상), 기본색 면(초록 재생, 파랑 마름모, 청록 음표)은 3:1 이상인 색만 쓴다.
  `ink`·`line` 만으로 그린 아이콘을 두지 않는다. 회색 빈 표시가 필요하면 `line-light`(약 6:1).
- 두 색 그림: 미디어 트리 유형 아이콘(4.28), 재생 조작(4.29), 소리 토글(4.20), 키프레임 이동·토글(4.22).
- 단색 글리프로 남긴 것(그림이 아니라 기호): 메뉴 체크 표시(4.3), 토스트 닫기 X(4.21), 타임라인 클립의 연결 표시(4.21),
  스티커 카드의 움직임 표시. 이들은 글자색(`currentColor`)을 따라 어느 바탕에서도 글자만큼 보인다.
- 아이콘이 아닌 SVG(전환 미리보기 48x27, 템플릿 배치 그림, 파형, 키프레임 마커, 속도 곡선, 스티커 원본)는 이 절의 대상이 아니다.

## 8. Motion

- 이동·크기 애니메이션 없음(`--sh-motion-duration-none`). 메뉴·대화상자·툴팁은 즉시 나타난다.
- hover 색 전환만 `--sh-motion-duration-fast`(100ms) 허용. 물결(ripple) 효과 없음.
- `prefers-reduced-motion` 이면 모두 0ms.

## 9. Accessibility & locale

- 키보드 포커스 = **안쪽 1px 점선 사각형**(`outline: 1px dotted var(--sh-color-text); outline-offset: -3px`).
  주 버튼 위에서는 흰 점선. `outline: none` 만 쓰고 대체 표시를 안 하는 것은 금지.
- 입력의 포커스는 accent 테두리로 표시한다(점선 없음).
- 아이콘만 있는 버튼은 툴팁과 접근성 이름을 함께 단다.
- 한국어 UI. 영어 상수·기술 용어(WebSocket, null 등)를 사용자에게 보이지 않는다. 날짜 `YYYY-MM-DD`, 시간 24시간제.
- 터치 화면(환자용 서명·키오스크)은 `touch` 테마로 크기를 키운다. 데스크톱 규격을 손가락에 강제하지 않는다.

## 10. Voice & Tone

짧고 공손한 업무 문장. "저장했습니다", "파일을 열 수 없습니다. 파일이 다른 프로그램에서 열려 있는지 확인하세요."
처럼 무엇이 일어났고 무엇을 하면 되는지 말한다.

- 느낌표·이모지·영어 혼용 금지. 원인 없는 "오류가 발생했습니다" 금지.
- UI 문구에 em-dash, en-dash, 유니코드 화살표 같은 특수기호를 쓰지 않는다. 구분은 쉼표나 하이픈(-)으로.
- 버튼 라벨은 동사: 확인 · 취소 · 저장 · 열기 · 삭제. "예/아니오" 보다 동작 이름.

## 11. Brand Narrative

이성현이 병원 전산실에서 만드는 업무 도구들(전자동의서, 서식 디자이너, 원격 지원, PDF 편집기, 메신저, 이미지 편집기,
웹에디터)의 공통 얼굴이다. 사용자는 하루 종일 같은 화면을 보는 직원이고, 그들에게 익숙한 것은 오래된 Windows 업무
프로그램이다. 그래서 새로 배울 것 없이 바로 손이 가는 화면을 만든다. 화려함보다 밀도와 예측 가능성이 신뢰를 준다.

## 12. Principles

1. **밀도가 우선이다.** 12px · 24px 컨트롤 · 22px 행. 한 화면에 더 많이 보여 준다.
2. **모양은 사각, 선은 1px.** 반경과 큰 그림자로 위계를 만들지 않는다. 베벨·오목·선으로 만든다.
3. **색은 아낀다.** 채도는 주 동작·선택·포커스·hover 테두리에만.
4. **메뉴가 기준이다.** 모든 기능은 메뉴에서 찾을 수 있고, 툴바는 지름길이다.
5. **토큰만 쓴다.** 화면 코드에 hex·px 리터럴을 새로 쓰지 않는다. 필요한 값이 없으면 sh-design-system 에 토큰을 추가한다.
6. **변형은 테마로.** 스킨·브랜드색·터치 크기는 테마를 고른다. 베이스 계약을 프로젝트에서 바꾸지 않는다.

## 13. Personas

- **병원 원무·간호 직원**: 같은 서식과 목록을 하루 수백 번 다룬다. 키보드와 우클릭을 쓴다. 화면이 바뀌는 것을 싫어한다.
- **환자(서명 화면)**: 태블릿에서 한 번 서명한다. 큰 글자·큰 버튼(`touch` 테마)이 필요하다.
- **전산 담당자(작성자)**: 여러 앱을 만들고 유지한다. 앱끼리 같은 부품·같은 단축키이길 원한다.

## 14. States

| 상태       | 표현                                                                                                         |
| ---------- | ------------------------------------------------------------------------------------------------------------ |
| hover      | 흰 면 + 1px hover-edge (버튼·도구·입력·탭) / hover 면 (목록·표·트리 라벨) / toolbar-face (메뉴 항목)         |
| 눌림       | 베벨은 control-pressed 단색, 도구는 pressed 그라데이션 + toolbar-edge                                        |
| 켜짐(토글) | 툴바: pressed 그라데이션 + toolbar-edge, 두 색 아이콘은 색 그대로 / 세그먼트·리본: accent-subtle + 진한 글자 |
| 선택       | accent-subtle + 진한 글자. 강한 선택(메뉴 키보드 선택 등)만 accent 채움 + 흰 글자                            |
| 포커스     | 안쪽 1px 점선 / 입력은 accent 테두리                                                                         |
| 비활성     | 글자 text-disabled, 아이콘 0.35, 면 sunken. 불투명도로 통째로 흐리게 하지 않는다                             |
| 오류       | danger 테두리 + 아래 11px danger 문장                                                                        |
| 빈 상태    | 회색 12px 한 문장 + 할 수 있는 동작 버튼 하나. 일러스트 없음                                                 |
| 로딩       | 상태 줄 진행 막대, 버튼은 폭 유지 스피너                                                                     |

## 15. Motion & Easing

8절과 같다. 곡선 토큰을 두지 않는다. 대화상자·메뉴·툴팁 등장 애니메이션이 없으므로 이징이 필요 없다.

## 16. Do's and Don'ts

**Do**

- 메뉴바 + 툴바 + 본문 + 상태 줄의 데스크톱 골격으로 시작한다.
- 패널은 제목 띠 + 1px 테두리, 섹션은 그룹 박스(fieldset)로 나눈다.
- 툴바 항목을 세로 가운데 24px 한 줄로 맞춘다.
- 테마(스킨·브랜드·터치)를 골라 변형한다. 베이스 값을 화면 코드에서 덮지 않는다.
- 새 화면을 만들면 쇼케이스 부품과 나란히 놓고 같은지 확인한다.

**Don't**

- 둥근 모서리, pill 칩, 둥근 아바타, 카드형 대시보드, 큰 여백, 히어로 영역.
- 크고 부드러운 그림자, 유리·블러, 크롬 밖 그라데이션, 큰 마케팅 헤딩.
- Fluent·Material 기본 모양 그대로 두기 (32px 체크박스, Mica, 물결 효과, 탭 밑줄).
- 탭 선택 시 글자 굵게·크게. 트리 행 전체 칠하기, 트리에 폴더 아이콘.
- 툴바·패널에만 있는 기능. 호버해야만 보이는 버튼.
- 14px 넘는 크롬 글자, 비정수 글자 크기, letter-spacing, 대문자 변환.
- 강조 파랑을 성공·배지에 재사용. 라이트 테마 본문에 순검정.
- 화면 코드의 hex·px 리터럴. 남의 제품 이미지·아이콘·CSS 복사(수치와 배치만 참고).
- UI 문구의 em-dash, 느낌표, 이모지, 영어 상수.
