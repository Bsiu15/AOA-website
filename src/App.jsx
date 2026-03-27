import { useEffect, useState } from 'react'
import {
  NavLink,
  Outlet,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from 'react-router-dom'

const navigation = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Coaching', to: '/coaching' },
  { label: 'Contact', to: '/contact' },
]

const heroSlides = [
  {
    title: 'Strength that fits a demanding life.',
    theme: 'slide-one',
    videoSrc: '/media/img-6592.mov',
  },
  {
    title: 'Mobility, longevity, and a body that keeps up.',
    theme: 'slide-two',
    videoSrc: '/media/img-6594.mov',
  },
  {
    title: 'Ability over aesthetics, every single time.',
    theme: 'slide-three',
    videoSrc: '/media/img-6593.mov',
  },
  {
    title: 'Training that supports work, travel, and energy.',
    theme: 'slide-four',
    videoSrc: '/media/img-5466.mov',
  },
  {
    title: 'Consistency looks different when life is full.',
    theme: 'slide-five',
    videoSrc: '/media/img-6470.mov',
  },
  {
    title: 'A capable body is the goal.',
    theme: 'slide-six',
  },
]

const brandStoryPoints = [
  {
    title: 'The weight room is not the final destination.',
    body: 'AOA treats training as preparation for life outside the gym. The goal is to build a body that can ski, run, swim, travel well, recover better, and stay physically expressive for years.',
  },
  {
    title: 'This is high-level performance training for everyday life.',
    body: 'The process borrows the standards of performance coaching, but applies them to real people and real lives. The focus is movement quality, resilience, and strength that actually transfers.',
  },
  {
    title: 'Physical expression is the point.',
    body: 'Whether that means playing with grandkids, getting back to sports, moving with confidence outdoors, or simply having more capacity in everyday life, AOA is built to support that expression.',
  },
]

const coachingBenefits = [
  'A premium coaching process shaped around a full schedule',
  'Functional strength that supports daily life and long-term health',
  'Smarter programming for injuries, joint issues, and PT considerations',
  'Less stiffness, better mobility, and more confidence moving',
  'Accountability that helps busy adults stay consistent',
]

const coachingProcess = [
  {
    step: '01',
    title: 'Understand the baseline',
    body: 'Goals, movement quality, injury history, weekly rhythm, and what training needs to support outside the gym.',
  },
  {
    step: '02',
    title: 'Build around real life',
    body: 'Programming is shaped around function, recovery, work travel, recreation, and the physical realities of a busy week.',
  },
  {
    step: '03',
    title: 'Adjust as life changes',
    body: 'Coaching stays hands-on so training can adapt when soreness, setbacks, schedule shifts, or progress change the plan.',
  },
]

const coachingCards = [
  {
    title: 'Built around real life',
    body: 'The plan has to work when life includes long workdays, golf, hiking, travel, family commitments, recreation, and everything else that fills an adult schedule.',
  },
  {
    title: 'Function over vanity',
    body: 'AOA prioritizes useful strength, better movement, and a body that feels more capable carrying, recovering, playing, and staying active for decades.',
  },
  {
    title: 'Injuries are part of the plan',
    body: 'Old injuries, PT history, stiffness, and limitations are not treated like side notes. Coaching adjusts around them so progress stays realistic.',
  },
  {
    title: 'Progress without burnout',
    body: 'The goal is a steady, sustainable process that keeps training alive through busy seasons instead of swinging between extremes.',
  },
]

const faqItems = [
  {
    question: 'Who is AOA Strength really for?',
    answer:
      'AOA is built for adults who want coaching that improves strength, mobility, and consistency without making fitness their whole identity.',
  },
  {
    question: 'What makes the approach different?',
    answer:
      'The focus is ability over aesthetics. Training is built around useful strength, better movement, sustainable routines, and long-term function.',
  },
  {
    question: 'What happens after I book a consultation?',
    answer:
      'The consultation is the first step to clarify schedule, goals, and fit. This MVP uses a local booking flow, but the structure is ready for a live scheduler later.',
  },
]

