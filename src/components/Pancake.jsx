import './Pancake.css';
import pancakeIcon from '../assets/pancake-icon.png';

function Pancake({ onBack }) {
  return (
    <div className="pancake-page">
      <button className="back-button" onClick={onBack}>← Back to Portfolio</button>

      <div className="pancake-hero">
        <img src={pancakeIcon} alt="Pancake app icon" className="pancake-app-icon" />
        <h1 className="pancake-title">Pancake</h1>
        <p className="pancake-subtitle">AI-powered running assistant for iPhone and Apple Watch</p>
        <div className="pancake-tech-stack">
          <span className="tech-badge">SwiftUI</span>
          <span className="tech-badge">Apple Foundation Models</span>
          <span className="tech-badge">HealthKit</span>
          <span className="tech-badge">MusicKit</span>
          <span className="tech-badge">WatchConnectivity</span>
          <span className="tech-badge">CoreLocation</span>
        </div>
      </div>

      <div className="pancake-content">
        <section className="pancake-section">
          <h2>The Problem</h2>
          <p>
            Runners should not have to manage a playlist mid-run. Static playlists ignore the workout plan,
            the current interval, and live effort signals like heart rate, so the next song can push the runner
            too hard or fail to support a harder segment.
          </p>
          <p>
            Pancake is built around a simple product idea: learn what the runner likes, watch what the run is
            asking of them, and keep music moving toward the intended effort without forcing the runner to
            reach for their phone.
          </p>
          <p className="highlight-text">
            The app treats AI as a suggestion engine and surrounds it with deterministic product logic for
            playback, no-repeat protection, watch communication, and fallback handling.
          </p>
        </section>

        <section className="pancake-section">
          <h2>Key Features</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🏃</div>
              <h3>Watch-Guided Runs</h3>
              <p>
                Apple Watch workouts track structured segments, live heart rate, GPS distance, pace,
                haptics, and phone handoff while the iPhone handles heavier music intelligence.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🎵</div>
              <h3>AI Music Curation</h3>
              <p>
                Apple Foundation Models prompts combine taste, planned effort, heart-rate drift, playback
                constraints, and current segment context to generate the next song.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">⌚</div>
              <h3>Resilient Watch Sync</h3>
              <p>
                WatchConnectivity sends immediately when reachable and falls back to durable delivery when
                the phone is locked, delayed, or temporarily unavailable.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💬</div>
              <h3>Song Check Lab</h3>
              <p>
                A built-in prompt and playback test surface makes recommendations inspectable before a run,
                which keeps AI behavior reviewable instead of opaque.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📊</div>
              <h3>No-Repeat Protection</h3>
              <p>
                Song identity is normalized across generated suggestions and actual playback metadata so
                live versions, remasters, punctuation, and formatting variants do not repeat.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🎧</div>
              <h3>Apple Music Taste Import</h3>
              <p>
                Apple Music playlists, artists, songs, and genres become preference signals for the model
                and playback resolver instead of a fixed queue.
              </p>
            </div>
          </div>
        </section>

        <section className="pancake-section">
          <h2>How It Works</h2>
          <div className="workflow">
            <div className="workflow-step">
              <div className="step-number">1</div>
              <h4>Complete Setup</h4>
              <p>Sign in, grant Health and Location access, connect Apple Music, import taste, run Song Check, and confirm watch readiness.</p>
            </div>
            <div className="workflow-step">
              <div className="step-number">2</div>
              <h4>Plan on iPhone</h4>
              <p>Create a run with structured segments so Pancake knows the intended effort before the workout starts.</p>
            </div>
            <div className="workflow-step">
              <div className="step-number">3</div>
              <h4>Start on Apple Watch</h4>
              <p>The watch owns workout controls and live metrics while sending heart-rate and segment updates back to the phone.</p>
            </div>
            <div className="workflow-step">
              <div className="step-number">4</div>
              <h4>Generate and Prefetch</h4>
              <p>The iPhone generates songs, prefetches the next option, blocks repeats, and falls back when a catalog result is unavailable.</p>
            </div>
          </div>
        </section>

        <section className="pancake-section">
          <h2>Technical Architecture</h2>
          <div className="tech-details">
            <div className="tech-detail">
              <h4>iPhone + Apple Watch Architecture</h4>
              <p>
                The watch owns workout controls, heart-rate updates, GPS distance, and segment progress.
                The iPhone owns Foundation Models generation, Apple Music catalog search, playback, and history.
              </p>
            </div>
            <div className="tech-detail">
              <h4>Apple Frameworks</h4>
              <ul>
                <li><strong>Apple Foundation Models:</strong> Run-aware prompt generation for song recommendations</li>
                <li><strong>HealthKit:</strong> Real-time heart rate and workout metrics</li>
                <li><strong>MusicKit and MediaPlayer:</strong> Apple Music and local-library playback resolution</li>
                <li><strong>WatchConnectivity:</strong> Immediate and durable watch-to-phone updates</li>
                <li><strong>CoreLocation:</strong> GPS tracking for distance and pace</li>
              </ul>
            </div>
            <div className="tech-detail">
              <h4>Product Reliability</h4>
              <p>
                Song generation is serialized, candidate songs are prefetched, unavailable songs fall back
                to playable options, and Sign in with Apple state is validated against Apple's credential
                provider rather than trusting a stale local flag.
              </p>
            </div>
          </div>
        </section>

        <section className="pancake-section">
          <h2>Production Boundaries & Next Steps</h2>
          <ul className="future-features">
            <li>
              <strong>Beta scope:</strong> First-run onboarding, Apple Music taste import, Song Check,
              watch-driven run control, generated playback, no-repeat protection, and background audio hardening.
            </li>
            <li>
              <strong>Hidden prototypes:</strong> Friends/social running client, local notification preview,
              and spoken comment playback.
            </li>
            <li>
              <strong>Production backend work:</strong> APNs, push token registration, friend graph,
              invitations, comment delivery, moderation, and reporting controls before social features ship.
            </li>
          </ul>
        </section>

        <section className="pancake-section highlight-section">
          <h2>Why Pancake?</h2>
          <p>
            Pancake demonstrates product judgment and systems thinking across a modern Apple stack:
          </p>
          <ul className="why-list">
            <li>Building a native iPhone and Apple Watch product with SwiftUI</li>
            <li>Integrating HealthKit, MusicKit, MediaPlayer, CoreLocation, and WatchConnectivity</li>
            <li>Using Foundation Models without relying on prompts for correctness</li>
            <li>Handling asynchronous workout state, playback failures, and locked-phone runs</li>
            <li>Keeping a complex AI-assisted system simple for runners during a workout</li>
          </ul>
          <p className="closing-statement">
            The interesting work is not just calling a model and playing a song. The engineering is in the
            latency, permissions, watch communication, playback failure modes, privacy boundaries, and
            repeat prevention that make the runner experience feel simple.
          </p>
        </section>
      </div>
    </div>
  );
}

export default Pancake;
