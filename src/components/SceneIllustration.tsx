import React, { useState } from 'react';
import { Compass } from 'lucide-react';
import { MbtiPersona } from '../types/seniorJob';

interface HeroSceneProps {
  className?: string;
}

export const HeroEditorialIllustration: React.FC<HeroSceneProps> = ({
  className = '',
}) => {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      className={`relative overflow-hidden rounded-2xl bg-[#EEF2F0] border border-[#DCE3DF] ${className}`}
    >
      {!imgError ? (
        <img
          src="/src/assets/images/hero_senior_real_photo_1795754553660.jpg"
          alt="햇살 가득한 동네 공방과 카페에서 환하게 웃으며 함께 식물을 가꾸고 일하는 시니어들의 모습"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover block"
        />
      ) : (
        <div className="w-full h-full min-h-[300px] flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#EEF3F0] to-[#E2EBE6] text-[#1F3A34]">
          <Compass className="w-10 h-10 text-[#0F6B5D] mb-3" />
          <p className="font-display font-bold text-lg">
            내 삶의 리듬과 성향에 맞는 시니어 일자리
          </p>
          <p className="text-sm text-[#475565] mt-1">
            햇살 가득한 현장에서 활기찬 내일을 함께하세요
          </p>
        </div>
      )}
    </div>
  );
};

interface PersonaIllustrationProps {
  theme: MbtiPersona['sceneTheme'];
  code: string;
}

export const PersonaSceneIllustration: React.FC<PersonaIllustrationProps> = ({
  theme,
  code,
}) => {
  const configs = {
    community: {
      bg: '#EDF5F2',
      border: '#CFE3DC',
      accent: '#0F6B5D',
      secondary: '#D97706',
      label: '사람과 온기를 나누는 소통 현장',
    },
    craft: {
      bg: '#F4F1EA',
      border: '#E2DCCE',
      accent: '#9A5B25',
      secondary: '#0F6B5D',
      label: '손끝 기술과 성실함이 빛나는 현장',
    },
    culture: {
      bg: '#EFF3F7',
      border: '#D4DFEB',
      accent: '#1E4E79',
      secondary: '#0F6B5D',
      label: '경륜과 이야기를 전하는 안내 현장',
    },
    desk: {
      bg: '#F0F2F6',
      border: '#D6DCE6',
      accent: '#2B3E5A',
      secondary: '#0F6B5D',
      label: '체계와 정확함으로 신뢰를 쌓는 현장',
    },
  };

  const c = configs[theme];

  return (
    <div
      className="relative rounded-xl border overflow-hidden flex flex-col justify-between p-5"
      style={{ backgroundColor: c.bg, borderColor: c.border }}
    >
      <div className="flex items-center justify-between">
        <span className="font-mono-num text-xs font-semibold tracking-wider text-[#475569]">
          TYPE · {code}
        </span>
        <span className="text-xs font-medium text-[#475569]">{c.label}</span>
      </div>

      <svg
        viewBox="0 0 280 140"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-36 my-2"
        aria-hidden="true"
      >
        <circle cx="140" cy="70" r="54" fill="#FFFFFF" opacity="0.8" />
        <circle
          cx="140"
          cy="70"
          r="54"
          stroke={c.accent}
          strokeWidth="1.5"
          strokeDasharray="4 4"
          opacity="0.4"
        />
        {theme === 'community' && (
          <>
            <circle cx="114" cy="58" r="14" fill={c.accent} opacity="0.2" />
            <circle cx="114" cy="54" r="9" fill={c.accent} />
            <path d="M96 92 C96 74, 132 74, 132 92" fill={c.accent} />
            <circle cx="166" cy="58" r="14" fill={c.secondary} opacity="0.2" />
            <circle cx="166" cy="54" r="9" fill={c.secondary} />
            <path d="M148 92 C148 74, 184 74, 184 92" fill={c.secondary} />
            <path
              d="M132 46 Q140 36 148 46"
              stroke={c.accent}
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </>
        )}
        {theme === 'craft' && (
          <>
            <rect x="92" y="84" width="96" height="12" rx="3" fill={c.accent} />
            <rect x="108" y="54" width="28" height="30" rx="3" fill={c.secondary} opacity="0.85" />
            <path
              d="M152 84 L152 46 L168 46 L168 84"
              stroke={c.accent}
              strokeWidth="3"
              fill="#FFFFFF"
            />
            <circle cx="160" cy="60" r="4" fill={c.secondary} />
          </>
        )}
        {theme === 'culture' && (
          <>
            <path d="M88 92 L192 92" stroke={c.accent} strokeWidth="3" strokeLinecap="round" />
            <path d="M96 54 L140 34 L184 54 Z" fill={c.accent} />
            <rect x="108" y="54" width="8" height="38" fill={c.secondary} />
            <rect x="136" y="54" width="8" height="38" fill={c.secondary} />
            <rect x="164" y="54" width="8" height="38" fill={c.secondary} />
          </>
        )}
        {theme === 'desk' && (
          <>
            <rect x="96" y="42" width="88" height="60" rx="4" fill="#FFFFFF" stroke={c.accent} strokeWidth="2" />
            <line x1="112" y1="58" x2="168" y2="58" stroke={c.accent} strokeWidth="3" strokeLinecap="round" />
            <line x1="112" y1="72" x2="156" y2="72" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="112" y1="84" x2="144" y2="84" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="166" cy="84" r="9" fill={c.secondary} />
            <path d="M162 84 L165 87 L171 81" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
          </>
        )}
      </svg>

      <div className="text-xs text-[#475569] leading-relaxed">
        천안시시니어클럽 맞춤 성향 진단 결과
      </div>
    </div>
  );
};

