/**
 * 두 색 평면 아이콘의 팔레트와 공통 속성 (DESIGN.md 7절, sh-design-system 0.1.3 `--sh-color-icon-*`).
 *
 * 색은 그림에 들어 있다: 면은 `-light` 또는 기본색, 1px 윤곽은 같은 색의 `-dark`. currentColor 를 쓰지 않으므로 hover·켜짐에도
 * 아이콘 색은 그대로이고(켜짐은 버튼 면이 표시), 비활성은 `.sh-tool:disabled svg` 의 불투명도 0.35 가 맡는다.
 * 격자는 16×16, 1px 윤곽은 x.5 좌표, 면의 가장자리는 정수 좌표. 화면은 다크 테마라 어두운 바탕에서 모양을 만드는 것은 면이다:
 * 큰 면은 `-light`(바탕 대비 10:1 이상), 기본색 면은 강조에만 쓴다. `ink`·`line` 만으로 그린 획은 어두운 바탕에서 사라지므로 쓰지 않는다.
 */
export const IC = {
  blue: 'var(--sh-color-icon-blue)',
  blueDark: 'var(--sh-color-icon-blue-dark)',
  blueLight: 'var(--sh-color-icon-blue-light)',
  green: 'var(--sh-color-icon-green)',
  greenDark: 'var(--sh-color-icon-green-dark)',
  greenLight: 'var(--sh-color-icon-green-light)',
  orange: 'var(--sh-color-icon-orange)',
  orangeDark: 'var(--sh-color-icon-orange-dark)',
  orangeLight: 'var(--sh-color-icon-orange-light)',
  red: 'var(--sh-color-icon-red)',
  redDark: 'var(--sh-color-icon-red-dark)',
  redLight: 'var(--sh-color-icon-red-light)',
  purple: 'var(--sh-color-icon-purple)',
  purpleDark: 'var(--sh-color-icon-purple-dark)',
  purpleLight: 'var(--sh-color-icon-purple-light)',
  teal: 'var(--sh-color-icon-teal)',
  tealDark: 'var(--sh-color-icon-teal-dark)',
  tealLight: 'var(--sh-color-icon-teal-light)',
  yellow: 'var(--sh-color-icon-yellow)',
  yellowDark: 'var(--sh-color-icon-yellow-dark)',
  yellowLight: 'var(--sh-color-icon-yellow-light)',
  line: 'var(--sh-color-icon-line)',
  lineLight: 'var(--sh-color-icon-line-light)',
  ink: 'var(--sh-color-icon-ink)',
  paper: 'var(--sh-color-icon-paper)',
  paperShade: 'var(--sh-color-icon-paper-shade)',
} as const;

/** 16 격자 svg 의 공통 속성. 화면 크기는 부모(`.sh-tool svg`, `.ve-media-icon`)가 `--sh-size-icon` 으로 정한다 */
export const ICON16 = { width: 16, height: 16, viewBox: '0 0 16 16', 'aria-hidden': true, focusable: false } as const;

/** 면 + 1px 윤곽. 직각은 각지게, 뾰족한 꼭짓점은 miter 2 에서 잘라 격자 밖으로 덜 나가게 */
export function face(fill: string, outline: string) {
  return { fill, stroke: outline, strokeWidth: 1, strokeMiterlimit: 2 } as const;
}

/** 면 없는 1px 선 */
export function stroke(color: string, width = 1) {
  return { fill: 'none', stroke: color, strokeWidth: width, strokeMiterlimit: 2 } as const;
}
