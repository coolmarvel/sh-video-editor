import { useEffect } from 'react';
import { useEditor } from '../../store';
import { AudioPlayer } from './playback';
import { useAudio, type AudioStats } from './store';
import { IC, ICON16, face, stroke } from '../../shell/icon-palette';
import './audio.css';

/** 스피커(16 격자 두 색 평면 그림, DESIGN.md 7절·4.20): 청록 몸통 + 소리 결 두 줄, 음소거면 결 대신 빨간 X */
const SPEAKER = 'M1.5 5.5h3l4-3v11l-4-3h-3z';

function SpeakerIcon({ muted }: { muted: boolean }) {
  return (
    <svg {...ICON16}>
      <path d={SPEAKER} {...face(IC.tealLight, IC.tealDark)} />
      <path d="M4.5 5.5v5" {...stroke(IC.tealDark)} />
      {muted ? (
        <path d="M10.5 5.5l4 5M14.5 5.5l-4 5" {...stroke(IC.red, 1.5)} strokeLinecap="round" />
      ) : (
        <path d="M10.5 6a2.5 2.5 0 0 1 0 4M12 3.5a5 5 0 0 1 0 9" {...stroke(IC.teal, 1.5)} strokeLinecap="round" />
      )}
    </svg>
  );
}

/**
 * 모니터 툴바의 오디오 부분: 음소거 토글 + 마스터 볼륨. 같이 마운트되는 재생기(AudioPlayer)가 모니터 재생을 따라
 * 엔진 믹스를 낸다. 모니터 패널은 이 컴포넌트 한 줄만 안다.
 */
export function AudioToolbar() {
  const bridge = useEditor((s) => s.bridge);
  const muted = useAudio((s) => s.muted);
  const volume = useAudio((s) => s.volume);
  const toggleMuted = useAudio((s) => s.toggleMuted);
  const setVolume = useAudio((s) => s.setVolume);

  useEffect(() => {
    if (!bridge) return;
    const player = new AudioPlayer(bridge);
    player.attach();
    // QA 용: Playwright 가 소리 대신 노드 그래프 상태(컨텍스트·블록·드리프트)를 읽는다
    const w = window as unknown as { shAudio?: { stats(): AudioStats; position(): number | null } };
    w.shAudio = { stats: () => useAudio.getState().stats, position: () => player.position() };
    return () => {
      player.dispose();
      delete w.shAudio;
    };
  }, [bridge]);

  return (
    <>
      <span className="sh-separator" />
      <button
        type="button"
        className="sh-tool au-mute"
        title={muted ? '소리 켜기 (M)' : '소리 끄기 (M)'}
        aria-label={muted ? '소리 켜기' : '소리 끄기'}
        aria-pressed={muted}
        onClick={toggleMuted}
      >
        <SpeakerIcon muted={muted} />
      </button>
      <input
        type="range"
        className="au-volume"
        aria-label="마스터 볼륨"
        title={`마스터 볼륨 ${Math.round(volume * 100)}%`}
        min={0}
        max={100}
        step={1}
        value={Math.round(volume * 100)}
        disabled={muted}
        onChange={(e) => setVolume(Number(e.target.value) / 100)}
      />
    </>
  );
}
