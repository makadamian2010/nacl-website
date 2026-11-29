import React, { useEffect, useRef, useState } from 'react'
import { Link, NavLink, Route, Routes, useLocation, useSearchParams } from 'react-router-dom'
import { CalendarDays, Camera, ChevronDown, ExternalLink, HeartHandshake, MapPin, Menu, Phone, Play, ShieldCheck, Trophy, Users, X } from 'lucide-react'
import { gallery, galleryCategories, type GalleryItem } from './data/gallery'
import { photos, type NaclPhoto } from './data/photos'

const PHONE = 'tel:+14082098319'
const displayPhone = '408-209-8319'
const storyUrl = 'https://cricamerica.com/reza-khan-cricket-the-cubs-and-the-bay-area/'
const fixtureUrl = 'https://cricclubs.com/nacltennisballcricket'
const officialMedia = [
  ['Facebook', 'https://www.facebook.com/naclcricket/'],
  ['Instagram', 'https://www.instagram.com/northamericacricketleague/'],
  ['YouTube', 'https://www.youtube.com/@northamericacricketleague1567'],
]
const leagueNav = [['Matches', '/matches'], ['Standings', '/standings'], ['Championships', '/champions'], ['Awards', '/champions#awards']]
const galleryNav = [['Match Photos', '/gallery?category=Matches'], ['Team Photos', '/gallery?category=Teams'], ['Youth', '/gallery?category=Youth'], ['Community', '/community'], ['Training', '/training'], ['Videos', '/videos']]
const footerNav = [['League', '/matches'], ['Matches', '/matches'], ['Standings', '/standings'], ['Championships', '/champions'], ['Awards', '/champions#awards'], ['Teams', '/teams'], ['Gallery', '/gallery'], ['Youth', '/youth'], ['Community', '/community'], ['Training', '/training'], ['Videos', '/videos'], ['News', '/news'], ['Contact', '/contact']]

function Brand({ large = false }: { large?: boolean }) {
  return <Link to="/" className={'brand' + (large ? ' brand-large' : '')} aria-label="North America Cricket League home">
    <span className="brand-mark"><img src="/images/nacl/branding/nacl-logo.jpg" alt="" /></span>
    <span className="brand-name">North America<br />Cricket League</span>
  </Link>
}

function NavDropdown({ label, to, items, expanded, onToggle, onNavigate }: { label: string; to: string; items: string[][]; expanded: boolean; onToggle: () => void; onNavigate: () => void }) {
  return <div className={'nav-dropdown' + (expanded ? ' expanded' : '')}>
    <NavLink to={to} onClick={onNavigate}>{label}</NavLink>
    <button className="nav-dropdown-toggle" type="button" aria-label={label + ' pages'} aria-expanded={expanded} onClick={onToggle}><ChevronDown size={14} /></button>
    <div className="dropdown-menu">{items.map(([name, path]) => <NavLink key={name} to={path} onClick={onNavigate}>{name}</NavLink>)}</div>
  </div>
}

function Header() {
  const [open, setOpen] = useState(false)
  const [dropdown, setDropdown] = useState<string | null>(null)
  const location = useLocation()
  useEffect(() => { setOpen(false); setDropdown(null) }, [location.pathname, location.search])
  const closeMenu = () => { setOpen(false); setDropdown(null) }
  const toggle = (name: string) => setDropdown(current => current === name ? null : name)
  return <header className="site-header">
    <div className="header-inner">
      <Brand />
      <nav className={'main-nav' + (open ? ' nav-open' : '')} aria-label="Main navigation">
        <NavLink to="/" end onClick={closeMenu}>Home</NavLink>
        <NavLink to="/about" onClick={closeMenu}>About Us</NavLink>
        <NavDropdown label="League" to="/matches" items={leagueNav} expanded={dropdown === 'league'} onToggle={() => toggle('league')} onNavigate={closeMenu} />
        <NavLink to="/teams" onClick={closeMenu}>Teams</NavLink>
        <NavDropdown label="Gallery" to="/gallery" items={galleryNav} expanded={dropdown === 'gallery'} onToggle={() => toggle('gallery')} onNavigate={closeMenu} />
        <NavLink to="/news" onClick={closeMenu}>News</NavLink>
        <NavLink to="/contact" onClick={closeMenu}>Contact</NavLink>
        <div className="mobile-ctas"><Link className="button button-red" to="/register" onClick={closeMenu}>Join NACL</Link></div>
      </nav>
      <div className="header-actions"><Link className="button button-red join-button" to="/register">Join NACL</Link></div>
      <button className="menu-toggle" type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    </div>
  </header>
}

