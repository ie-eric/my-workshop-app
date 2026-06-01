'use client';
import { useState } from 'react';

function ClaudeBot({ smiling }) {
  return (
    <svg width="64" height="72" viewBox="0 0 64 72" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="32" y1="2" x2="32" y2="14" stroke="var(--blue)" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="32" cy="4" r="4" fill="var(--blue)" />
      <rect x="6" y="12" width="52" height="52" rx="3" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.5" />
      <rect x="2" y="26" width="6" height="12" rx="2" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.5" />
      <rect x="56" y="26" width="6" height="12" rx="2" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.5" />
      {smiling ? (
        <>
          <path d="M18 32 Q23 26 28 32" stroke="var(--blue)" strokeWidth="2" strokeLinecap="round" fill="none" />
          <path d="M36 32 Q41 26 46 32" stroke="var(--blue)" strokeWidth="2" strokeLinecap="round" fill="none" />
          <path d="M20 48 Q32 58 44 48" stroke="var(--blue)" strokeWidth="2" strokeLinecap="round" fill="none" />
          <circle cx="18" cy="44" r="5" fill="var(--blue)" opacity="0.1" />
          <circle cx="46" cy="44" r="5" fill="var(--blue)" opacity="0.1" />
        </>
      ) : (
        <>
          <circle cx="23" cy="32" r="4" fill="var(--blue)" opacity="0.7" />
          <circle cx="41" cy="32" r="4" fill="var(--blue)" opacity="0.7" />
          <path d="M24 48 Q32 48 40 48" stroke="var(--border)" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </>
      )}
    </svg>
  );
}