const JOB_PHOTO_MAP: Record<string, { src: string; alt: string }> = {
  job_cheonan_child_safety: {
    src: '/src/assets/images/cheonan_job_public_1795755843191.jpg',
    alt: '초등학교 앞 횡단보도에서 아이들의 등하교를 안전하게 지도하는 아동안전돌봄이 시니어 활동가',
  },
  job_cheonan_school_care: {
    src: '/src/assets/images/job_korean_meal_pizza_1795756045624.jpg',
    alt: '학교 급식실과 식사 공간에서 위생적으로 배식과 돌봄을 돕는 학교가꿈이·급식돌봄이 시니어',
  },
  job_cheonan_childcare: {
    src: '/src/assets/images/cheonan_job_public_1795755843191.jpg',
    alt: '어린이집 등·하원과 보육 활동을 다정하게 돕는 어린이집돌봄이 시니어',
  },
  job_cheonan_gas_safety: {
    src: '/src/assets/images/job_security_shuttle_1795756046520.jpg',
    alt: '안전 점검표를 들고 주거·시설 가스 안전 상태를 살피는 가스안전관리원 시니어',
  },
  job_cheonan_shuttle: {
    src: '/src/assets/images/cheonan_job_public_1795755843191.jpg',
    alt: '어린이와 어르신의 승하차 및 통학·통원 이동 안전을 돕는 승하차보호원 시니어',
  },
  job_cheonan_cafe_namsan: {
    src: '/src/assets/images/cheonan_namsan_bom_cafe_clean_1795757027159.jpg',
    alt: '실버카페 남산의봄 카운터에서 환하게 웃으며 라떼와 음료를 건네는 시니어 바리스타 모습',
  },
  job_cheonan_cafe_byulmurri: {
    src: '/src/assets/images/cheonan_independence_hall_1795756919132.jpg',
    alt: '천안 독립기념관 겨레의집 광장 앞에서 음료와 베이커리를 들고 환하게 웃으며 방문객을 맞이하는 카페 별무리 시니어 운영원',
  },
  job_cheonan_camellia: {
    src: '/src/assets/images/job_footspa_camellia_1795756045512.jpg',
    alt: '힐링 족욕카페 까멜리아에서 따뜻한 한방차와 편백 족욕 휴식을 안내하는 시니어 매니저',
  },
  job_cheonan_gs25: {
    src: '/src/assets/images/job_gs25_store_1795756043999.jpg',
    alt: 'GS25 시니어동행편의점 계산대에서 환한 미소로 손님을 응대하는 시니어 운영원',
  },
  job_cheonan_hodu: {
    src: '/src/assets/images/cheonan_job_craft_1795755844627.jpg',
    alt: '너두나두 호두과자 작업장에서 정성껏 호두과자를 굽고 포장하는 시니어 모습',
  },
  job_cheonan_gogibapsang: {
    src: '/src/assets/images/job_korean_meal_pizza_1795756045624.jpg',
    alt: '고기밥상·밥상피자 매장에서 위생적으로 정성껏 한 끼 음식을 준비하는 시니어 모습',
  },
  job_cheonan_craft_studio: {
    src: '/src/assets/images/job_craft_sewing_1795756046052.jpg',
    alt: '별꽃공작소 공방에서 천연 소품과 패브릭 파우치·선물 상자를 정성껏 제작하는 시니어',
  },
  job_cheonan_urban_farmer: {
    src: '/src/assets/images/job_urban_garden_real_1795756042597.jpg',
    alt: '햇살 아래 야외 텃밭에서 상추와 채소에 물을 주며 가꾸는 도시농부 시니어 모습',
  },
  job_cheonan_eco: {
    src: '/src/assets/images/job_eco_recycling_1795756043677.jpg',
    alt: '에코천안 자원순환 현장에서 우유팩과 재활용품을 씻어 가지런히 분리배출하는 시니어',
  },
  job_cheonan_village_love: {
    src: '/src/assets/images/job_park_street_care_1795756044594.jpg',
    alt: '활동 조끼를 입고 동네 공원과 산책로를 쾌적하게 가꾸는 마을사랑 시니어 모습',
  },
  job_cheonan_clean: {
    src: '/src/assets/images/job_park_street_care_1795756044594.jpg',
    alt: '공공·상가 공용 공간과 주변 환경을 깔끔하게 정돈하는 시니어 환경관리원 모습',
  },
  job_cheonan_finance: {
    src: '/src/assets/images/job_hospital_kiosk_1795756044575.jpg',
    alt: '무인단말기와 창구 앞에서 금융·민원 절차를 친절히 안내하는 시니어금융서비스지원단',
  },
  job_cheonan_library: {
    src: '/src/assets/images/cheonan_job_desk_1795755843062.jpg',
    alt: '도서관 서가를 정리하고 대출·반납을 안내하는 도서관서포터즈 시니어',
  },
  job_cheonan_public_service: {
    src: '/src/assets/images/cheonan_job_desk_1795755843062.jpg',
    alt: '공공기관 안내 데스크에서 민원 서류 안내를 돕는 시니어공공서비스지원단',
  },
  job_cheonan_medical: {
    src: '/src/assets/images/job_hospital_kiosk_1795756044575.jpg',
    alt: '공공의료기관 무인접수기 앞에서 어르신 환자의 진료 접수를 친절히 돕는 시니어 서포터즈',
  },
  job_cheonan_disabled_manager: {
    src: '/src/assets/images/cheonan_disabled_activity_manager_1795757099915.jpg',
    alt: '복지센터 활동실에서 발달장애인 이용자들과 나란히 앉아 교구·만들기 프로그램을 따뜻하게 돕는 시니어 활동매니저 모습',
  },
  job_cheonan_namsan_care: {
    src: '/src/assets/images/cheonan_namsan_center_care_1795757212832.jpg',
    alt: '어르신일자리복지센터 로비에서 방문 어르신을 반갑게 맞이하며 층별 이용을 안내하는 남산센터돌봄이 시니어',
  },
  job_cheonan_instructor: {
    src: '/src/assets/images/cheonan_job_desk_1795755843062.jpg',
    alt: '교육·상담 공간에서 지혜와 경험을 나누며 강의하는 시니어 강사·컨설턴트',
  },
  job_cheonan_security: {
    src: '/src/assets/images/job_security_shuttle_1795756046520.jpg',
    alt: '단정한 근무복 차림으로 단지 시설과 안전을 꼼꼼히 점검하는 시니어 경비·시설관리원',
  },
};

export const JobPhotoCard: React.FC<{ jobId: string; title: string }> = ({
  jobId,
  title,
}) => {
  const [failed, setFailed] = useState(false);
  const photo = JOB_PHOTO_MAP[jobId] ?? {
    src: '/src/assets/images/cheonan_job_desk_1795755843062.jpg',
    alt: `${title} 활동 현장 모습`,
  };

  return (
    <div className="relative overflow-hidden rounded-xl bg-[#EEF2F0] border border-[#E2E6EE] aspect-[16/10] mb-4">
      {!failed ? (
        <img
          src={photo.src}
          alt={photo.alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setFailed(true)}
          className="w-full h-full object-cover block"
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-[#F1F5F3] text-[#475569]">
          <Compass className="w-6 h-6 text-[#0F6B5D] mb-1.5" />
          <span className="text-xs font-medium">{title}</span>
        </div>
      )}
    </div>
  );
};