function Footer() {
  return <footer className="footer"><div className="container">
    <div className="footer-main">
      <div className="footer-brand"><Brand large /><p>North America Cricket League brings Bay Area players, teams and communities together around the game.</p><a className="phone-link" href={PHONE}><Phone size={16} />Call {displayPhone}</a></div>
      <div className="footer-links"><h3>Explore NACL</h3><div className="footer-grid">{footerNav.map(([label, path]) => <Link key={label + path} to={path}>{label}</Link>)}<Link to="/register">Join NACL</Link><Link to="/facility">Practice location</Link></div></div>
      <div className="footer-social"><h3>Official NACL media</h3><p>Follow league updates, photos and highlights.</p><div className="social-row">{officialMedia.map(([name, url]) => <a href={url} key={name} aria-label={'Official NACL ' + name} title={name} target="_blank" rel="noreferrer">{name === 'Facebook' ? 'f' : name === 'Instagram' ? '◎' : '▶'}</a>)}</div></div>
    </div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} North America Cricket League</span><span>San Francisco Bay Area, California</span></div>
  </div></footer>
}

function Shell({ children }: { children: React.ReactNode }) {
  const location = useLocation()
  return <><Header /><main className="page-transition" key={location.pathname}>{children}</main><Footer /></>
}

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return <div className={'eyebrow' + (light ? ' light' : '')}><i />{children}</div>
}

function SectionTitle({ eyebrow, title, copy, link }: { eyebrow: string; title: React.ReactNode; copy?: string; link?: { to: string; label: string } }) {
  return <div className="section-title"><div><Eyebrow>{eyebrow}</Eyebrow><h2>{title}</h2>{copy && <p>{copy}</p>}</div>{link && <Link to={link.to} className="text-link">{link.label}</Link>}</div>
}

function Reveal({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const element = ref.current
    if (!element || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        element.classList.add('is-visible')
        observer.disconnect()
      }
    }, { threshold: 0.08, rootMargin: '0px 0px -4% 0px' })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])
  return <div ref={ref} className={'reveal ' + className}>{children}</div>
}

function PageHero({ eyebrow, title, copy, image = '/images/nacl/community/league-group-photo.jpg', imageAlt = 'NACL players and teams gathered together' }: { eyebrow: string; title: React.ReactNode; copy: string; image?: string; imageAlt?: string }) {
  return <section className="page-hero">
    <img className="page-hero-photo" src={image} alt={imageAlt} />
    <div className="page-hero-shade" />
    <div className="container page-hero-inner"><div><Eyebrow light>{eyebrow}</Eyebrow><h1>{title}</h1><p>{copy}</p></div><div className="page-hero-logo"><img src="/images/nacl/branding/nacl-logo.jpg" alt="North America Cricket League logo" /></div></div>
    <div className="page-hero-caption">NORTH AMERICA CRICKET LEAGUE <span>·</span> BAY AREA</div>
  </section>
}

function PhotoCard({ photo, size = 'standard' }: { photo: NaclPhoto; size?: 'standard' | 'wide' }) {
  return <figure className={'photo-card photo-' + size}>
    <div className="photo-card-image"><img src={photo.image} alt={photo.altText} loading="lazy" decoding="async" /></div>
    <figcaption><span className="photo-category">{photo.category}</span><strong>{photo.title}</strong><span>{photo.caption}</span></figcaption>
  </figure>
}

function PhotoGrid({ items, className = '' }: { items: NaclPhoto[]; className?: string }) {
  return <div className={'photo-grid ' + className}>{items.map(item => <PhotoCard key={item.id} photo={item} />)}</div>
}

function MediaCard({ item }: { item: GalleryItem }) {
  const thumb = item.image || '/images/nacl/community/league-group-photo.jpg'
  return <article className="media-card">
    <a className="media-image" href={item.sourceURL} target="_blank" rel="noreferrer" aria-label={'Open official NACL source: ' + item.title}>
      <img src={thumb} alt={item.altText} loading="lazy" decoding="async" />
      <span className="media-play"><Play size={18} fill="currentColor" /></span>
      <span className="media-platform">{item.sourcePlatform}</span>
    </a>
    <div className="media-copy"><span className="photo-category">{item.category}</span><h3>{item.title}</h3><p>{item.caption}</p><a className="source-link" href={item.sourceURL} target="_blank" rel="noreferrer">View official {item.sourcePlatform} post <ExternalLink size={14} /></a></div>
  </article>
}

function MediaGrid({ items, className = '' }: { items: GalleryItem[]; className?: string }) {
  return <div className={'media-grid ' + className}>{items.map(item => <MediaCard key={item.id} item={item} />)}</div>
}

function FeatureLink({ icon, title, copy, to }: { icon: React.ReactNode; title: string; copy: string; to: string }) {
  return <Link className="feature-link-card" to={to}><span className="feature-link-icon">{icon}</span><h3>{title}</h3><p>{copy}</p><span className="feature-link-label">Explore section</span></Link>
}

