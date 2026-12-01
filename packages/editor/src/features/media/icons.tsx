import { IC, ICON16, face, stroke } from '../../shell/icon-palette';

/**
 * 미디어 트리 유형 아이콘(16 격자 두 색 평면 그림, DESIGN.md 7절·4.28). 썸네일 전까지의 1차 표시이자 그림이 없는 항목의 표시.
 * 색은 그림에 들어 있다(`shell/icon-palette.ts`): 영상 파랑 필름, 소리 청록 음표, 사진 하늘·초록 풍경, 편집본 보라 클립 두 줄
 * (보라 = 구조), 그 밖은 흰 종이.
 */
function MovieIcon() {
  return (
    <svg {...ICON16}>
      <rect x="1.5" y="2.5" width="13" height="12" {...face(IC.blue, IC.blueDark)} />
      <rect x="5" y="3" width="6" height="11" fill={IC.blueLight} />
      <path d="M4.5 3v11M11.5 3v11M5 8.5h6" {...stroke(IC.blueDark)} />
      <path d="M2 4.5h2M2 6.5h2M2 8.5h2M2 10.5h2M2 12.5h2M12 4.5h2M12 6.5h2M12 8.5h2M12 10.5h2M12 12.5h2" {...stroke(IC.paper)} />
    </svg>
  );
}
function AudioIcon() {
  return (
    <svg {...ICON16}>
      <rect x="5.5" y="2.5" width="9" height="3" {...face(IC.teal, IC.tealDark)} />
      <path d="M5.5 6v4M14.5 6v4" {...stroke(IC.teal)} />
      <rect x="1.5" y="10.5" width="4" height="3" {...face(IC.teal, IC.tealDark)} />
      <rect x="10.5" y="10.5" width="4" height="3" {...face(IC.teal, IC.tealDark)} />
    </svg>
  );
}
function StillIcon() {
  return (
    <svg {...ICON16}>
      <rect x="2" y="3" width="12" height="10" fill={IC.blueLight} />
      <path d="M2 13v-1l4-4 3 3 2-2 3 3v1z" fill={IC.green} />
      <path d="M2 12l4-4 3 3 2-2 3 3" {...stroke(IC.greenDark)} />
      <rect x="10" y="5" width="2" height="2" fill={IC.yellow} />
      <rect x="1.5" y="2.5" width="13" height="11" {...stroke(IC.line)} />
    </svg>
  );
}
function SequenceIcon() {
  return (
    <svg {...ICON16}>
      <rect x="1.5" y="3.5" width="9" height="4" {...face(IC.purpleLight, IC.purpleDark)} />
      <rect x="5.5" y="9.5" width="9" height="4" {...face(IC.purple, IC.purpleDark)} />
    </svg>
  );
}
function OtherIcon() {
  return (
    <svg {...ICON16}>
      <path d="M3.5 1.5h6l3 3v10h-9z" {...face(IC.paper, IC.line)} />
      <path d="M9.5 1.5v3h3" {...face(IC.paperShade, IC.line)} />
      <path d="M5 7.5h6M5 9.5h6M5 11.5h4" {...stroke(IC.lineLight)} />
    </svg>
  );
}

export function TypeIcon({ type }: { type: string }) {
  if (type === 'Movie' || type === 'Synthetic' || type === 'Image Sequence' || type === 'Subclip') return <MovieIcon />;
  if (type === 'Audio') return <AudioIcon />;
  if (type === 'Still Image' || type === 'Graphic') return <StillIcon />;
  if (/Sequence|Merged Clip|Adjustment Layer/.test(type)) return <SequenceIcon />;
  return <OtherIcon />;
}
