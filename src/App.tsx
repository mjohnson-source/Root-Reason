import './App.css'

const emailLink =
  'mailto:rootandreasoninfo@gmail.com?subject=Planning%20a%20Root%20%26%20Reason%20gathering'

function Emblem() {
  return (
    <span className="emblem" aria-hidden="true">
      <span />
    </span>
  )
}

function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Root and Reason, home">
          <Emblem />
          <span>ROOT <i>&</i> REASON<small>THE EXPERIENCE</small></span>
        </a>
        <nav aria-label="Main navigation">
          <a className="nav-sample" href="#sample">The experience</a>
          <a className="nav-cta" href="#contact">Plan a gathering <span aria-hidden="true">↗</span></a>
        </nav>
      </header>

      <main id="main">
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="hero-inner wrap">
            <div className="hero-copy">
              <p className="eyebrow light"><span /> A DIFFERENT KIND OF GATHERING</p>
              <h1 id="hero-title">What brings your <em>people</em> together?</h1>
              <p className="hero-description">You may know who belongs in the room before you know what to ask. Root &amp; Reason works with you to shape a reflective gathering around your group’s purpose. A Root &amp; Reason facilitator guides the conversation and activities.</p>
              <div className="hero-actions">
                <a className="button button-gold" href="#contact">Plan a gathering <span aria-hidden="true">↗</span></a>
                <a className="text-link light-link" href="#sample">Explore a sample gathering <span aria-hidden="true">↓</span></a>
              </div>
            </div>
            <div className="hero-art" aria-hidden="true">
              <div className="orbit orbit-one" />
              <div className="orbit orbit-two" />
              <div className="orbit orbit-three" />
              <div className="art-center"><span>ROOM TO</span><strong>reflect.</strong><span>ROOM TO CONNECT.</span></div>
              <span className="art-mark mark-one">✳</span>
              <span className="art-mark mark-two">✳</span>
            </div>
          </div>
          <div className="hero-bottom wrap"><span>AN INTENTIONAL SPACE, MADE TOGETHER</span><span>SCROLL TO EXPLORE ↓</span></div>
        </section>

        <section className="approach section-pad" id="approach">
          <div className="wrap">
            <div className="section-intro">
              <p className="eyebrow"><span /> THE EXPERIENCE <b> / 01</b></p>
              <div>
                <h2>Meaningful moments<br /><em>don’t just happen.</em></h2>
                <p className="intro-copy">They begin with a little intention. Together, we create the space for your people to pause, reflect, and connect.</p>
              </div>
            </div>
            <div className="roles">
              <article><span className="role-number">01 / THE HOST</span><h3>You bring<br />{' '}the people.</h3><p>Start with your group, your occasion, or simply a feeling about what you want to make room for.</p></article>
              <article><span className="role-number">02 / THE STUDIO</span><h3>We shape<br />{' '}the experience.</h3><p>Together, we find the questions and activities that feel right for your gathering and its purpose.</p></article>
              <article><span className="role-number">03 / THE FACILITATOR</span><h3>We guide<br />{' '}the room.</h3><p>A Root &amp; Reason facilitator leads the conversation and activities, so you can be present with your people.</p></article>
            </div>
          </div>
        </section>

        <section className="sample section-pad" id="sample" aria-labelledby="sample-title">
          <div className="wrap">
            <div className="sample-heading">
              <div><p className="eyebrow"><span /> A LOOK INSIDE <b> / 02</b></p><h2 id="sample-title">One Gathering,<br /><em>Up Close.</em></h2></div>
              <p>Every gathering is different. Here’s one way a group might come together to imagine what’s next.</p>
            </div>
            <div className="sample-grid">
              <div className="sample-art">
                <div className="sample-art-top"><span>ROOT &amp; REASON</span><span>FIELD NOTES / 01</span></div>
                <div className="sample-art-center"><span>AN INVITATION TO IMAGINE</span><div className="star" aria-hidden="true">✳</div><p>This is<br />the year <em>of...</em></p><div className="art-rule" /><small>A NEW YEAR VISION BOARDING EXPERIENCE</small></div>
                <div className="sample-art-bottom"><span>REFLECT</span><span>MAKE</span><span>SHARE</span></div>
              </div>
              <div className="sample-story">
                <p className="eyebrow"><span /> THE NEW YEAR EXPERIENCE</p>
                <h3>A little space for<br /><em>what’s next.</em></h3>
                <p>At the beginning of a new year, a blank page can feel like an invitation. This gathering makes space to look inward, imagine forward, and create something personal.</p>
                <ol className="steps">
                  <li><span>01</span><div><h4>Begin with reflection</h4><p>Guided questions invite everyone to pause and consider what matters now.</p></div></li>
                  <li><span>02</span><div><h4>Name your year</h4><p>Each person finds their own “This is the Year of…” statement.</p></div></li>
                  <li><span>03</span><div><h4>Make it tangible</h4><p>With images, words, and materials, each person creates a vision board to carry that intention forward.</p></div></li>
                  <li><span>04</span><div><h4>Share what feels right</h4><p>There’s room to share what emerged, and the freedom to keep something just for yourself.</p></div></li>
                </ol>
              </div>
            </div>
            <p className="sample-note"><span>✳</span> ONE POSSIBILITY, NOT A PRESCRIPTION. YOUR GATHERING WILL BE YOUR OWN.</p>
          </div>
        </section>

        <section className="contact section-pad" id="contact" aria-labelledby="contact-title">
          <div className="wrap contact-inner">
            <div><p className="eyebrow light"><span /> BEGIN A CONVERSATION <b> / 03</b></p><h2 id="contact-title">What would you like your gathering to <em>make room for?</em></h2></div>
            <div className="contact-copy"><p>You don’t need to have it all figured out. Tell us a little about your people, your idea, or the question you’re carrying. We’ll take it from there.</p><a className="button button-gold" href={emailLink}>Email the studio <span aria-hidden="true">↗</span></a><p className="email-label">OR REACH US DIRECTLY AT<br /><a href={emailLink}>rootandreasoninfo@gmail.com</a></p></div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer-inner"><a className="brand" href="#top"><Emblem /><span>ROOT <i>&</i> REASON<small>THE EXPERIENCE</small></span></a><p>GATHER WITH INTENTION.</p><a href="#top">BACK TO TOP ↑</a></div>
      </footer>
    </>
  )
}

export default App