function Home() {
  const homePhotos = photos.filter(item => ['league-teams', 'multi-team-trophy', 'league-group', 'trophy-presentation'].includes(item.id))
  return <>
    <section className="home-hero">
      <img className="home-hero-photo" src="/images/nacl/hero/league-teams.jpg" alt="NACL participating teams gather together on a Bay Area cricket field" fetchPriority="high" />
      <div className="home-hero-shade" />
      <div className="container home-hero-inner">
        <div className="hero-lockup"><img src="/images/nacl/branding/nacl-logo.jpg" alt="North America Cricket League logo" /></div>
        <Eyebrow light>San Francisco Bay Area · California</Eyebrow>
        <h1>One league.<br /><span>Many teams.</span></h1>
        <p>North America Cricket League is where Bay Area cricket comes together: through competition, youth development, shared traditions and community.</p>
        <div className="hero-buttons"><Link className="button button-red" to="/about">Discover NACL</Link><a className="button button-light" href="https://www.youtube.com/watch?v=3ygDJJ6q9Ss" target="_blank" rel="noreferrer">Watch Division A Final <Play size={15} /></a></div>
      </div>
      <div className="hero-bottom"><span>PLAYERS · TEAMS · COMMUNITY</span><a href="#discover">Explore the league</a></div>
      <div className="hero-depth-line" />
    </section>

    <section className="intro-band" id="discover"><div className="container intro-grid">
      <Reveal><Eyebrow>North America Cricket League</Eyebrow><h2>Cricket is more<br />than the <em>score.</em></h2></Reveal>
      <Reveal className="intro-copy"><p>NACL brings people together around a game they love. From team rivalries and championship moments to youth cricket and neighborhood connections, the league is built by the people who show up to play.</p><Link to="/about" className="text-link">Get to know NACL</Link></Reveal>
      <div className="intro-mark" aria-hidden="true">NACL<span>SF BAY AREA</span></div>
    </div></section>

    <section className="section-pad"><div className="container">
      <div className="story-split"><Reveal className="story-photo"><img src="/images/nacl/community/league-group-photo.jpg" alt="Multiple NACL teams gathered at a cricket ground" loading="lazy" /></Reveal><Reveal className="story-copy"><Eyebrow>Built by the community</Eyebrow><h2>Many clubs.<br /><em>One cricket home.</em></h2><p>In a 2024 interview, NACL founder Reza Khan described the league’s growth from neighborhood pickup cricket into a Bay Area community with 44 teams at that time.</p><div className="story-stat"><strong>44</strong><span>teams reported in the 2024 interview<br /><small>Historical figure, not a current roster</small></span></div><a className="text-link" href={storyUrl} target="_blank" rel="noreferrer">Read the interview <ExternalLink size={14} /></a></Reveal></div>
    </div></section>

    <section className="feature-section section-pad"><div className="container"><SectionTitle eyebrow="Explore NACL" title="A league built around the game." copy="Follow the people, teams and moments that make cricket part of life across the Bay Area." />
      <div className="feature-grid"><FeatureLink icon={<CalendarDays />} title="Matches" copy="See league match highlights and follow fixtures through the official schedule." to="/matches" /><FeatureLink icon={<Users />} title="Teams" copy="Meet the teams and players who make up the NACL community." to="/teams" /><FeatureLink icon={<Trophy />} title="Championships" copy="Revisit NACL finals, titles and player recognition." to="/champions" /><FeatureLink icon={<HeartHandshake />} title="Youth & community" copy="Explore pathways, training and community cricket." to="/youth" /></div>
    </div></section>

    <section className="photo-editorial"><div className="container"><div className="section-title"><div><Eyebrow>League life</Eyebrow><h2>Made of matchdays<br />and memories.</h2><p>Team pride and shared celebrations sit at the heart of NACL.</p></div><Link className="text-link" to="/gallery">Explore the gallery</Link></div>
      <div className="editorial-photo-grid"><PhotoCard photo={homePhotos[0]} size="wide" /><PhotoCard photo={homePhotos[1]} /><PhotoCard photo={homePhotos[2]} /><PhotoCard photo={homePhotos[3]} size="wide" /></div>
    </div></section>

    <section className="history-strip"><div className="container history-grid"><div><Eyebrow light>Across the Bay Area</Eyebrow><h2>Local roots.<br /><em>Shared ambition.</em></h2></div><div className="history-copy"><p>NACL connects players and families through cricket, welcoming a wide range of ages and experience levels to the game.</p><Link to="/community" className="text-link text-link-light">See the NACL community</Link></div><div className="history-badge"><img src="/images/nacl/branding/nacl-logo.jpg" alt="NACL" /></div></div></section>

    <section className="section-pad"><div className="container"><SectionTitle eyebrow="League fixtures" title="Follow the next fixture." copy="Open the NACL Tennis Ball Cricket competition portal for fixture details and results." link={{ to: '/matches', label: 'League match center' }} />
      <a className="featured-match" href={fixtureUrl} target="_blank" rel="noreferrer"><div className="featured-match-mark"><CalendarDays /></div><div><small>NACL TENNIS BALL CRICKET</small><h3>Fixtures, results and league details</h3><p>Continue to the official CricClubs competition portal.</p></div><ExternalLink /></a>
    </div></section>

    <section className="section-pad home-updates"><div className="container"><SectionTitle eyebrow="From NACL channels" title="Follow the league." copy="Official photos, match videos and community stories from NACL." link={{ to: '/videos', label: 'See official media' }} /><MediaGrid items={gallery.filter(item => ['division-a-final', 'astros-knight-walkers', 'teams-through-years'].includes(item.id))} /></div></section>

    <section className="join-cta"><div className="container join-cta-inner"><div><Eyebrow light>Players, teams and supporters</Eyebrow><h2>Find your place<br /><em>in the game.</em></h2></div><div className="join-cta-actions"><p>Get in touch with NACL about playing, team participation, youth cricket, volunteering or partnership.</p><Link to="/register" className="button button-light">Share your interest</Link><a className="text-link text-link-light" href={PHONE}><Phone size={15} />Call {displayPhone}</a></div><div className="cta-watermark">NACL</div></div></section>
  </>
}

