import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactElement } from 'react';
import { useEditor } from '../../store';
import { formatTimecode } from '../../engine/time';
import { MonitorController } from './controller';
import { setMonitorController, useMonitorOverlays } from './registry';
import { Scrubber } from './Scrubber';
import { PLAYBACK_RATES, useMonitor } from './store';
import { PLAYBACK_QUALITIES, type PlaybackQuality } from './quality';
import { AudioToolbar } from '../audio/AudioToolbar';
import { IC, ICON16, face } from '../../shell/icon-palette';
import './monitor.css';

/**
 * 재생 조작 아이콘(16 격자 두 색 평면 그림, DESIGN.md 7절·4.29). 이동은 파랑(밝은 면 + 진한 윤곽), 재생은 초록.
 * 재생 중 정지 모양은 같은 버튼이라 파랑 막대 두 개, 켜짐은 버튼 면(aria-pressed)이 표시한다.
 */
const ICON: Record<'start' | 'back' | 'play' | 'pause' | 'forward' | 'end', ReactElement> = {
  start: (
    <>
      <rect x="2.5" y="2.5" width="2" height="11" {...face(IC.blueLight, IC.blueDark)} />
      <path d="M13.5 2.5v11L6.5 8z" {...face(IC.blueLight, IC.blueDark)} />
    </>
  ),
  back: (
    <>
      <path d="M9.5 3.5v9L3.5 8z" {...face(IC.blueLight, IC.blueDark)} />
      <rect x="11.5" y="3.5" width="2" height="9" {...face(IC.blueLight, IC.blueDark)} />
    </>
  ),
  play: <path d="M4.5 2.5v11L12.5 8z" {...face(IC.green, IC.greenDark)} />,
  pause: (
    <>
      <rect x="3.5" y="2.5" width="3" height="11" {...face(IC.blueLight, IC.blueDark)} />
      <rect x="9.5" y="2.5" width="3" height="11" {...face(IC.blueLight, IC.blueDark)} />
    </>
  ),
  forward: (
    <>
      <rect x="2.5" y="3.5" width="2" height="9" {...face(IC.blueLight, IC.blueDark)} />
      <path d="M6.5 3.5v9L12.5 8z" {...face(IC.blueLight, IC.blueDark)} />
    </>
  ),
  end: (
    <>
      <path d="M2.5 2.5v11L9.5 8z" {...face(IC.blueLight, IC.blueDark)} />
      <rect x="11.5" y="2.5" width="2" height="11" {...face(IC.blueLight, IC.blueDark)} />
    </>
  ),
};

function Icon({ name }: { name: keyof typeof ICON }) {
  return <svg {...ICON16}>{ICON[name]}</svg>;
}

/**
 * 프로그램 모니터. 캔버스(레터박스, 검정 바탕) + 스크러버 + 이동 툴바 + 배율 선택 + 타임코드.
 * 재생 루프·프레임 요청은 MonitorController 가, 상태는 useMonitor 가 가진다. 플레이헤드 SSOT 는 엔진(store.ts 주석).
 * 단축키(Space, J/K/L, 화살표, Home/End)는 features/shortcuts 의 전역 키맵이 받아 registry 의 컨트롤러를 부른다.
 */
