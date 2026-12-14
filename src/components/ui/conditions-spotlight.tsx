import React, { useState, useRef, useEffect, useMemo } from 'react';
import {
  ArrowRight,
  Cloud,
  Activity,
  RefreshCw,
  ShieldAlert,
  Sun,
  Brain,
  Sparkles,
  HeartHandshake,
} from 'lucide-react';
import { GlowCard } from './spotlight-card';
import { CardFan, type FanItem } from './card-fan';

interface CareItem {
  id: string;
  title: string;
  sub: string;
  img: string;
  fallback: string;
  alt: string;
  caption: string;
}

const CARE_ITEMS: CareItem[] = [
  {
    id: 'in-clinic',
    title: 'Private in-clinic care',
    sub: 'Monday to Saturday, 10:00 am to 5:00 pm at JP Nagar 4th Phase',
    img: 'https://www.tulasihealthcare.com/lp/psychiatrist-in-bangalore/images/consult%20room.jpeg',
    fallback: './assets/img/care-consultation.webp',
    alt: 'Consultation Room at Tulasi Healthcare JP Nagar',
    caption:
      'Private In-Clinic OPD — Detailed assessment, diagnosis, medication, review, and follow up with Dr. Anu Yadav at JP Nagar 4th Phase.',
  },
  {
    id: 'mood-anxiety',
    title: 'Assessment, therapy & medication',
    sub: 'Progress plan leading to therapy, medication, or a mixture of both',
    img: 'https://www.tulasihealthcare.com/lp/psychiatrist-in-bangalore/images/waiting.jpeg',
    fallback: './assets/img/care-calm-sleep.webp',
    alt: 'Waiting Area at Tulasi Healthcare JP Nagar',
    caption:
      'Personalised Care Plans — Every consultation starts with a detailed history in a private setting before building an agreeable plan.',
  },
  {
    id: 'online',
    title: 'Online consultations',
    sub: 'Clinic or online — choose what suits your schedule',
    img: './assets/img/care-online.webp',
    fallback: './assets/img/care-online.jpg',
    alt: 'Private home desk prepared for an online psychiatric consultation',
    caption:
      'Online Consultation Available — Choose the online consultation option in the appointment form and our team will connect with you.',
  },
  {
    id: 'families',
    title: 'All age groups & family concerns',
    sub: 'Support for adults, children, adolescents, and family members',
    img: 'https://www.tulasihealthcare.com/lp/psychiatrist-in-bangalore/images/entrance1.jpeg',
    fallback: './assets/img/care-family.webp',
    alt: 'Entrance of Tulasi Healthcare JP Nagar clinic',
    caption:
      'All Age Groups & Families — Dr. Anu Yadav supports individuals, children, adolescents, and family concerns with strict confidentiality.',
  },
];

