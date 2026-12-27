import React, { useEffect, useRef, useState } from "react";

const LANGUAGES = [
  { code: "en-ZA", name: "English", greeting: "Hi! I'm Mariya. What would you like to talk about?" },
  { code: "af-ZA", name: "Afrikaans", greeting: "Hallo! Ek is Mariya. Waaroor wil jy gesels?" },
  { code: "zu-ZA", name: "isiZulu", greeting: "Sawubona! NginguMariya. Singakhuluma ngani?" },
  { code: "xh-ZA", name: "isiXhosa", greeting: "Molo! NdinguMariya. Singathetha ngantoni?" },
  { code: "nso-ZA", name: "Sepedi", greeting: "Dumela! Ke nna Mariya. Re ka bolela ka eng?" },
  { code: "tn-ZA", name: "Setswana", greeting: "Dumela! Ke nna Mariya. Re ka bua ka eng?" },
  { code: "st-ZA", name: "Sesotho", greeting: "Dumela! Ke Mariya. Re ka bua ka eng?" },
  { code: "ss-ZA", name: "siSwati", greeting: "Sawubona! NginguMariya. Singakhuluma ngani?" },
  { code: "ve-ZA", name: "Tshivenda", greeting: "Ndaa! Ndi Mariya. Ri nga amba nga ha mini?" },
  { code: "ts-ZA", name: "itsonga", greeting: "Avuxeni! Hi mina Mariya. Hi nga bula hi yini?" },
  { code: "nr-ZA", name: "isiNdebele", greeting: "Lotjhani! NginguMariya. Singakhuluma ngani?" },
  { code: "sasl", name: "South African Sign Language", greeting: "Welcome. SASL support will use signed video content." }
];

const UI = {
  "en-ZA": { subtitle: "Your South African AI companion", start: "Start talking", placeholder: "Message Mariya…", send: "Send", listening: "Listening…", thinking: "Mariya is thinking…", sign: "SASL uses visual signing, not speech. Signed video support is a planned feature." },
  "af-ZA": { subtitle: "Jou Suid-Afrikaanse KI-metgesel", start: "Begin praat", placeholder: "Stuur vir Mariya ’n boodskap…", send: "Stuur", listening: "Luister…", thinking: "Mariya dink…", sign: "SASL gebruik visuele gebare, nie spraak nie. Gebarevideo-ondersteuning word beplan." },
  "zu-ZA": { subtitle: "Umsizi wakho we-AI waseNingizimu Afrika", start: "Qala ukukhuluma", placeholder: "Bhalela uMariya…", send: "Thumela", listening: "Ngilalele…", thinking: "UMariya uyacabanga…", sign: "I-SASL isebenzisa ulimi lwezandla olubonakalayo, hhayi inkulumo." },
  "xh-ZA": { subtitle: "Umncedisi wakho we-AI waseMzantsi Afrika", start: "Qalisa ukuthetha", placeholder: "Bhalela uMariya…", send: "Thumela", listening: "Ndiphulaphule…", thinking: "UMariya uyacinga…", sign: "I-SASL isebenzisa imiqondiso ebonakalayo, hayi intetho." },
  "nso-ZA": { subtitle: "Mothuši wa gago wa AI wa Afrika Borwa", start: "Thoma go bolela", placeholder: "Ngwalela Mariya…", send: "Romela", listening: "Ke a theeletša…", thinking: "Mariya o a nagana…", sign: "SASL e šomiša ditshwantšho tša diatla, e sego polelo." },
  "tn-ZA": { subtitle: "Mothusi wa gago wa AI wa Aforika Borwa", start: "Simolola go bua", placeholder: "Romela Mariya molaetsa…", send: "Romela", listening: "Ke a reetsa…", thinking: "Mariya o a akanya…", sign: "SASL e dirisa puo ya diatla e e bonalang, e seng puo e e buiwang." },
  "st-ZA": { subtitle: "Mothusi wa hao wa AI wa Afrika Borwa", start: "Qala ho bua", placeholder: "Ngolla Mariya…", send: "Romela", listening: "Ke a mamela…", thinking: "Mariya o a nahana…", sign: "SASL e sebedisa matshwao a bonahalang, eseng puo e buuwang." },
  "ss-ZA": { subtitle: "Umsiti wakho we-AI waseNingizimu Afrika", start: "Calisa kukhuluma", placeholder: "Bhalela Mariya…", send: "Tfumela", listening: "Ngilalele…", thinking: "Mariya uyacabanga…", sign: "I-SASL isebentisa timphawu letibonakalako, hhayi inkhulumo." },
  "ve-ZA": { subtitle: "Muthusi wavho wa AI wa Afurika Tshipembe", start: "Thomani u amba", placeholder: "Ṅwalelani Mariya…", send: "Rumela", listening: "Ndi khou thetshelesa…", thinking: "Mariya u khou humbula…", sign: "SASL i shumisa zwiga zwa zwanḓa zwi vhonalaho, hu si u amba." },
  "ts-ZA": { subtitle: "Mupfuni wa wena wa AI wa Afrika-Dzonga", start: " sungula ku vula", placeholder: "Tsalela Mariya…", send: "Rhumela", listening: "Ndza yingisela…", thinking: "Mariya wa ehleketa…", sign: "SASL yi tirhisa mavoko lama vonakaka, ku nga ri ku vula." },
  "nr-ZA": { subtitle: "Umsizi wakho we-AI weSewula Afrika", start: "Thoma ukukhuluma", placeholder: "Tlolela uMariya umlayezo…", send: "Thumela", listening: "Ngilalele…", thinking: "UMariya uyacabanga…", sign: "I-SASL isebenzisa izandla ezibonakalako, ingasi ukukhuluma." },
  "sasl": { subtitle: "Your South African AI companion", start: "Open signed welcome", placeholder: "Type a message to Mariya…", send: "Send", listening: "Text input available", thinking: "Mariya is thinking…", sign: "South African Sign Language is a visual language. This starter includes a placeholder for signed video content; it does not yet generate signing." }
};