export function MonitorPanel() {
  const bridge = useEditor((s) => s.bridge);
  const sequence = useMonitor((s) => s.sequence);
  const tick = useMonitor((s) => s.tick);
  const playing = useMonitor((s) => s.playing);
  const rate = useMonitor((s) => s.rate);
  const quality = useMonitor((s) => s.quality);
  const preparing = useMonitor((s) => s.preparing);
  const error = useMonitor((s) => s.error);
  const overlays = useMonitorOverlays((s) => s.overlays);

  const controllerRef = useRef<MonitorController | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [box, setBox] = useState({ width: 0, height: 0 });

  useEffect(() => {
    if (!bridge) return;
    const c = new MonitorController(bridge);
    controllerRef.current = c;
    setMonitorController(c);
    c.attachCanvas(canvasRef.current);
    c.start();
    return () => {
      c.dispose();
      if (controllerRef.current === c) controllerRef.current = null;
      setMonitorController(null);
    };
  }, [bridge]);

  // 레터박스: 스테이지 안에서 시퀀스 비율을 지키는 가장 큰 상자
  useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const fit = () => {
      const rect = stage.getBoundingClientRect();
      if (!sequence || rect.width <= 0 || rect.height <= 0) {
        setBox({ width: 0, height: 0 });
        return;
      }
      const aspect = sequence.width / sequence.height;
      let width = rect.width;
      let height = width / aspect;
      if (height > rect.height) {
        height = rect.height;
        width = height * aspect;
      }
      width = Math.floor(width);
      height = Math.floor(height);
      setBox((b) => (b.width === width && b.height === height ? b : { width, height }));
      controllerRef.current?.setViewport(width * (window.devicePixelRatio || 1));
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(stage);
    return () => ro.disconnect();
  }, [sequence]);

  useEffect(() => {
    controllerRef.current?.attachCanvas(sequence ? canvasRef.current : null);
  }, [sequence]);

  const onScrub = useCallback((ratio: number) => {
    const seq = useMonitor.getState().sequence;
    const c = controllerRef.current;
    if (!seq || !c) return;
    c.pause();
    void c.seek(ratio * seq.duration);
  }, []);

  const fps = sequence?.fps ?? 30;
  const current = formatTimecode(tick, fps);
  const total = formatTimecode(sequence?.duration ?? 0, fps);
  const disabled = !sequence;
  // 컨트롤러는 effect 에서 만들어지므로 렌더 시점이 아니라 호출 시점에 읽는다
  const ctl = () => controllerRef.current;

  return (
    <>
      <div ref={stageRef} className="mon-stage" aria-label="프로그램 모니터">
        {sequence ? (
          <canvas ref={canvasRef} className="mon-canvas" width={640} height={360} style={{ width: box.width || undefined, height: box.height || undefined }} />
        ) : (
          <p className="mon-empty">{error ? `엔진 오류: ${error}` : '타임라인이 비어 있습니다. 미디어를 타임라인에 넣으면 여기에 보입니다.'}</p>
        )}
        {sequence ? overlays.map((Overlay, i) => <Overlay key={i} />) : null}
      </div>
      <div className="mon-scrub-row">
        <Scrubber
          value={sequence && sequence.duration > 0 ? tick / sequence.duration : 0}
          disabled={disabled}
          label="재생 위치"
          onScrub={onScrub}
          onStep={(n) => void ctl()?.step(n)}
          onHome={() => void ctl()?.goToStart()}
          onEnd={() => void ctl()?.goToEnd()}
        />
      </div>
      <div className="sh-toolbar mon-transport ve-transport" role="toolbar" aria-label="재생 조작">
        <button type="button" className="sh-tool" title="처음으로 (Home)" aria-label="처음으로" disabled={disabled} onClick={() => void ctl()?.goToStart()}>
          <Icon name="start" />
        </button>
        <button
          type="button"
          className="sh-tool"
          title="이전 프레임 (왼쪽 화살표)"
          aria-label="이전 프레임"
          disabled={disabled}
          onClick={() => void ctl()?.step(-1)}
        >
          <Icon name="back" />
        </button>
        <button
          type="button"
          className="sh-tool"
          title={playing || preparing ? '정지 (Space)' : '재생 (Space)'}
          aria-label={playing || preparing ? '정지' : '재생'}
          aria-pressed={playing || preparing}
          disabled={disabled}
          onClick={() => ctl()?.toggle()}
        >
          <Icon name={playing || preparing ? 'pause' : 'play'} />
        </button>
        <button
          type="button"
          className="sh-tool"
          title="다음 프레임 (오른쪽 화살표)"
          aria-label="다음 프레임"
          disabled={disabled}
          onClick={() => void ctl()?.step(1)}
        >
          <Icon name="forward" />
        </button>
        <button type="button" className="sh-tool" title="끝으로 (End)" aria-label="끝으로" disabled={disabled} onClick={() => void ctl()?.goToEnd()}>
          <Icon name="end" />
        </button>
        <span className="sh-separator" />
        <select
          className="sh-select mon-rate"
          aria-label="재생 배율"
          title="재생 배율 (J 뒤로, K 정지, L 앞으로)"
          disabled={disabled}
          value={String(Math.abs(rate))}
          onChange={(e) => {
            ctl()?.setRate(Number(e.target.value));
            e.currentTarget.blur();
          }}
        >
          {PLAYBACK_RATES.map((r) => (
            <option key={r} value={String(r)}>
              {r}x
            </option>
          ))}
        </select>
        <select
          className="sh-select mon-quality"
          aria-label="재생 화질"
          title="재생 화질: 자동은 재생이 계속 늦을 때만 낮추고 빨라지면 다시 올립니다. 정지하면 언제나 화면 크기에 맞춰 선명하게 그립니다"
          disabled={disabled}
          value={quality}
          onChange={(e) => {
            ctl()?.setQuality(e.target.value as PlaybackQuality);
            e.currentTarget.blur();
          }}
        >
          {PLAYBACK_QUALITIES.map((q) => (
            <option key={q.id} value={q.id}>
              {q.label}
            </option>
          ))}
        </select>
        <AudioToolbar />
        <span className="sh-separator" />
        {preparing ? (
          <span className="mon-preparing" role="status" data-testid="mon-preparing">
            준비 중
          </span>
        ) : null}
        <span className="sh-tnum mon-timecode" aria-live="off">
          <b data-testid="mon-current">{current}</b> / <span data-testid="mon-total">{total}</span>
        </span>
      </div>
    </>
  );
}
