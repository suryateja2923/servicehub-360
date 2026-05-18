# Design Brief — ServiceHub 360

**Tone & Purpose**: Professional marketplace connecting customers with verified service professionals. Trust, reliability, and clarity drive every decision.

**Color Palette**
| Token | OKLCH | Purpose |
|-------|-------|----------|
| Primary (Teal) | 0.58 0.14 240 | Marketplace trust, primary actions |
| Accent (Warm) | 0.68 0.17 44 | Secondary CTAs, highlights |
| Success | 0.65 0.18 142 | Approvals, confirmations |
| Destructive | 0.6 0.22 22 | Rejections, cancellations |
| Neutral (Light) | 0.99/0.93/0.9 | Backgrounds, cards, borders |

**Typography**
- Display/Body: General Sans (clean, professional, highly legible)
- Mono: Geist Mono (labels, codes, form assistive text)
- Scale: 12px/14px/16px/18px/20px/24px/32px

**Structural Zones**
| Zone | Styling | Purpose |
|------|---------|----------|
| Header | bg-card, border-b-border | Logo, nav, role switcher |
| Main | bg-background | Content, cards, forms |
| Card | bg-card, shadow-sm, rounded-lg | Service cards, booking forms |
| Input | bg-input, border-border | Form fields, validation ring |
| Footer | bg-muted, border-t-border | Company info, links |

**Elevation & Shadow**: Minimal — cards use `shadow-sm` (1px 2px), no glow or blur.

**Spacing & Rhythm**: 8px base. Tight form density. Cards use 1.5rem padding. Section gaps 2–3rem.

**Component Patterns**
- Buttons: Primary (teal bg, white text), secondary (outline), destructive (red)
- Forms: Full-width inputs, clear labels, inline validation, green success checkmarks
- Cards: Service, provider, booking — all use consistent card elevation
- Badges: Role pills (customer/provider/admin), status badges (pending/approved/active)

**Motion**: Smooth transitions (0.3s cubic-bezier) on all interactive states. No animations on page load.

**Differentiation by Portal**
- **Customer**: Warm, inviting. Service discovery emphasis. Card-heavy grid layout.
- **Provider**: Professional, utilitarian. Form-heavy for registration and quotes. Dashboard focus.
- **Admin**: Utility-first. Table-heavy, approval queue prominent. Minimal decoration.

**Constraints**: No gradients, no bouncy animations, high contrast on all actionable elements. Success green, destructive red, warnings orange.