const AVATAR = "/mariya-avatar.png";

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);
  const [language, setLanguage] = useState("en-ZA");
  const [messages, setMessages] = useState([{ role: "assistant", content: "Hi! I'm Mariya. I'm your South African AI companion. Choose a language and let's chat." }]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [listening, setListening] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [error, setError] = useState("");
  const recognitionRef = useRef(null);
  const bottomRef = useRef(null);
  const t = UI[language] || UI["en-ZA"];
  const selected = LANGUAGES.find(x => x.code === language);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, busy]);

  function speak(text) {
    if (!voiceEnabled || language === "sasl" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = language;
    const voices = window.speechSynthesis.getVoices();
    const match = voices.find(v => v.lang.toLowerCase() === language.toLowerCase())
      || voices.find(v => v.lang.toLowerCase().startsWith(language.split("-")[0]));
    if (match) utterance.voice = match;
    window.speechSynthesis.speak(utterance);
  }

  const [welcomePlaying, setWelcomePlaying] = useState(false);
  const [welcomeError, setWelcomeError] = useState(false);

  const welcomeAudioRef = useRef(null);

  async function playWelcome() {
    const audio = welcomeAudioRef.current;
    if (!audio.paused) {
      audio.pause();
      audio.currentTime = 0;
      return;
    }

    setWelcomeError(false);
    window.speechSynthesis?.cancel();
    try {
      await audio.play();
    } catch (error) {
      if (error.name !== "AbortError") setWelcomeError(true);
    }
  }

  async function sendMessage(text = input) {
    const clean = text.trim();
    if (!clean || busy) return;
    setError("");
    setInput("");
    const next = [...messages, { role: "user", content: clean }];
    setMessages(next);
    setBusy(true);
    try {
      const response = await fetch("/.netlify/functions/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: clean, language, history: messages.slice(-10) })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Chat service unavailable.");
      const reply = data.reply || "I'm here. Tell me a little more.";
      setMessages(prev => [...prev, { role: "assistant", content: reply }]);
      speak(reply);
    } catch (e) {
      setError(e.message || "Could not reach Mariya. Check that the server is running.");
      setMessages(prev => [...prev, { role: "assistant", content: "I couldn't connect just now. Please check the app server and try again." }]);
    } finally { setBusy(false); }
  }

  function startListening() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setError("Voice input is not supported in this browser. Please type your message or try Chrome.");
      return;
    }
    if (language === "sasl") {
      setError("SASL is visual signing, not speech recognition. Please use text until signed-video support is added.");
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = language;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognition.onstart = () => { setListening(true); setError(""); };
    recognition.onresult = event => {
      const transcript = event.results[0][0].transcript;
      setInput(transcript);
      setListening(false);
    };
    recognition.onerror = event => { setError("Voice input issue: " + event.error + ". You can type instead."); setListening(false); };
    recognition.onend = () => setListening(false);
    recognitionRef.current = recognition;
    recognition.start();
  }

  function stopListening() { recognitionRef.current?.stop(); setListening(false); }

  return <main className="app-shell">
    <header className="topbar" onKeyDown={event => {
      if (event.key === "Escape" && menuOpen && menuButtonRef.current?.offsetWidth) {
        setMenuOpen(false);
        menuButtonRef.current.focus();
      }
    }}>
      <a className="brand" href="#">
        <img src="/nuvora.webp" alt="Nuvora" />
      </a>
      <button type="button" className="menu-toggle" ref={menuButtonRef}
        aria-expanded={menuOpen} aria-controls="header-options"
        onClick={() => setMenuOpen(open => !open)}>Menu</button>
      <div id="header-options" className={menuOpen ? "top-actions open" : "top-actions"}>
        <span className="status"><i /> AI COMPANION</span>
        <select aria-label="Choose language" value={language} onChange={e => setLanguage(e.target.value)}>
          {LANGUAGES.map(l => <option key={l.code} value={l.code}>{l.name}</option>)}
        </select>
      </div>
    </header>

    <section className="hero">
      <div className="hero-copy">
        <div className="eyebrow">MADE FOR SOUTH AFRICA · 12 OFFICIAL LANGUAGES</div>
        <h1>Meet <span>Mariya.</span><br/>Your voice. Your language.</h1>
        <p>{t.subtitle}. Have a natural conversation, ask questions and explore ideas in the language you feel most comfortable using.</p>
        <audio
          ref={welcomeAudioRef}
          src={`${import.meta.env.BASE_URL}mariya-welcome.wav`}
          preload="none"
          onPlaying={() => setWelcomePlaying(true)}
          onPause={() => setWelcomePlaying(false)}
          onEnded={() => setWelcomePlaying(false)}
        />
        <button type="button" className="welcome-button" onClick={playWelcome}>
          {welcomePlaying ? "Stop welcome" : "Hear Mariya’s welcome"}
        </button>
        {welcomeError && <p role="status">Voice playback is unavailable in this browser. Choose a language and type a message to get started.</p>}
        <div className="hero-pills"><span>● Voice conversations</span><span>● Multilingual</span><span>● Your AI companion</span></div>
      </div>
      <div className="portrait-wrap">
        <div className="portrait-glow"></div>
        <img className="portrait" src={AVATAR} alt="Mariya wearing a white T-shirt" onError={e => { e.currentTarget.style.display = "none"; }} />
        <div className="portrait-caption"><span className="live-dot"></span><div><strong>Mariya</strong><small>Here to talk with you</small></div><span className="sound-bars"><i/><i/><i/><i/><i/></span></div>
      </div>
    </section>

    <section className="chat-card">
      <div className="chat-heading"><div><span className="chat-kicker">YOUR PRIVATE SPACE</span><h2>Talk to Mariya</h2></div><div className="chat-controls"><button className={voiceEnabled ? "toggle active" : "toggle"} onClick={() => setVoiceEnabled(v => !v)}>{voiceEnabled ? "Voice on" : "Voice off"}</button><button className="clear" onClick={() => setMessages([{ role:"assistant", content: selected?.greeting || "Hi! I'm Mariya. What would you like to talk about?" }])}>New chat ↗</button></div></div>
      {language === "sasl" && <div className="sign-note">🤟 {t.sign}</div>}
      <div className="messages" aria-live="polite">
        {messages.map((m, i) => <div className={"message " + m.role} key={i}><div className="message-avatar">{m.role === "assistant" ? "M" : "You"}</div><div className="bubble"><span className="speaker">{m.role === "assistant" ? "Mariya" : "You"}</span><p>{m.content}</p></div></div>)}
        {busy && <div className="typing"><span></span><span></span><span></span><small>{t.thinking}</small></div>}
        <div ref={bottomRef}/>
      </div>
      {error && <div className="error">{error}</div>}
      <form className="composer" onSubmit={e => { e.preventDefault(); sendMessage(); }}>
        <button type="button" className={listening ? "mic listening" : "mic"} title={listening ? "Stop listening" : "Speak"} onClick={listening ? stopListening : startListening}>{listening ? "■" : "🎙"}</button>
        <input value={input} onChange={e => setInput(e.target.value)} placeholder={listening ? t.listening : t.placeholder} />
        <button className="send" type="submit" disabled={!input.trim() || busy}>{t.send} <span>↑</span></button>
      </form>
      <div className="privacy-note">Your photo is used as Mariya's avatar in this starter. Add authentication, consent and secure storage before public launch.</div>
    </section>
    <footer><span>© 2026 Mariya AI</span><span>Built in South Africa <b>✳</b></span></footer>
  </main>;
}