function About() {
  return <><PageHero eyebrow="About NACL" title={<>Built on a<br /><em>love of cricket.</em></>} copy="A Bay Area cricket league shaped by local players, a growing community and the belief that the game is better when more people can play." image="/images/nacl/community/league-group-photo.jpg" />
    <section className="section-pad"><div className="container"><div className="about-lead"><div><Eyebrow>Our story</Eyebrow><h2>A few neighbors.<br /><em>A league that grew.</em></h2></div><div><p>During the pandemic, a few neighbors began playing pickup cricket in San Jose. NACL developed from those games into a league community centered on teams, competition and the love of cricket.</p><a className="text-link" href={storyUrl} target="_blank" rel="noreferrer">Read Reza Khan’s interview <ExternalLink size={14} /></a></div></div>
      <div className="about-image-story"><img src="/images/nacl/hero/league-teams.jpg" alt="Two NACL teams gathered together with a trophy" loading="lazy" /><div><span className="photo-category">NACL in the Bay Area</span><h3>Cricket, built together.</h3><p>Players and teams share the field, the competition and the moments around it.</p></div></div>
    </div></section>
    <section className="values-section section-pad"><div className="container"><SectionTitle eyebrow="What brings us together" title="A league with room to grow." /><div className="value-grid"><article><Users /><h3>Team spirit</h3><p>Local teams create a place to compete, connect and build lasting friendships through cricket.</p></article><article><TargetIcon /><h3>Growth through play</h3><p>Training and youth programs help more players build skills, confidence and sportsmanship.</p></article><article><HeartHandshake /><h3>Community first</h3><p>Families, players, volunteers and supporters all help make cricket part of community life.</p></article></div></div></section>
    <section className="section-pad"><div className="container"><SectionTitle eyebrow="NACL together" title="A league made of people." link={{ to: '/gallery', label: 'View league photos' }} /><PhotoGrid items={photos.filter(item => ['league-teams', 'league-group', 'white-jersey-squad'].includes(item.id))} /></div></section>
  </>
}

function TargetIcon() { return <span className="target-icon">●</span> }

function Teams() {
  const teamPhotos = photos.filter(item => item.category === 'Teams' || item.id === 'league-teams')
  return <><PageHero eyebrow="NACL teams" title={<>Many teams.<br /><em>One league.</em></>} copy="NACL is a league shaped by participating teams, matchups and shared championship moments across the Bay Area." image="/images/nacl/teams/multi-team-trophy-photo.jpg" imageAlt="NACL players from multiple teams gather around a championship trophy" />
    <section className="section-pad"><div className="container"><div className="team-intro"><div><Eyebrow>Participating teams</Eyebrow><h2>Every team adds<br />to the <em>story.</em></h2></div><p>Explore official team photos and features from NACL. The current team directory and division assignments are maintained through league channels.</p></div>
      <div className="team-feature-photo"><img src="/images/nacl/teams/white-jersey-squad.jpg" alt="NACL players from a participating team at an outdoor ground" loading="lazy" /><div><span>TEAM SPIRIT</span><h3>Different colors.<br />One cricket community.</h3></div></div>
      <PhotoGrid items={teamPhotos.filter(item => item.id !== 'league-teams')} />
      <div className="official-directory"><div><Eyebrow>Team registration and directory</Eyebrow><h3>Connect with NACL.</h3><p>For current team listings, league divisions or to register team interest, contact NACL directly.</p></div><Link className="button button-red" to="/register">Register team interest</Link></div>
    </div></section>
  </>
}