export default function Home() {
  const [smiling, setSmiling] = useState(false);

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh' }}>

      {/* Header */}
      <header style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
        background: 'rgba(247, 246, 242, 0.92)', backdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--border-subtle)',
      }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 32px', display: 'flex', alignItems: 'center', gap: 16, height: 64 }}>
          <svg width="18" height="18" viewBox="0 0 691 691" fill="none" style={{ color: 'var(--blue)', flexShrink: 0 }}>
            <path fill="currentColor" d="M345.5 0C154.8 0 0 154.8 0 345.5S154.8 691 345.5 691 691 536.2 691 345.5 536.2 0 345.5 0zm0 120c123.9 0 225.5 101.6 225.5 225.5S469.4 571 345.5 571 120 469.4 120 345.5 221.6 120 345.5 120z"/>
          </svg>
          <div style={{ width: 1, height: 20, background: 'var(--border)' }} />
          <span style={{
            fontFamily: 'var(--font-inter)', fontSize: 11, letterSpacing: '0.14em',
            textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: 500,
          }}>
            Claude Code Workshop
          </span>
        </div>
      </header>

      {/* Hero */}
      <section style={{ paddingTop: 160, paddingBottom: 100, paddingLeft: 32, paddingRight: 32, position: 'relative', overflow: 'hidden' }}>
        {/* Subtle blue glow */}
        <div style={{
          position: 'absolute', top: '10%', right: '-5%', width: 560, height: 560,
          background: 'radial-gradient(circle, rgba(27,154,214,0.10) 0%, transparent 68%)',
          pointerEvents: 'none',
        }} />

        <div style={{ maxWidth: 900, margin: '0 auto' }}>

          {/* Eyebrow label */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 32 }}>
            <div style={{ width: 28, height: 1, background: 'var(--border)' }} />
            <span style={{
              fontFamily: 'var(--font-inter)', fontSize: 11, letterSpacing: '0.16em',
              textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: 500,
            }}>
              Claude Onboarding Workshop App
            </span>
          </div>

          {/* Main heading */}
          <h1 style={{
            fontFamily: 'var(--font-cormorant)', fontWeight: 300, lineHeight: 1,
            letterSpacing: '-0.025em', marginBottom: 40,
            fontSize: 'clamp(56px, 10vw, 120px)',
            color: 'var(--text)',
          }}>
            Thank you,{' '}
            <em style={{ color: 'var(--blue)', fontStyle: 'italic' }}>Tony!</em>
          </h1>

          {/* Subtitle */}
          <p style={{
            fontFamily: 'var(--font-inter)', fontSize: 16, fontWeight: 300,
            lineHeight: 1.75, color: 'var(--text-secondary)', maxWidth: 540, marginBottom: 48,
          }}>
            Your work on the <strong style={{ fontWeight: 500, color: 'var(--text)' }}>Claude Code Onboarding Workshop App</strong> is
            helping people get up and running with AI faster and more confidently than ever.
          </p>

          {/* Divider line */}
          <div style={{ height: 1, background: 'linear-gradient(to right, var(--blue), transparent 60%)', marginBottom: 48 }} />

          {/* Buttons */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 10,
              fontFamily: 'var(--font-inter)', fontSize: 12, fontWeight: 500,
              letterSpacing: '0.09em', textTransform: 'uppercase',
              color: '#fff', background: 'var(--blue)', padding: '14px 28px',
              cursor: 'default',
            }}>
              You're amazing →
            </div>

            {/* Claude agrees button */}
            <div style={{ position: 'relative' }}>
              {/* Bot popup */}
              <div style={{
                position: 'absolute', bottom: '100%', left: '50%',
                transform: `translateX(-50%) translateY(${smiling ? '-8px' : '4px'})`,
                opacity: smiling ? 1 : 0,
                transition: 'opacity 0.25s ease, transform 0.25s ease',
                display: 'flex', flexDirection: 'column', alignItems: 'center',
                pointerEvents: 'none', marginBottom: 8,
              }}>
                <ClaudeBot smiling={smiling} />
                <div style={{
                  fontFamily: 'var(--font-inter)', fontSize: 10, fontWeight: 500,
                  letterSpacing: '0.1em', textTransform: 'uppercase',
                  color: '#fff', background: 'var(--blue)', padding: '4px 10px',
                  marginTop: 6, whiteSpace: 'nowrap',
                }}>
                  Confirmed ✓
                </div>
                <div style={{ width: 0, height: 0, borderLeft: '5px solid transparent', borderRight: '5px solid transparent', borderTop: '5px solid var(--blue)' }} />
              </div>

              <button
                onMouseEnter={() => setSmiling(true)}
                onMouseLeave={() => setSmiling(false)}
                onClick={() => setSmiling(s => !s)}
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: 10,
                  fontFamily: 'var(--font-inter)', fontSize: 12, fontWeight: 500,
                  letterSpacing: '0.09em', textTransform: 'uppercase',
                  color: 'var(--blue)', border: '1px solid var(--border)',
                  background: 'none', padding: '14px 28px', cursor: 'pointer',
                  transition: 'border-color 0.2s, background 0.2s',
                }}
                onMouseOver={e => { e.currentTarget.style.borderColor = 'var(--blue)'; e.currentTarget.style.background = 'rgba(27,154,214,0.04)'; }}
                onMouseOut={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.background = 'none'; }}
              >
                <span style={{ display: 'inline-block', transform: smiling ? 'rotate(-10deg) scale(1.2)' : 'none', transition: 'transform 0.25s ease' }}>
                  🤖
                </span>
                Claude agrees
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* What Tony built */}
      <section style={{ background: 'var(--bg)', borderTop: '1px solid var(--border)', padding: '80px 32px' }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>

          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 48 }}>
            <div style={{ width: 28, height: 1, background: 'var(--border)' }} />
            <span style={{
              fontFamily: 'var(--font-inter)', fontSize: 11, letterSpacing: '0.16em',
              textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: 500,
            }}>
              Why it matters
            </span>
          </div>

          {[
            { num: '01', title: 'Fast Onboarding', body: 'Gets people productive with Claude Code from day one, skipping the confusion that usually comes with new tools.' },
            { num: '02', title: 'Real Knowledge', body: 'Practical, hands-on learning — not just slides. Built by someone who actually understands the workflow.' },
            { num: '03', title: 'Built for People', body: 'Thoughtfully designed so anyone — technical or not — can follow along and feel confident.' },
          ].map(({ num, title, body }, i, arr) => (
            <div key={num} style={{
              display: 'grid', gridTemplateColumns: '56px 1fr', gap: 32,
              paddingTop: 36, paddingBottom: 36,
              borderTop: '1px solid var(--border)',
              ...(i === arr.length - 1 ? { borderBottom: '1px solid var(--border)' } : {}),
            }}>
              <span style={{
                fontFamily: 'var(--font-inter)', fontSize: 11, fontWeight: 500,
                letterSpacing: '0.08em', textTransform: 'uppercase',
                color: 'var(--blue)', paddingTop: 3,
              }}>
                {num}
              </span>
              <div>
                <p style={{ fontFamily: 'var(--font-inter)', fontSize: 16, fontWeight: 500, color: 'var(--text)', marginBottom: 8 }}>{title}</p>
                <p style={{ fontFamily: 'var(--font-inter)', fontSize: 14, fontWeight: 300, lineHeight: 1.8, color: 'var(--text-secondary)' }}>{body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Quote */}
      <section style={{ padding: '80px 32px' }}>
        <div style={{ maxWidth: 700, margin: '0 auto' }}>
          <div style={{ borderLeft: '3px solid var(--blue)', background: 'rgba(27,154,214,0.04)', padding: '24px 28px' }}>
            <p style={{
              fontFamily: 'var(--font-cormorant)', fontSize: 'clamp(22px, 3vw, 32px)',
              fontWeight: 300, fontStyle: 'italic', lineHeight: 1.5,
              color: 'var(--text)', marginBottom: 16,
            }}>
              "Great tools are built by people who care. Tony cares."
            </p>
            <p style={{ fontFamily: 'var(--font-inter)', fontSize: 11, fontWeight: 500, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
              — Everyone who attended the workshop
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ borderTop: '1px solid var(--border-subtle)', padding: '24px 32px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', display: 'flex', alignItems: 'center', gap: 16 }}>
          <span style={{ fontFamily: 'var(--font-inter)', fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: 300 }}>
            Made with Claude Code · Next.js · Tailwind CSS
          </span>
        </div>
      </footer>

    </div>
  );
}