const CONDITIONS = [
  {
    code: '01',
    note: 'Anxiety & stress',
    title: 'Anxiety and stress',
    department: 'General Adult Psychiatry OPD',
    pathway: 'Assessment · Therapy / Medication',
    desc: 'Consulting a psychiatric doctor for anxiety and stress can include concerns from symptoms like persistent worry, restless behaviour, stress from work and burnout from different life situations.',
    Icon: Activity,
    gradient: 'linear-gradient(155deg, #1E3A8A 0%, #10245C 58%, #0B173D 100%)',
    glow: 'rgba(96, 165, 250, 0.42)',
    accent: '#93C5FD',
  },
  {
    code: '02',
    note: 'Depression care',
    title: 'Depression',
    department: 'Mood Disorders Clinic',
    pathway: 'Diagnosis · Personalised Care Plan',
    desc: 'Most people search for a psychiatrist near me to find a reason for their low mood and loss of interest in life. This can indicate depression and other related comorbid conditions. It can also cause changes in their sleep and appetite.',
    Icon: Cloud,
    gradient: 'linear-gradient(155deg, #312E81 0%, #1E1B5E 58%, #101038 100%)',
    glow: 'rgba(165, 180, 252, 0.4)',
    accent: '#C7D2FE',
  },
  {
    code: '03',
    note: 'OCD specialty',
    title: 'OCD',
    department: 'OCD & Anxiety Specialty',
    pathway: 'Clinical Assessment · Therapy & Medication',
    desc: 'If you are experiencing repetitive behaviours and unwanted thoughts, consulting with a top psychiatrist in Bangalore can help. OCD can render your daily life very difficult to manage.',
    Icon: RefreshCw,
    gradient: 'linear-gradient(155deg, #155E75 0%, #113D5B 58%, #0B2038 100%)',
    glow: 'rgba(103, 232, 249, 0.36)',
    accent: '#A5F3FC',
  },
  {
    code: '04',
    note: 'Panic & phobias',
    title: 'Panic and phobias',
    department: 'Anxiety & Panic Care',
    pathway: 'Evaluation · Targeted Treatment',
    desc: 'Due to sudden shifts in life, people can experience panic and fear which can turn into phobia as well. People avoid certain situations and spaces when they experience phobias.',
    Icon: ShieldAlert,
    gradient: 'linear-gradient(155deg, #3B2878 0%, #241954 58%, #130E33 100%)',
    glow: 'rgba(192, 132, 252, 0.38)',
    accent: '#DDD6FE',
  },
  {
    code: '05',
    note: 'Bipolar & mood',
    title: 'Bipolar and mood disorder',
    department: 'Mood Stabilisation OPD',
    pathway: 'Detailed History · Medication Review',
    desc: 'It can be described as a sudden and marked shift in mood. This affects their energy and activity levels to a point that it is very specific and markedly differentiable.',
    Icon: Sun,
    gradient: 'linear-gradient(155deg, #1E40AF 0%, #1B2A6B 58%, #0F1742 100%)',
    glow: 'rgba(251, 191, 36, 0.32)',
    accent: '#FDE68A',
  },
  {
    code: '06',
    note: 'Psychosis care',
    title: 'Psychosis and schizophrenia',
    department: 'Severe Mental Health Care',
    pathway: 'Psychiatric Diagnosis · Structured Follow-up',
    desc: 'When a person experiences unusual thoughts and beliefs, experiences perceptions which don’t exist like hearing voices, and confused thinking- it can indicate psychosis and schizophrenia. Connecting with psychiatrist doctors can help you understand the situation correctly.',
    Icon: Brain,
    gradient: 'linear-gradient(155deg, #1F3A68 0%, #15254A 58%, #0C152E 100%)',
    glow: 'rgba(129, 140, 248, 0.42)',
    accent: '#BFDBFE',
  },
  {
    code: '07',
    note: 'Child & adolescent',
    title: 'Child and adolescent',
    department: 'Child & Adolescent Psychiatry',
    pathway: 'In-Person Assessment · Family Guidance',
    desc: 'Child and adolescent issues include ADHD, autism, behaviour, learning, and exam related problems. To resolve these, you can search for a child psychiatrist near me.',
    Icon: Sparkles,
    gradient: 'linear-gradient(155deg, #1D4D6B 0%, #123350 58%, #0A1D33 100%)',
    glow: 'rgba(110, 231, 183, 0.34)',
    accent: '#A7F3D0',
  },
  {
    code: '08',
    note: 'Pregnancy & birth',
    title: 'Pregnancy and after birth',
    department: 'Perinatal & Postpartum Care',
    pathway: 'Safe Assessment · Supportive Care Plan',
    desc: 'We deal with conditions like postpartum depression, anxiety and depression during pregnancy and other concerns related to it.',
    Icon: HeartHandshake,
    gradient: 'linear-gradient(155deg, #432C7A 0%, #271C59 58%, #151036 100%)',
    glow: 'rgba(244, 114, 182, 0.34)',
    accent: '#FBCFE8',
  },
];