function MatchCenter() {
  const items = gallery.filter(item => item.category === 'Matches')
  return <><PageHero eyebrow="League" title={<>The game<br /><em>brings us here.</em></>} copy="Watch official NACL batting, bowling and match highlights. Find fixtures and results through the official league competition portal." image="/images/nacl/matches/on-pitch-gathering.jpg" imageAlt="NACL players gathered on the cricket pitch during a match" />
    <section className="section-pad"><div className="container"><div className="schedule-panel"><div className="schedule-icon"><CalendarDays /></div><div><Eyebrow>Fixtures and results</Eyebrow><h2>Stay close to the game.</h2><p>Follow the NACL Tennis Ball Cricket schedule, fixtures and scores on the official CricClubs portal.</p></div><a className="button button-red" href={fixtureUrl} target="_blank" rel="noreferrer">Open CricClubs <ExternalLink size={15} /></a></div>
      <div className="media-section-heading"><Eyebrow>Official NACL footage</Eyebrow><h2>Batting, bowling and matchday.</h2><p>Highlights open on NACL’s official social channels.</p></div><MediaGrid items={items} />
    </div></section>
  </>
}

function Standings() {
  return <><PageHero eyebrow="League table" title={<>The table<br /><em>takes shape.</em></>} copy="Follow competition standings and match results through NACL’s official Tennis Ball Cricket portal." image="/images/nacl/teams/multi-team-trophy-photo.jpg" />
    <section className="section-pad"><div className="container standings-panel"><div className="schedule-icon"><Trophy /></div><Eyebrow>Official competition information</Eyebrow><h2>Current standings on CricClubs.</h2><p>League organizers publish schedules, results and table information on the NACL Tennis Ball Cricket competition portal.</p><a className="button button-red" href={fixtureUrl} target="_blank" rel="noreferrer">View league standings <ExternalLink size={15} /></a></div></section>
  </>
}

function Youth() {
  const items = gallery.filter(item => item.category === 'Youth')
  return <><PageHero eyebrow="Youth cricket" title={<>A place to learn.<br /><em>A game for life.</em></>} copy="Youth cricket opens the door to skills, confidence, teamwork and connection through the game." image="/images/nacl/youth/training-growth.jpg" imageAlt="NACL youth cricket training and development content" />
    <section className="section-pad"><div className="container"><div className="youth-lead"><div><Eyebrow>Learn through cricket</Eyebrow><h2>Skills grow.<br /><em>Community grows too.</em></h2><p>Through practice, festivals and tennis ball cricket, young players can take part in a welcoming cricket community.</p><Link to="/register" className="button button-red">Ask about youth cricket</Link></div><img src="/images/nacl/youth/tennis-ball-championship.jpg" alt="Official NACL tennis ball cricket championship artwork" loading="lazy" /></div>
      <div className="media-section-heading"><Eyebrow>Youth and development</Eyebrow><h2>Cricket at every stage.</h2><p>See youth, training and festival content from the official NACL channels.</p></div><MediaGrid items={items} />
    </div></section>
  </>
}

function Community() {
  const local = photos.filter(item => item.category === 'Community')
  const official = gallery.filter(item => item.category === 'Community')
  return <><PageHero eyebrow="NACL community" title={<>More than a match.<br /><em>All of us.</em></>} copy="Cricket is a reason to gather. NACL brings players, families and supporters together across the Bay Area." image="/images/nacl/community/league-group-photo.jpg" />
    <section className="section-pad"><div className="container"><div className="community-lead"><div><Eyebrow>People make the league</Eyebrow><h2>Shared moments<br />on and <em>off the field.</em></h2><p>From seasonal cricket to festivals and team traditions, the NACL community grows through the people who take part.</p></div><PhotoCard photo={local[0]} size="wide" /></div>
      <SectionTitle eyebrow="Community photos" title="The league, together." /><PhotoGrid items={local.slice(1)} />
      <div className="media-section-heading"><Eyebrow>Official community videos</Eyebrow><h2>Festival and league memories.</h2></div><MediaGrid items={official} />
    </div></section>
  </>
}