const testimonialStorageKey = 'aoa-testimonials'

const defaultTestimonials = [
  {
    id: 'testimonial-1',
    quote:
      'I felt stronger, moved better, and finally had a plan that worked with my schedule instead of against it.',
    author: 'Client Name',
    detail: 'Executive',
  },
  {
    id: 'testimonial-2',
    quote:
      'The approach was practical, thoughtful, and adjusted around old injuries instead of pretending they did not exist.',
    author: 'Client Name',
    detail: 'Business Owner',
  },
  {
    id: 'testimonial-3',
    quote:
      'This was the first time coaching felt sustainable. I was not chasing extremes. I was building something I could keep.',
    author: 'Client Name',
    detail: 'Working Parent',
  },
]

const bookingDays = [
  {
    day: 'Monday',
    date: 'Apr 1',
    times: ['7:30 AM', '12:15 PM', '5:45 PM'],
  },
  {
    day: 'Wednesday',
    date: 'Apr 3',
    times: ['8:00 AM', '1:00 PM', '6:15 PM'],
  },
  {
    day: 'Friday',
    date: 'Apr 5',
    times: ['7:00 AM', '11:30 AM', '4:30 PM'],
  },
]

function ScrollToTop() {
  const location = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [location.pathname])

  return null
}

function getStoredTestimonials() {
  if (typeof window === 'undefined') return defaultTestimonials

  try {
    const raw = window.localStorage.getItem(testimonialStorageKey)
    if (!raw) return defaultTestimonials

    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed) || parsed.length === 0) return defaultTestimonials

    return parsed
  } catch {
    return defaultTestimonials
  }
}

function useTestimonials() {
  const [testimonials, setTestimonials] = useState(() => getStoredTestimonials())

  useEffect(() => {
    if (typeof window === 'undefined') return
    window.localStorage.setItem(testimonialStorageKey, JSON.stringify(testimonials))
  }, [testimonials])

  return [testimonials, setTestimonials]
}

function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route element={<SiteLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/coaching" element={<CoachingPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/admin" element={<AdminPage />} />
        </Route>
      </Routes>
    </>
  )
}

function SiteLayout() {
  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="site-frame header-frame">
          <NavLink to="/" className="brand-lockup">
            <img
              className="brand-mark-image"
              src="https://play-lh.googleusercontent.com/cKv_-pvVUwlpbiHTdcKh_DGnn3mQx6ospLyCMbszJkah3nalBP_3nmoO6tvlsbL92mAt=w240-h480-rw"
              alt="AOA Strength app icon"
            />
            <div className="brand-copy">
              <p className="brand-mark">AOA</p>
              <p className="brand-note brand-note-primary">Ability Over Aesthetics</p>
            </div>
          </NavLink>

          <nav className="site-nav" aria-label="Primary navigation">
            {navigation.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  isActive ? 'nav-link nav-link-active' : 'nav-link'
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <ConsultationButton className="button button-link button-compact">
            Book
          </ConsultationButton>
        </div>
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="site-frame footer-frame">
          <div>
            <p className="eyebrow eyebrow-tight">AOA Strength</p>
            <p className="footer-copy">
              Coaching for adults who want strength, mobility, and consistency that
              supports the rest of life.
            </p>
          </div>
          <div className="footer-links">
            <a href="https://www.instagram.com/aoa_strength/" target="_blank" rel="noreferrer">
              Instagram
            </a>
            <a
              href="https://play.google.com/store/apps/details?hl=en&id=com.trainerize.aoastrength"
              target="_blank"
              rel="noreferrer"
            >
              App Presence
            </a>
            <NavLink to="/admin">Admin</NavLink>
          </div>
        </div>
      </footer>
    </div>
  )
}