const ROYAL_CARD_STYLE = {
  '--backdrop': '#FFFFFF',
  '--backup-border': '#D8E1EE',
  '--radius': '16',
  '--border': '2',
  '--size': '260',
  '--saturation': '82',
  '--lightness': '48',
  '--bg-spot-opacity': '0.13',
  '--border-spot-opacity': '0.95',
  '--border-light-opacity': '0.65',
  '--border-brightness': '1.25',
  '--outer': '0.45',
} as React.CSSProperties;

export function ConditionsSpotlightSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeConditionIdx, setActiveConditionIdx] = useState(0);
  const [fading, setFading] = useState(false);
  const [stageItem, setStageItem] = useState<CareItem>(CARE_ITEMS[0]);
  const [imgSrc, setImgSrc] = useState(CARE_ITEMS[0].img);
  const timerRef = useRef<number | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const fanItems = useMemo<FanItem[]>(
    () =>
      CONDITIONS.map(({ code, note, title, department, pathway, Icon, gradient, glow, accent }) => ({
        id: `concern-${code}`,
        note,
        label: title,
        content: (
          <div
            className="go-conditions-fan-card"
            style={{ background: gradient }}
          >
            <div
              className="go-conditions-fan-card__glow"
              style={{
                background: `radial-gradient(circle at 78% 18%, ${glow}, transparent 62%)`,
              }}
              aria-hidden="true"
            />
            <div className="go-conditions-fan-card__top">
              <span className="go-conditions-fan-card__code">{code}</span>
              <span
                className="go-conditions-fan-card__icon"
                style={{ color: accent }}
                aria-hidden="true"
              >
                <Icon size={20} strokeWidth={1.8} />
              </span>
            </div>

            <div className="go-conditions-fan-card__body">
              <span
                className="go-conditions-fan-card__dept"
                style={{ color: accent }}
              >
                {department}
              </span>
              <h3 className="go-conditions-fan-card__title">{title}</h3>
              <p className="go-conditions-fan-card__pathway">{pathway}</p>
            </div>
          </div>
        ),
      })),
    []
  );

  const activeCondition = CONDITIONS[activeConditionIdx] ?? CONDITIONS[0];

  const selectCare = (idx: number) => {
    if (idx === activeIndex) return;
    setActiveIndex(idx);
    const next = CARE_ITEMS[idx];
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setFading(true);
    timerRef.current = window.setTimeout(() => {
      setStageItem(next);
      setImgSrc(next.img);
      setFading(false);
    }, 110);
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const canHover =
    typeof window !== 'undefined' && window.matchMedia('(hover: hover)').matches;

  return (
    <div className="container">
      {/* Outpatient Care split list + sticky stage */}
      <div className="go-services__layout">
        <div className="go-services__copy">
          <p className="go-eyebrow">outpatient care</p>
          <h2 id="services-heading" className="go-display-title">
            Healing is personal, so is our care.
          </h2>

          <div
            className="go-service-cards"
            id="care-service-list"
            role="tablist"
            aria-label="Outpatient care approaches"
          >
            {CARE_ITEMS.map((item, idx) => {
              const active = idx === activeIndex;
              return (
                <GlowCard
                  key={item.id}
                  customSize
                  glowColor="blue"
                  style={
                    active
                      ? ({
                          ...ROYAL_CARD_STYLE,
                          '--backdrop': '#EDF3FC',
                          '--backup-border': '#1C3C8C',
                        } as React.CSSProperties)
                      : ROYAL_CARD_STYLE
                  }
                  className={`go-glow-box go-service-glow ${active ? 'is-active' : ''}`}
                >
                  <button
                    ref={(el) => {
                      tabRefs.current[idx] = el;
                    }}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={`go-service-row go-service-row--card ${active ? 'is-active' : ''}`}
                    onClick={() => selectCare(idx)}
                    onFocus={() => selectCare(idx)}
                    onMouseEnter={() => {
                      if (canHover) selectCare(idx);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
                        e.preventDefault();
                        const nextIdx =
                          (idx + (e.key === 'ArrowDown' ? 1 : CARE_ITEMS.length - 1)) %
                          CARE_ITEMS.length;
                        tabRefs.current[nextIdx]?.focus();
                        selectCare(nextIdx);
                      }
                    }}
                  >
                    <img
                      className="go-service-row__thumb"
                      src={item.img}
                      onError={(e) => {
                        const t = e.currentTarget;
                        if (t.src !== item.fallback) t.src = item.fallback;
                      }}
                      alt=""
                      width={132}
                      height={88}
                      loading="lazy"
                      aria-hidden="true"
                    />
                    <span className="go-service-row__text">
                      <span className="go-service-row__title">{item.title}</span>
                      <span className="go-service-row__sub">{item.sub}</span>
                    </span>
                    <ArrowRight
                      size={20}
                      strokeWidth={1.75}
                      className="go-service-row__arrow"
                      aria-hidden="true"
                    />
                  </button>
                </GlowCard>
              );
            })}
          </div>
        </div>

        <div className="go-services__visual">
          <GlowCard
            customSize
            glowColor="blue"
            style={{
              ...ROYAL_CARD_STYLE,
              '--radius': '20',
              '--size': '300',
            } as React.CSSProperties}
            className="go-glow-box go-services__frame-card"
          >
            <figure className="go-services__frame">
              <img
                id="care-stage-img"
                className={fading ? 'is-fading' : ''}
                src={imgSrc}
                onError={() => {
                  if (imgSrc !== stageItem.fallback) setImgSrc(stageItem.fallback);
                }}
                alt={stageItem.alt}
                width={960}
                height={720}
                loading="lazy"
                decoding="async"
              />
              <figcaption id="care-stage-caption">{stageItem.caption}</figcaption>
            </figure>
          </GlowCard>
        </div>
      </div>

      {/* Full-bleed Interactive CardFan Deck for the 8 Concerns We Treat */}
      <div className="go-conditions">
        <div className="go-conditions__head">
          <div>
            <p className="go-eyebrow go-eyebrow--light">clinical departments &amp; concerns</p>
            <h2 className="go-display-title go-display-title--light go-conditions__title">
              Concerns we treat at our best psychiatrist Hospital in Bangalore
            </h2>
          </div>
          <p className="go-conditions__note">
            Each care plan that we look into starts with a basic progress plan – assessment leading
            to therapy, medication, or mixture of both.
          </p>
        </div>

        <div className="container go-conditions__fan-container">
          <CardFan
            items={fanItems}
            initialIndex={0}
            autoplay={true}
            interval={4200}
            watermark={false}
            showLikes={false}
            showDots={true}
            background="plain"
            onChange={(idx) => setActiveConditionIdx(idx)}
            className="go-conditions-fan dark"
          />

          <div
            className="go-conditions-detail"
            role="region"
            aria-live="polite"
            aria-label={`Selected concern: ${activeCondition.title}`}
          >
            <div>
              <div className="go-conditions-detail__meta">
                <span className="go-conditions-detail__counter">
                  {activeCondition.code} / 0{CONDITIONS.length}
                </span>
                <span className="go-conditions-detail__dept">{activeCondition.department}</span>
              </div>
              <h3 className="go-conditions-detail__title">{activeCondition.title}</h3>
              <p className="go-conditions-detail__desc">{activeCondition.desc}</p>
            </div>

            <div className="go-conditions-detail__actions">
              <span className="go-conditions-detail__pathway">{activeCondition.pathway}</span>
              <a href="#book" className="go-conditions-detail__cta">
                Book OPD
                <ArrowRight size={15} strokeWidth={2.1} aria-hidden="true" />
              </a>
              <p className="go-conditions-detail__hint">
                Drag, click any card, or use arrow keys to explore all 8 concerns
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