function Training() {
  const items = gallery.filter(item => item.category === 'Training')
  return <><PageHero eyebrow="Training and development" title={<>Practice builds<br /><em>possibility.</em></>} copy="Explore NACL training content, practice moments and opportunities to grow through cricket." image="/images/nacl/user/nacl-training.jpg" imageAlt="Cricket training lane at the NACL practice facility" />
    <section className="section-pad"><div className="container"><div className="training-feature"><div className="training-photo"><img src="/images/nacl/user/nacl-training.jpg" alt="Players training in an indoor cricket practice lane" loading="lazy" /><span>TRAIN · LEARN · PLAY</span></div><div><Eyebrow>Practice and growth</Eyebrow><h2>Build your game,<br /><em>one session at a time.</em></h2><p>Training gives players space to work on technique, confidence and teamwork. Contact NACL for information about current practice opportunities.</p><Link className="button button-red" to="/contact">Ask about training</Link></div></div>
      <div className="media-section-heading"><Eyebrow>Official NACL training media</Eyebrow><h2>Practice in motion.</h2></div><MediaGrid items={items} />
    </div></section>
  </>
}

type GalleryEntry = { id: string; title: string; category: string; image: string; altText: string; caption: string; href?: string; credit: string; platform?: string }

function GalleryCard({ item }: { item: GalleryEntry }) {
  return <article className="gallery-card"><div className="gallery-card-image"><img src={item.image} alt={item.altText} loading="lazy" decoding="async" />{item.platform && <span className="media-platform">{item.platform}</span>}</div><div className="gallery-card-copy"><span className="photo-category">{item.category}</span><h3>{item.title}</h3><p>{item.caption}</p><small>{item.credit}</small>{item.href && <a className="source-link" href={item.href} target="_blank" rel="noreferrer">Open original post <ExternalLink size={14} /></a>}</div></article>
}

function Gallery() {
  const [searchParams, setSearchParams] = useSearchParams()
  const requested = searchParams.get('category') as (typeof galleryCategories)[number] | null
  const filter = requested && galleryCategories.includes(requested) ? requested : 'All'
  const localEntries: GalleryEntry[] = photos.map(photo => ({ id: photo.id, title: photo.title, category: photo.category, image: photo.image, altText: photo.altText, caption: photo.caption, credit: 'NACL supplied photography' }))
  const mediaEntries: GalleryEntry[] = gallery.filter(item => item.image).map(item => ({ id: item.id, title: item.title, category: item.category, image: item.image!, altText: item.altText, caption: item.caption, href: item.sourceURL, credit: item.credit, platform: item.sourcePlatform }))
  const entries = [...localEntries, ...mediaEntries].filter(item => filter === 'All' || item.category === filter)
  return <><PageHero eyebrow="NACL media" title={<>The league,<br /><em>through its lens.</em></>} copy="Browse NACL supplied photography alongside official posts and video highlights from league channels." image="/images/nacl/teams/multi-team-trophy-photo.jpg" />
    <section className="section-pad"><div className="container"><div className="gallery-filters" aria-label="Filter gallery">{galleryCategories.map(category => <button type="button" key={category} className={category === filter ? 'selected' : ''} aria-pressed={category === filter} onClick={() => setSearchParams(category === 'All' ? {} : { category })}>{category}</button>)}</div>
      <div className="gallery-grid">{entries.map(item => <GalleryCard key={item.id} item={item} />)}</div>
      <p className="gallery-note"><ShieldCheck size={16} /> Official media links open on NACL’s Facebook, Instagram or YouTube channels.</p>
    </div></section>
  </>
}

function Videos() {
  return <><PageHero eyebrow="NACL videos" title={<>The league<br /><em>in motion.</em></>} copy="Match highlights, team stories and community videos published on official NACL channels." image="/images/nacl/hero/division-a-final.jpg" imageAlt="Official NACL Spring 2026 Division A Final video artwork" />
    <section className="section-pad"><div className="container"><SectionTitle eyebrow="Watch from NACL" title="Official league highlights." copy="Choose a video or post to watch directly on the source platform." /><MediaGrid items={gallery} /></div></section>
  </>
}

function Champions() {
  const location = useLocation()
  useEffect(() => {
    if (location.hash === '#awards') requestAnimationFrame(() => document.getElementById('awards')?.scrollIntoView({ behavior: 'smooth' }))
  }, [location.hash])
  const championshipPhotos = photos.filter(item => item.category === 'Championships' || item.category === 'Awards')
  const items = gallery.filter(item => item.category === 'Championships' || item.category === 'Awards')
  return <><PageHero eyebrow="Championships and awards" title={<>Great seasons<br /><em>leave a mark.</em></>} copy="Revisit NACL finals, championship moments and player recognition shared by the official league channels." image="/images/nacl/championships/trophy-presentation.jpg" imageAlt="NACL players presenting a championship trophy" />
    <section className="section-pad"><div className="container"><div className="championship-lead"><div><Eyebrow>Championship memories</Eyebrow><h2>Celebrate the<br /><em>work behind a win.</em></h2><p>Finals and championship celebrations bring together the many teams that make up the league.</p></div><PhotoCard photo={championshipPhotos.find(photo => photo.id === 'trophy-presentation')!} size="wide" /></div>
      <SectionTitle eyebrow="Through the seasons" title="NACL finals and teams." copy="A visual record of official championship posts and team celebrations." /><PhotoGrid items={championshipPhotos.filter(item => item.id !== 'trophy-presentation')} />
      <div className="media-section-heading"><Eyebrow>Championship history</Eyebrow><h2>Finals from across the league.</h2></div><MediaGrid items={items.filter(item => item.category === 'Championships')} />
      <div className="media-section-heading awards-heading" id="awards"><Eyebrow>Awards and player spotlight</Eyebrow><h2>Recognizing achievement.</h2></div><MediaGrid items={items.filter(item => item.category === 'Awards')} />
    </div></section>
  </>
}

