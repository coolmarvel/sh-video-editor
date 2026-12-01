/**
 * 두 색 평면 아이콘 계약(DESIGN.md 7절): 16 격자, 색은 `--sh-color-icon-*` 팔레트만(currentColor 금지), 1px 윤곽은 x.5 좌표·
 * 면만 있는 사각형은 정수 좌표. 미디어 유형·재생 조작·소리 토글·키프레임 아이콘을 실제 컴포넌트로 그려 확인한다.
 */
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import { TypeIcon } from '@editor/features/media/icons';
import { DiamondIcon, KeyframeNavIcon } from '@editor/features/keyframes/icons';
import { AudioToolbar } from '@editor/features/audio/AudioToolbar';
import { useAudio } from '@editor/features/audio/store';
import { MonitorPanel } from '@editor/features/monitor/MonitorPanel';

const tokens = readFileSync(resolve(__dirname, '../../../../../design-tokens/css/tokens.css'), 'utf8');
const ICON_VAR = /^var\((--sh-color-icon-[a-z-]+)\)$/;

/** svg 하나의 계약 위반 목록(빈 배열이면 통과) */
function violations(svg: SVGSVGElement): string[] {
  const out: string[] = [];
  if (svg.getAttribute('viewBox') !== '0 0 16 16') out.push(`viewBox ${svg.getAttribute('viewBox')}`);
  for (const el of Array.from(svg.querySelectorAll('*'))) {
    for (const attr of ['fill', 'stroke'] as const) {
      const v = el.getAttribute(attr);
      if (v === null || v === 'none') continue;
      const m = ICON_VAR.exec(v);
      if (!m) out.push(`${el.tagName} ${attr}=${v}`);
      else if (!tokens.includes(`${m[1]}:`)) out.push(`${m[1]} 이 tokens.css 에 없다`);
    }
    if (el.tagName === 'rect') {
      const [x, y, w, h] = ['x', 'y', 'width', 'height'].map((k) => Number(el.getAttribute(k)));
      const stroked = el.getAttribute('stroke') !== null && el.getAttribute('stroke') !== 'none';
      const edge = stroked ? 0.5 : 0;
      if ((x! - edge) % 1 !== 0 || (y! - edge) % 1 !== 0 || w! % 1 !== 0 || h! % 1 !== 0) out.push(`rect 격자 밖 ${x},${y},${w},${h} (윤곽 ${stroked})`);
    }
  }
  return out;
}

function svgsIn(container: HTMLElement): SVGSVGElement[] {
  return Array.from(container.querySelectorAll('svg'));
}

describe('두 색 평면 아이콘 (DESIGN.md 7절)', () => {
  it('미디어 유형 아이콘 다섯 종은 서로 다른 그림이고 팔레트만 쓴다', () => {
    const types = ['Movie', 'Audio', 'Still Image', 'Sequence', 'Unknown'];
    const markup = types.map((t) => {
      const { container, unmount } = render(<TypeIcon type={t} />);
      const [svg] = svgsIn(container);
      expect(violations(svg!)).toEqual([]);
      const html = svg!.innerHTML;
      unmount();
      return html;
    });
    expect(new Set(markup).size).toBe(types.length);
  });

  it('키프레임 마름모 세 상태와 이전·다음 아이콘', () => {
    const { container } = render(
      <>
        <DiamondIcon filled={false} />
        <DiamondIcon filled={false} animated />
        <DiamondIcon filled animated />
        <KeyframeNavIcon direction={-1} />
        <KeyframeNavIcon direction={1} />
      </>,
    );
    const svgs = svgsIn(container);
    expect(svgs).toHaveLength(5);
    for (const svg of svgs) expect(violations(svg)).toEqual([]);
    const [none, animated, on] = svgs.map((s) => s.querySelector('path')!);
    expect(none!.getAttribute('fill')).toBe('none');
    expect(none!.getAttribute('stroke')).toBe('var(--sh-color-icon-line-light)');
    expect(animated!.getAttribute('stroke')).toBe('var(--sh-color-icon-blue)');
    expect(on!.getAttribute('fill')).toBe('var(--sh-color-icon-blue)');
    expect(on!.getAttribute('stroke')).toBe('var(--sh-color-icon-blue-dark)');
  });

  it('소리 토글: 켜짐은 소리 결, 음소거는 빨강 X', () => {
    useAudio.setState({ muted: false });
    const { container, rerender } = render(<AudioToolbar />);
    const button = () => container.querySelector('button.au-mute')!;
    expect(violations(button().querySelector('svg')!)).toEqual([]);
    expect(button().innerHTML).not.toContain('icon-red');
    useAudio.setState({ muted: true });
    rerender(<AudioToolbar />);
    expect(violations(button().querySelector('svg')!)).toEqual([]);
    expect(button().innerHTML).toContain('var(--sh-color-icon-red)');
  });

  it('재생 조작 툴바의 다섯 버튼', () => {
    const { container } = render(<MonitorPanel />);
    const toolbar = container.querySelector('[role="toolbar"][aria-label="재생 조작"]')!;
    const tools = Array.from(toolbar.querySelectorAll('button.sh-tool')).filter((b) => !b.classList.contains('au-mute'));
    expect(tools.map((b) => b.getAttribute('aria-label'))).toEqual(['처음으로', '이전 프레임', '재생', '다음 프레임', '끝으로']);
    for (const b of tools) expect(violations(b.querySelector('svg')!)).toEqual([]);
    expect(tools[2]!.innerHTML).toContain('var(--sh-color-icon-green)');
  });
});