function HomePage() {
  const [testimonials] = useTestimonials()

  return (
    <>
      <HeroSection />

      <section className="section editorial-intro">
        <div className="site-frame">
          <div className="section-copy section-copy-centered editorial-intro-copy editorial-width">
            <p className="eyebrow">Intro</p>
            <h2>Ability over aesthetics.</h2>
            <p>
              Strength and mobility coaching designed to make the body feel more
              capable, more durable, and easier to trust in the middle of real life.
            </p>
            <ConsultationButton className="button button-link">
              Book Consultation
            </ConsultationButton>
          </div>
        </div>
      </section>

      <section className="section story-gallery-shell">
        <div className="site-frame editorial-width">
          <div className="story-gallery">
            <img
              className="story-gallery-image story-gallery-image-large"
              src="/media/story-editorial-01.svg"
              alt="Editorial fitness image representing founder-led strength coaching"
            />
            <div className="story-gallery-stack">
              <img
                className="story-gallery-image story-gallery-image-small"
                src="/media/story-editorial-02.svg"
                alt="Editorial training image representing mobility and structured coaching"
              />
              <img
                className="story-gallery-image story-gallery-image-small"
                src="/media/story-editorial-03.svg"
                alt="Editorial training image representing strength that supports daily life"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section section-story">
        <div className="site-frame">
          <div className="section-copy section-copy-centered story-intro editorial-width">
            <p className="eyebrow">Story</p>
            <h2>AOA uses high-level performance training to support everyday life.</h2>
            <p>
              The point of training is not to get better at being in the gym. It is
              to build a body that can carry real life with more confidence, range,
              power, and freedom.
            </p>
          </div>
          <div className="story-flow editorial-width">
            {brandStoryPoints.map((item, index) => (
              <article key={item.title} className="story-step">
                <div className="story-step-index">
                  <span>{String(index + 1).padStart(2, '0')}</span>
                </div>
                <div className="story-step-copy">
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section testimonials-section">
        <div className="site-frame editorial-width">
          <div className="section-copy section-copy-centered testimonials-intro">
            <p className="eyebrow">Testimonials</p>
            <h2>Proof from clients who wanted something more sustainable than hype.</h2>
          </div>
          <div className="testimonials-grid">
            {testimonials.map((item) => (
              <article key={item.id} className="testimonial-card">
                <p className="testimonial-quote">“{item.quote}”</p>
                <div className="testimonial-meta">
                  <p className="testimonial-author">{item.author}</p>
                  {item.detail ? <p className="testimonial-detail">{item.detail}</p> : null}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-bridge">
        <div className="site-frame">
          <div className="bridge-panel bridge-panel-centered editorial-width">
            <p className="eyebrow">Next Step</p>
            <h2>Clear process. Calm guidance. A stronger body that keeps up.</h2>
            <p>
              Book a consultation to see how the coaching would fit your schedule,
              goals, and current limitations.
            </p>
            <ConsultationButton className="button button-link">
              Start Here
            </ConsultationButton>
          </div>
        </div>
      </section>

      <section className="section section-faq">
        <div className="site-frame centered-stack">
          <div className="section-copy section-copy-centered editorial-width">
            <p className="eyebrow">FAQ</p>
            <h2>Simple answers for the questions people usually ask first.</h2>
          </div>
          <div className="faq-list editorial-width">
            {faqItems.map((item) => (
              <details key={item.question} className="faq-item">
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

function HeroSection() {
  const [activeGroup, setActiveGroup] = useState(0)
  const [unmutedVideos, setUnmutedVideos] = useState({})
  const [videoRatios, setVideoRatios] = useState({})
  const heroGroups = [heroSlides.slice(0, 2), heroSlides.slice(2, 4), heroSlides.slice(4, 6)]

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveGroup((current) => (current + 1) % heroGroups.length)
    }, 14400)

    return () => window.clearInterval(timer)
  }, [heroGroups.length])

  const visibleSlides = heroGroups[activeGroup]
  const visibleRatioSum = visibleSlides.reduce((sum, slide) => {
    if (!slide.videoSrc) return sum + 0.7
    return sum + (videoRatios[slide.videoSrc] ?? 0.7)
  }, 0)

  function toggleVideoAudio(videoSrc) {
    setUnmutedVideos((current) => ({
      ...current,
      [videoSrc]: !current[videoSrc],
    }))
  }

  function handleVideoMetadata(videoSrc, rotateVertical, event) {
    const { videoWidth, videoHeight } = event.currentTarget
    if (!videoWidth || !videoHeight) return

    const ratio = rotateVertical ? videoHeight / videoWidth : videoWidth / videoHeight

    setVideoRatios((current) => {
      if (current[videoSrc] === ratio) return current
      return { ...current, [videoSrc]: ratio }
    })
  }

  return (
    <section className="hero-shell">
      <div className="hero-mosaic" style={{ '--group-ratio-sum': visibleRatioSum }}>
        {visibleSlides.map((slide) => (
          <article
            key={slide.title}
            className={`hero-panel ${slide.videoSrc ? 'hero-panel-video' : ''} ${slide.theme}`}
            style={
              slide.videoSrc && videoRatios[slide.videoSrc]
                ? { '--panel-ratio': videoRatios[slide.videoSrc] }
                : undefined
            }
          >
            {slide.videoSrc ? (
              <video
                className={
                  slide.rotateVertical ? 'hero-video hero-video-rotated' : 'hero-video'
                }
                src={slide.videoSrc}
                autoPlay
                muted={!unmutedVideos[slide.videoSrc]}
                loop
                playsInline
                onLoadedMetadata={(event) =>
                  handleVideoMetadata(slide.videoSrc, slide.rotateVertical, event)
                }
              />
            ) : null}
            <div className="hero-overlay">
              <p className="hero-slide-eyebrow">AOA Strength</p>
              <h1>{slide.title}</h1>
            </div>
            {slide.videoSrc ? (
              <button
                type="button"
                className="hero-audio-toggle"
                onClick={() => toggleVideoAudio(slide.videoSrc)}
                aria-label={unmutedVideos[slide.videoSrc] ? 'Mute video' : 'Unmute video'}
              >
                {unmutedVideos[slide.videoSrc] ? <SpeakerOnIcon /> : <SpeakerOffIcon />}
              </button>
            ) : null}
          </article>
        ))}
      </div>
      <div className="site-frame hero-carousel-indicator" aria-label="Hero carousel status">
        {heroGroups.map((_, index) => (
          <span
            key={index}
            className={activeGroup === index ? 'hero-dot hero-dot-active' : 'hero-dot'}
          />
        ))}
      </div>
    </section>
  )
}

function AboutPage() {
  return (
    <div className="page-shell">
      <section className="page-intro">
        <div className="site-frame editorial-width">
          <div className="founder-image-placeholder founder-image-placeholder-editorial">
            <img
              className="founder-image"
              src="/media/founder-photo.jpg"
              alt="Founder of AOA Strength"
            />
            <div className="founder-image-overlay founder-image-overlay-editorial">
              <p className="hero-slide-eyebrow">Founder Portrait</p>
            </div>
          </div>
          <div className="founder-hero-copy founder-hero-copy-centered about-intro-copy">
            <p className="eyebrow">About AOA</p>
            <h1>A founder-led coaching brand built from movement, performance, and years inside the work.</h1>
            <p>
              AOA Strength is positioned as the product of collegiate coaching,
              jiu-jitsu, and a lifelong relationship with training that values
              durability as much as performance.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-story-detail">
        <div className="site-frame founder-story-flow founder-story-flow-centered editorial-width">
          <article className="editorial-card">
            <p className="eyebrow">The Founder Story</p>
            <h2>Built from years of coaching, competition, and a deep respect for what training should actually do for people.</h2>
            <p>
              The founder of AOA Strength is framed here as someone who has spent a
              lifetime around movement and performance. He developed his eye for
              coaching through years of hands-on experience, learning how bodies adapt,
              where people break down, and what it really takes to help someone improve
              without losing themselves in the process.
            </p>
          </article>

          <article className="editorial-card">
            <p className="eyebrow">Collegiate Coaching</p>
            <h2>Years in a collegiate environment shaped the standard.</h2>
            <p>
              Coaching at the collegiate level gave him a front-row seat to high
              performance, accountability, and structured development. It taught him
              how to coach with intention, how to read effort and adaptation over time,
              and how to build systems that support progress instead of relying on hype.
            </p>
          </article>

          <article className="editorial-card">
            <p className="eyebrow">Jiu-Jitsu</p>
            <h2>Jiu-jitsu reinforced the value of movement quality, durability, and control.</h2>
            <p>
              Being deeply involved in jiu-jitsu adds another layer to the brand story.
              It reflects a training philosophy built around leverage, positioning,
              resilience, and the ability to stay calm under pressure.
            </p>
          </article>

          <article className="editorial-card">
            <p className="eyebrow">Lifelong Fitness</p>
            <h2>AOA comes from someone who has treated fitness as a lifelong practice, not a short-term phase.</h2>
            <p>
              The brand should communicate that this is not trend-chasing. The founder
              is presented as someone who has lived in this world for years,
              continuously learning, refining, and staying close to the fundamentals.
            </p>
          </article>
        </div>
      </section>
    </div>
  )
}

function CoachingPage() {
  return (
    <div className="page-shell">
      <section className="page-intro">
        <div className="site-frame editorial-width coaching-intro section-copy-centered">
          <p className="eyebrow">Coaching</p>
          <h1 className="coaching-title">Train for real life.</h1>
          <p>
            Coaching that respects real schedules, real bodies, and the kind of life
            where strength needs to transfer well beyond the gym.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="site-frame editorial-width">
          <div className="process-rail">
            {coachingProcess.map((item) => (
              <article key={item.step} className="process-step">
                <p className="process-step-number">{item.step}</p>
                <h2>{item.title}</h2>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="site-frame editorial-width">
          <div className="coaching-editorial-grid">
            <div className="coaching-editorial-copy">
              <p className="eyebrow">Why It Works</p>
              <h2 className="section-title-compact">
                The value is in how the coaching adapts, not how loud it looks on paper.
              </h2>
              <p>
                AOA is built for bodies that need intelligent programming, not random
                punishment. That means taking injuries seriously, adjusting for PT
                history, and building strength in a way that actually stays usable.
              </p>
            </div>
            <div className="benefit-list-card benefit-list-card-centered">
              <ul className="benefit-list">
                {coachingBenefits.map((benefit) => (
                  <li key={benefit}>{benefit}</li>
                ))}
              </ul>
              <ConsultationButton className="button button-link">
                Book Consultation
              </ConsultationButton>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="site-frame editorial-width">
          <div className="coaching-card-grid coaching-card-grid-editorial">
            {coachingCards.map((item) => (
              <article key={item.title} className="principle-card coaching-feature-card">
                <h2>{item.title}</h2>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

function ContactPage() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    schedule: '',
    goal: '',
  })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [selectedSlot, setSelectedSlot] = useState('')
  const [booked, setBooked] = useState(false)

  function handleChange(event) {
    const { name, value } = event.target
    setFormData((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: '' }))
  }

  function handleSubmit(event) {
    event.preventDefault()

    const nextErrors = {}

    if (!formData.name.trim()) nextErrors.name = 'Please add your name.'
    if (!formData.email.trim()) nextErrors.email = 'Please add your email.'
    if (!formData.goal.trim()) nextErrors.goal = 'Please describe your goal.'

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    setSubmitted(true)
  }

  function confirmBooking() {
    if (!selectedSlot) return
    setBooked(true)
  }

  return (
    <div className="page-shell">
      <section className="section">
        <div className="site-frame centered-stack">
          <div className="conversion-copy section-copy-centered editorial-width">
            <p className="eyebrow">Book Consultation</p>
            <h2>Get clarity on the right next step for your strength, mobility, and schedule.</h2>
            <p>
              If you want coaching that fits your real life and focuses on long-term
              ability rather than aesthetics, this is the place to start.
            </p>
          </div>

          <div className="booking-flow booking-flow-centered editorial-width booking-flow-editorial">
            <article className="contact-card contact-card-primary">
              <p className="panel-label">Step 1</p>
              <h3>Share a few details.</h3>

              {!submitted ? (
                <form className="intake-form" onSubmit={handleSubmit} noValidate>
                  <label>
                    Name
                    <input
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Jordan Smith"
                    />
                    {errors.name ? <span className="field-error">{errors.name}</span> : null}
                  </label>

                  <label>
                    Email
                    <input
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="jordan@email.com"
                    />
                    {errors.email ? <span className="field-error">{errors.email}</span> : null}
                  </label>

                  <label>
                    Biggest schedule challenge
                    <input
                      name="schedule"
                      value={formData.schedule}
                      onChange={handleChange}
                      placeholder="Travel, long workdays, inconsistency..."
                    />
                  </label>

                  <label>
                    Main goal
                    <textarea
                      name="goal"
                      value={formData.goal}
                      onChange={handleChange}
                      rows="4"
                      placeholder="I want to get stronger, move better, and stay consistent without living in the gym."
                    />
                    {errors.goal ? <span className="field-error">{errors.goal}</span> : null}
                  </label>

                  <button className="button button-primary" type="submit">
                    Continue To Booking
                  </button>
                </form>
              ) : (
                <div className="success-panel">
                  <div className="success-badge">Intake received</div>
                  <h3>Thanks, {formData.name.split(' ')[0] || 'there'}.</h3>
                  <p>The next step is to choose a consultation slot.</p>
                  <button className="button button-link" onClick={() => setSubmitted(false)}>
                    Edit Details
                  </button>
                </div>
              )}
            </article>

            <article className="contact-card schedule-card">
              <p className="panel-label">Step 2</p>
              <h3>Choose a consultation slot.</h3>

              {!submitted ? (
                <p className="scheduler-placeholder">
                  Complete the short intake above to unlock available times.
                </p>
              ) : booked ? (
                <div className="booking-confirmation">
                  <div className="success-badge">Consultation booked</div>
                  <h3>{selectedSlot}</h3>
                  <p>This is a local MVP confirmation state for the walkthrough.</p>
                  <div className="booking-actions">
                    <button className="button button-link" onClick={() => setBooked(false)}>
                      Pick A Different Time
                    </button>
                    <button className="button button-primary" onClick={() => navigate('/')}>
                      Return Home
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="schedule-grid">
                    {bookingDays.map((day) => (
                      <div key={day.date} className="day-column">
                        <p className="day-label">
                          {day.day}
                          <span>{day.date}</span>
                        </p>
                        {day.times.map((time) => {
                          const slotLabel = `${day.day}, ${day.date} at ${time}`

                          return (
                            <button
                              key={slotLabel}
                              type="button"
                              className={
                                selectedSlot === slotLabel
                                  ? 'slot-button slot-button-active'
                                  : 'slot-button'
                              }
                              onClick={() => setSelectedSlot(slotLabel)}
                            >
                              {time}
                            </button>
                          )
                        })}
                      </div>
                    ))}
                  </div>
                  <div className="booking-actions">
                    <button
                      className="button button-primary"
                      onClick={confirmBooking}
                      disabled={!selectedSlot}
                    >
                      Confirm Time
                    </button>
                  </div>
                </>
              )}
            </article>
          </div>
        </div>
      </section>
    </div>
  )
}

function AdminPage() {
  const [testimonials, setTestimonials] = useTestimonials()
  const [formData, setFormData] = useState({
    quote: '',
    author: '',
    detail: '',
  })

  function handleChange(event) {
    const { name, value } = event.target
    setFormData((current) => ({ ...current, [name]: value }))
  }

  function handleAdd(event) {
    event.preventDefault()
    if (!formData.quote.trim() || !formData.author.trim()) return

    const nextItem = {
      id: `${Date.now()}`,
      quote: formData.quote.trim(),
      author: formData.author.trim(),
      detail: formData.detail.trim(),
    }

    setTestimonials((current) => [nextItem, ...current])
    setFormData({ quote: '', author: '', detail: '' })
  }

  function handleDelete(id) {
    setTestimonials((current) => current.filter((item) => item.id !== id))
  }

  function handleReset() {
    setTestimonials(defaultTestimonials)
  }

  return (
    <div className="page-shell">
      <section className="section">
        <div className="site-frame editorial-width">
          <div className="section-copy section-copy-centered testimonials-intro admin-intro">
            <p className="eyebrow">Admin</p>
            <h2>Manage testimonials locally in this browser.</h2>
            <p>
              Add, remove, or reset testimonials here. Changes save to local storage
              on this device and will show up on the homepage.
            </p>
          </div>

          <div className="admin-grid">
            <article className="contact-card admin-card">
              <p className="panel-label">Add testimonial</p>
              <form className="intake-form" onSubmit={handleAdd}>
                <label>
                  Quote
                  <textarea
                    name="quote"
                    rows="5"
                    value={formData.quote}
                    onChange={handleChange}
                    placeholder="Client feedback goes here..."
                  />
                </label>
                <label>
                  Client name
                  <input
                    name="author"
                    value={formData.author}
                    onChange={handleChange}
                    placeholder="Jane Doe"
                  />
                </label>
                <label>
                  Descriptor
                  <input
                    name="detail"
                    value={formData.detail}
                    onChange={handleChange}
                    placeholder="Founder, parent, golfer, executive..."
                  />
                </label>
                <div className="admin-actions">
                  <button className="button button-primary" type="submit">
                    Save Testimonial
                  </button>
                  <button className="button button-link" type="button" onClick={handleReset}>
                    Reset Defaults
                  </button>
                </div>
              </form>
            </article>

            <article className="contact-card admin-card">
              <p className="panel-label">Current testimonials</p>
              <div className="admin-testimonial-list">
                {testimonials.map((item) => (
                  <div key={item.id} className="admin-testimonial-item">
                    <p className="testimonial-quote">“{item.quote}”</p>
                    <p className="testimonial-author">{item.author}</p>
                    {item.detail ? <p className="testimonial-detail">{item.detail}</p> : null}
                    <button
                      className="button button-link admin-delete"
                      type="button"
                      onClick={() => handleDelete(item.id)}
                    >
                      Delete
                    </button>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </div>
      </section>
    </div>
  )
}

function SpeakerOnIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polygon points="11 5 6 9 3 9 3 15 6 15 11 19 11 5" />
      <path d="M15.5 8.5a5 5 0 0 1 0 7" />
      <path d="M18.5 6a9 9 0 0 1 0 12" />
    </svg>
  )
}

function SpeakerOffIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polygon points="11 5 6 9 3 9 3 15 6 15 11 19 11 5" />
      <line x1="23" y1="9" x2="17" y2="15" />
      <line x1="17" y1="9" x2="23" y2="15" />
    </svg>
  )
}

function ConsultationButton({ children, className }) {
  const navigate = useNavigate()

  return (
    <button className={className} onClick={() => navigate('/contact')}>
      {children}
    </button>
  )
}

export default App