function News() {
  const items = gallery.filter(item => ['division-a-final', 'teams-through-years', 'nacl-festival-community'].includes(item.id))
  return <><PageHero eyebrow="NACL news" title={<>Stories from<br /><em>the league.</em></>} copy="Follow official NACL announcements, match features and community updates from league channels." image="/images/nacl/community/teams-through-years.jpg" />
    <section className="section-pad"><div className="container"><SectionTitle eyebrow="Official updates" title="News from NACL channels." copy="Open a story or highlight on the platform where NACL shared it." /><MediaGrid items={items} />
      <div className="news-follow"><div><Eyebrow>Stay connected</Eyebrow><h2>Follow official NACL media.</h2><p>New announcements, photos and highlights are shared through NACL’s official social accounts.</p></div><div className="news-socials">{officialMedia.map(([name, url]) => <a key={name} href={url} target="_blank" rel="noreferrer">{name}<ExternalLink size={14} /></a>)}</div></div>
    </div></section>
  </>
}

function Partners() {
  return <><PageHero eyebrow="Partners" title={<>Support the<br /><em>game we share.</em></>} copy="Connect with North America Cricket League about supporting cricket, teams and community initiatives in the Bay Area." image="/images/nacl/community/league-group-photo.jpg" />
    <section className="section-pad"><div className="container partner-layout"><div><Eyebrow>Work with NACL</Eyebrow><h2>Be part of cricket<br />across the <em>Bay Area.</em></h2><p>Local businesses and organizations can connect with NACL about sponsorship, events, community engagement and league support.</p><Link className="button button-red" to="/contact">Discuss a partnership</Link></div><div className="partner-card"><HeartHandshake /><h3>Community and cricket</h3><p>Start a conversation with the league about ways to support players, teams and local cricket.</p><a className="phone-link" href={PHONE}><Phone size={15} />Call {displayPhone}</a></div></div></section>
  </>
}

function Contact() {
  return <><PageHero eyebrow="Contact NACL" title={<>Let’s talk<br /><em>cricket.</em></>} copy="Reach out to North America Cricket League about teams, youth cricket, training, volunteering or partnerships." image="/images/nacl/community/league-group-photo.jpg" />
    <section className="section-pad"><div className="container contact-grid"><div className="contact-details"><Eyebrow>Reach the league</Eyebrow><h2>We’d be glad<br />to <em>hear from you.</em></h2><p>Contact NACL directly or follow the official league channels for community news and updates.</p><a className="contact-phone" href={PHONE}><Phone />{displayPhone}</a><div className="contact-location"><MapPin /><span>San Francisco Bay Area<br />California</span></div><h3>Official NACL media</h3><div className="contact-socials">{officialMedia.map(([name, url]) => <a href={url} key={name} target="_blank" rel="noreferrer">{name}<ExternalLink size={14} /></a>)}</div></div><ContactForm /></div></section>
  </>
}

function ContactForm() {
  const [sent, setSent] = useState(false)
  return <form className="contact-form" onSubmit={event => { event.preventDefault(); setSent(true) }}>
    <Eyebrow>Send a note</Eyebrow><h2>Tell us what you’re looking for.</h2>
    {sent ? <div className="form-success" role="status"><strong>Thanks for reaching out.</strong><span>This preview form does not send messages yet. Please call {displayPhone} for a direct response.</span></div> : <>
      <div className="form-row"><label>Name<input name="name" autoComplete="name" required /></label><label>Email<input name="email" type="email" autoComplete="email" required /></label></div>
      <label>How can we help?<select name="topic" defaultValue="General inquiry"><option>General inquiry</option><option>Team participation</option><option>Youth cricket</option><option>Training</option><option>Partnership</option></select></label>
      <label>Message<textarea name="message" rows={5} required /></label>
      <button className="button button-red" type="submit">Send your interest</button><small>This preview form is not connected to a message service.</small>
    </>}
  </form>
}

const roles = ['Player', 'Team captain or manager', 'Youth player parent or guardian', 'Coach', 'Volunteer', 'Official', 'Sponsor or partner', 'Other']

