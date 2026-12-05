'use client'

import Image from 'next/image'
import type { CSSProperties, ReactNode } from 'react'
import { Lang } from '@/types'

const GITHUB_URL = 'https://github.com/felipecezar01'
const LINKEDIN_URL = 'https://www.linkedin.com/in/felipecezarcruz/'

type L = { pt: string; en: string }

const t = {
  pt: {
    roleSw: 'Desenvolvedor Fullstack',
    roleDs: 'Especialista em Dados',
    bio: 'Precisa de um site, um app, uma automação, um fluxo de trabalho reestruturado ou uma análise de dados? Eu construo a solução sob medida para a sua necessidade, pessoal ou do seu negócio.',
    location: 'Ceará, Brasil',
    cv: 'Baixar currículo',
    projects: 'Projetos',
    education: 'Educação',
    ongoing: 'em curso',
  },
  en: {
    roleSw: 'Fullstack Developer',
    roleDs: 'Data Specialist',
    bio: 'Need a website, an app, an automation, a redesigned workflow or a data analysis? I build the solution around what you actually need, for you or for your business.',
    location: 'Ceará, Brazil',
    cv: 'Download résumé',
    projects: 'Projects',
    education: 'Education',
    ongoing: 'ongoing',
  },
}

/* Tempos informados pelo Felipe: processo todo ~10 h/semana antes, ~30 min/semana depois (52 semanas: 520 h → 26 h). */
const nutrir = {
  client: { pt: 'M. Dias Branco · 2026', en: 'M. Dias Branco · 2026' },
  title: 'Nutrir o Amanhã',
  award: { pt: '1º lugar · hackathon', en: '1st place · hackathon' },
  desc: {
    pt: 'Mapeei e reorganizei todo o processo de pedidos de doação do programa de combate à fome da empresa. Hoje cada pedido é registrado, acompanhado e auditável do início ao fim: a equipe tem controle total da demanda, e o retorno do cliente foi excelente.',
    en: "I mapped and rebuilt the whole donation-request process of the company's hunger-relief program. Every request is now logged, tracked and auditable end to end: the team has full control of its demand, and the client's feedback was excellent.",
  },
  pillars: [
    { pt: 'processo mapeado', en: 'mapped process' },
    { pt: 'fluxo orquestrado', en: 'orchestrated flow' },
    { pt: 'cada etapa auditável', en: 'every step auditable' },
    { pt: '100% gerenciável', en: '100% manageable' },
  ],
  tools: {
    pt: 'Usei as ferramentas que a empresa já tinha. Não eram minha especialidade, mas me adaptei rápido para entregar a solução mais confortável para o cliente.',
    en: "I built it on the tools the company already had. They weren't my specialty, but I adapted fast to deliver what was most comfortable for the client.",
  },
  results: [
    { value: { pt: 'instantâneo', en: 'instant' }, label: { pt: '1º retorno ao solicitante (antes, 5 a 7 dias úteis)', en: 'first reply to requesters (was 5 to 7 business days)' } },
    { value: { pt: '30 min', en: '30 min' }, label: { pt: 'por semana para tocar todo o processo (antes, 10 h)', en: 'a week to run the whole process (was 10 h)' } },
    { value: { pt: '494 h', en: '494 h' }, label: { pt: 'por ano devolvidas à equipe', en: 'a year given back to the team' } },
  ],
}

/* em ordem cronológica: o fluxo vai do primeiro curso ao atual */
const education: { title: L; school: string; period: string; color: string; ongoing: boolean }[] = [
  { title: { pt: 'Tecnólogo em Análise e Desenvolvimento de Sistemas', en: 'Technologist in Systems Analysis & Development' }, school: 'Unifametro', period: '2021 – 2024', color: 'var(--blue)', ongoing: false },
  { title: { pt: 'Bacharelado em Sistemas de Informação', en: "Bachelor's in Information Systems" }, school: 'Unifametro', period: '2021 – 2025', color: 'var(--red)', ongoing: false },
  { title: { pt: 'MBA em Ciência de Dados', en: 'MBA in Data Science' }, school: 'Unifor', period: '2026 – 2027', color: 'var(--green)', ongoing: true },
]

/* ── pieces ── */

function CardHead({ index, title }: { index: string; title: string }) {
  return (
    <header className="bento-head">
      <span className="bento-index">{index}</span>
      <h2 className="bento-title">{title}</h2>
      <span className="bento-rule" aria-hidden="true" />
    </header>
  )
}

