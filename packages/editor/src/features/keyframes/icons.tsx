import { IC, ICON16, face, stroke } from '../../shell/icon-palette';

/**
 * 키프레임 아이콘(16 격자 두 색 평면 그림, DESIGN.md 7절·4.22). 마름모는 키프레임, 삼각형 + 작은 마름모는 이전·다음 키프레임.
 * 도구 버튼(`.sh-tool svg`)이 16 으로 그리므로 16 격자에 그린다(12 격자를 16 으로 늘리면 흐려진다). 유니코드 기호를 쓰지 않는다.
 */

const DIAMOND = 'M8 2.5L13.5 8L8 13.5L2.5 8z';

/**
 * 키프레임 토글의 마름모. 애니메이션 없음 = 회색 빈 마름모, 애니메이션 중 = 파랑 빈 마름모,
 * 플레이헤드가 키프레임 위(`filled`) = 파랑 면 + 진한 윤곽(타임라인 클립 마커와 같은 파랑 계열).
 */
export function DiamondIcon({ filled, animated = false }: { filled: boolean; animated?: boolean }) {
  const look = filled ? face(IC.blue, IC.blueDark) : stroke(animated ? IC.blue : IC.lineLight);
  return (
    <svg className="kf-diamond" {...ICON16}>
      <path d={DIAMOND} {...look} />
    </svg>
  );
}

/** 이전(-1)·다음(1) 키프레임으로: 가는 쪽을 가리키는 파랑 삼각형 + 그 반대편의 작은 마름모 */
export function KeyframeNavIcon({ direction }: { direction: -1 | 1 }) {
  return (
    <svg {...ICON16}>
      {direction < 0 ? (
        <>
          <path d="M6.5 4.5v7L2.5 8z" {...face(IC.blueLight, IC.blueDark)} />
          <path d="M11 4.5L14.5 8L11 11.5L7.5 8z" {...face(IC.blue, IC.blueDark)} />
        </>
      ) : (
        <>
          <path d="M5 4.5L8.5 8L5 11.5L1.5 8z" {...face(IC.blue, IC.blueDark)} />
          <path d="M9.5 4.5v7L13.5 8z" {...face(IC.blueLight, IC.blueDark)} />
        </>
      )}
    </svg>
  );
}