function Register() {
  return <><PageHero eyebrow="Join NACL" title={<>Make your move.<br /><em>Join the league.</em></>} copy="Share your interest in playing, building a team, supporting youth cricket or partnering with NACL." image="/images/nacl/hero/league-teams.jpg" />
    <section className="section-pad"><div className="container contact-grid"><div className="register-intro"><Eyebrow>Get involved</Eyebrow><h2>There’s a place<br />for you <em>here.</em></h2><p>NACL welcomes players, teams, youth, coaches, volunteers and community partners. Send your details to start a conversation.</p><div className="register-benefit"><Users /><span><strong>Players and teams</strong><small>Ask about participating in the league.</small></span></div><div className="register-benefit"><HeartHandshake /><span><strong>Youth and community</strong><small>Connect about learning, volunteering and support.</small></span></div><a className="contact-phone" href={PHONE}><Phone />Call {displayPhone}</a></div><RegisterForm /></div></section>
  </>
}

function RegisterForm() {
  const [submitted, setSubmitted] = useState(false)
  return <form className="contact-form" onSubmit={event => { event.preventDefault(); setSubmitted(true) }}>
    <Eyebrow>Interest form</Eyebrow><h2>Tell NACL about you.</h2>
    {submitted ? <div className="form-success" role="status"><strong>Thank you for your interest in NACL.</strong><span>This preview form does not deliver submissions yet. Please call {displayPhone} for direct follow-up.</span></div> : <>
      <div className="form-row"><label>Name<input name="name" autoComplete="name" required /></label><label>Email<input name="email" type="email" autoComplete="email" required /></label></div>
      <div className="form-row"><label>Phone<input name="phone" type="tel" autoComplete="tel" required /></label><label>City<input name="city" autoComplete="address-level2" /></label></div>
      <div className="form-row"><label>Role<select name="role" defaultValue="" required><option value="" disabled>Select your role</option>{roles.map(role => <option key={role}>{role}</option>)}</select></label><label>Team, if applicable<input name="team" /></label></div>
      <label>Message<textarea name="message" rows={4} /></label>
      <button className="button button-red" type="submit">Send your interest</button><small>Submitting interest does not complete league registration.</small>
    </>}
  </form>
}

function Facility() {
  const reel = gallery.find(item => item.id === 'practice-reel')!
  return <><PageHero eyebrow="Associated location" title={<>NACL Sports<br /><em>Center.</em></>} copy="Associated NACL practice and training location in San Jose." image="/images/nacl/user/nacl-training.jpg" imageAlt="Indoor cricket practice lane at the associated NACL training location" />
    <section className="section-pad"><div className="container facility-grid"><div className="facility-card"><img className="facility-user-photo" src="/images/nacl/user/nacl-training.jpg" alt="Indoor NACL cricket practice lane" /><div className="facility-image-label"><Camera />NACL PRACTICE & TRAINING</div></div><div className="facility-details"><Eyebrow>Practice and training</Eyebrow><h2>NACL Sports Center</h2><span className="facility-badge">Associated NACL practice and training location</span><p>This San Jose location is associated with practice and training. North America Cricket League is the league organization.</p><div className="facility-address"><MapPin /><span>1111 Felipe Avenue<br />San Jose, CA 95122</span></div><a href={PHONE} className="contact-phone"><Phone />Call {displayPhone}</a><a className="button button-outline-dark" href="https://maps.google.com/?q=1111+Felipe+Avenue+San+Jose+CA+95122" target="_blank" rel="noreferrer">Open directions <ExternalLink size={14} /></a></div></div><div className="container facility-reel-link"><MediaGrid items={[reel]} /></div></section>
  </>
}

function NotFound() {
  return <section className="not-found"><div className="container"><Eyebrow>404 · Off the pitch</Eyebrow><h1>This page hasn’t<br /><em>been found.</em></h1><Link className="button button-red" to="/">Back to NACL home</Link></div></section>
}

export default function App() {
  return <Shell><Routes>
    <Route path="/" element={<Home />} /><Route path="/about" element={<About />} /><Route path="/teams" element={<Teams />} />
    <Route path="/matches" element={<MatchCenter />} /><Route path="/standings" element={<Standings />} />
    <Route path="/youth" element={<Youth />} /><Route path="/community" element={<Community />} /><Route path="/training" element={<Training />} />
    <Route path="/gallery" element={<Gallery />} /><Route path="/videos" element={<Videos />} /><Route path="/champions" element={<Champions />} />
    <Route path="/news" element={<News />} /><Route path="/partners" element={<Partners />} /><Route path="/contact" element={<Contact />} />
    <Route path="/register" element={<Register />} /><Route path="/facility" element={<Facility />} /><Route path="*" element={<NotFound />} />
  </Routes></Shell>
}