function Card({ id, area, i, className = '', children }: { id?: string; area: string; i: number; className?: string; children: ReactNode }) {
  return (
    <section id={id} className={`bento-card ${className}`} style={{ gridArea: area, '--i': i } as CSSProperties}>
      {children}
    </section>
  )
}

const GithubIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
  </svg>
)

const LinkedinIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
)

const PinIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="M12 21s-7-6.1-7-11.5a7 7 0 0 1 14 0C19 14.9 12 21 12 21z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </svg>
)

/* ── page ── */

export default function HomeBento({ lang }: { lang: Lang }) {
  const tx = t[lang]

  return (
    <div className="bento-shell">
      <div className="bento-grid">

        {/* PERFIL */}
        <Card id="sobre" area="profile" i={0} className="bento-profile">
          <div className="profile-photo">
            <Image
              src="/felipe.png"
              alt="Felipe Cezar"
              fill
              priority
              sizes="(max-width: 720px) 100vw, (max-width: 1180px) 240px, 400px"
              style={{ objectFit: 'cover', objectPosition: '50% 22%' }}
            />
          </div>

          <h1 className="profile-name">Felipe Cezar</h1>

          <div className="profile-roles">
            <span className="role-chip" style={{ '--c': 'var(--red)' } as CSSProperties}>{tx.roleSw}</span>
            <span className="role-chip" style={{ '--c': 'var(--green)' } as CSSProperties}>{tx.roleDs}</span>
          </div>

          <p className="profile-bio">{tx.bio}</p>

          <div className="profile-meta">
            <PinIcon /> {tx.location}
          </div>

          <div className="profile-actions">
            <a href="/curriculo-felipe.pdf" download className="btn-primary">
              <span aria-hidden="true">↓</span> {tx.cv}
            </a>
            <a href={GITHUB_URL} target="_blank" rel="noreferrer" className="btn-icon" aria-label="GitHub" title="GitHub">
              <GithubIcon />
            </a>
            <a href={LINKEDIN_URL} target="_blank" rel="noreferrer" className="btn-icon" aria-label="LinkedIn" title="LinkedIn">
              <LinkedinIcon />
            </a>
          </div>
        </Card>

        {/* PROJETOS */}
        <Card id="projetos" area="case" i={1} className="bento-case">
          <CardHead index="01" title={tx.projects} />

          <article className="proj">
            <div className="proj-cover">
              <Image src="/case/nutrir-trigo.png" alt="" aria-hidden="true" width={619} height={331} className="proj-wheat" />
              <div className="proj-logos">
                <Image src="/case/mdb-white.png" alt="M. Dias Branco" width={330} height={122} />
                <span className="proj-logos-x" aria-hidden="true">×</span>
                <span className="proj-logo-unifor">
                  <Image src="/case/unifor.png" alt="" aria-hidden="true" width={499} height={543} />
                  Unifor
                </span>
              </div>
            </div>

            <div className="proj-body">
              <div className="proj-meta">
                <span>{nutrir.client[lang]}</span>
                <span className="proj-award">{nutrir.award[lang]}</span>
              </div>
              <h3 className="proj-title">{nutrir.title}</h3>
              <p className="proj-text">{nutrir.desc[lang]}</p>
              <ul className="proj-pillars">
                {nutrir.pillars.map(p => <li key={p.pt}>{p[lang]}</li>)}
              </ul>
              <p className="proj-text proj-text-soft">{nutrir.tools[lang]}</p>
              <dl className="proj-results">
                {nutrir.results.map(r => (
                  <div key={r.label.pt} className="proj-result">
                    <dt>{r.value[lang]}</dt>
                    <dd>{r.label[lang]}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </article>
        </Card>

        {/* EDUCAÇÃO — fluxo do primeiro curso ao atual */}
        <Card id="educacao" area="education" i={2}>
          <CardHead index="02" title={tx.education} />
          <ol className="edu-flow">
            {education.map(item => (
              <li key={item.title.pt} className={`edu-step${item.ongoing ? ' is-current' : ''}`} style={{ '--c': item.color } as CSSProperties}>
                <span className="edu-node" aria-hidden="true" />
                <div className="edu-content">
                  <span className="edu-period">
                    {item.period}
                    {item.ongoing && <span className="edu-ongoing">{tx.ongoing}</span>}
                  </span>
                  <span className="edu-title">{item.title[lang]}</span>
                  <span className="edu-school">{item.school}</span>
                </div>
              </li>
            ))}
          </ol>
        </Card>

      </div>
    </div>
  )
}
