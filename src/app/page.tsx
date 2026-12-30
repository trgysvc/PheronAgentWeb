"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";
import SiteFooter from "./components/SiteFooter";
import SiteHeader from "./components/SiteHeader";
import { useLanguage } from "../context/LanguageContext";
import { LANGUAGES } from "../i18n";

// Terminal log scripts for simulation removed

export default function Home() {
  const { language, setLanguage, t } = useLanguage();
  // Chat simulation: mirrors the real Pheron Agent window (calendar + reminder + iMessage approval)
  const [simState, setSimState] = useState("idle"); // idle, sending, planning, step1, step2, approval
  const chatAreaRef = useRef<HTMLDivElement>(null);
  const simSectionRef = useRef<HTMLDivElement>(null);
  const [isBtnBouncing, setIsBtnBouncing] = useState(false);
  const activeTimeouts = useRef<NodeJS.Timeout[]>([]);
  const simStarted = useRef(false);

  useEffect(() => {
    if (chatAreaRef.current) {
      chatAreaRef.current.scrollTo({ top: chatAreaRef.current.scrollHeight, behavior: "smooth" });
    }
  }, [simState]);

  const clearSimulation = () => {
    activeTimeouts.current.forEach(clearTimeout);
    activeTimeouts.current = [];
    setSimState("idle");
    setIsBtnBouncing(false);
  };

  const runPremiumSimulation = () => {
    clearSimulation();
    simStarted.current = true;
    setIsBtnBouncing(true);
    setSimState("sending");
    const at = (ms: number, fn: () => void) => activeTimeouts.current.push(setTimeout(fn, ms));
    at(450, () => setSimState("planning"));
    at(1700, () => setSimState("step1"));
    at(3200, () => setSimState("step2"));
    at(4700, () => setSimState("approval"));
  };

  // Loop: keep the approval card on screen, then start over
  useEffect(() => {
    if (simState !== "approval") return;
    const loop = setTimeout(() => runPremiumSimulation(), 9000);
    return () => clearTimeout(loop);
  }, [simState]);

  // Start once when the window scrolls into view
  useEffect(() => {
    const el = simSectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver((entries) => {
      if (entries.some((en) => en.isIntersecting) && !simStarted.current) {
        setTimeout(runPremiumSimulation, 900);
        io.disconnect();
      }
    }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); activeTimeouts.current.forEach(clearTimeout); };
  }, []);

  const simActive = simState !== "idle";
  const simTitle = t("sim.chatTitle", "Add a budget meeting with Ahmet tomorrow at...");
  const simHistory = [
    { title: t("sim.hist1", "Summarize lease_agree..."), time: t("sim.oneHourAgo", "1 hour ago") },
    { title: t("sim.hist2", "Build a monthly expens..."), time: t("sim.oneHourAgo", "1 hour ago") },
    { title: t("sim.hist3", "Write a cited report co..."), time: t("sim.twoHoursAgo", "2 hours ago") },
  ];

  // Footer Interactive States
  const [activeTheme, setActiveTheme] = useState("system"); // system, light, dark
  const [selectedLanguage, setSelectedLanguage] = useState("English");
  const [languageDropdownOpen, setLanguageDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setLanguageDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);





  return (
    <div className={styles.container}>
      {/* Navigation Header */}
      <SiteHeader />

      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroTagline}>{t("hero.badge", "v1.1.2 NOW AVAILABLE · SWIFT 6 & MLX ENGINE")}</div>
        <h1 className={styles.heroTitle}>
          <span>{t("hero.title", "Native Autonomous AI Agent for macOS")}</span>
        </h1>
        <p className={styles.heroSubtitle}>
          {t("hero.subtitle", "A fully autonomous, hardware-native AI agent running entirely on your Apple Silicon. Local MLX inference, on-device intent routing, and 96 integrated tools. Privacy by design, autonomy by nature.")}
        </p>

        {/* Hero Screenshot */}
        <div style={{ marginTop: "60px", width: "100%", borderRadius: "12px", overflow: "hidden", border: "1px solid var(--border-glass)", boxShadow: "0 20px 50px rgba(0,0,0,0.5)" }}>
          <Image
            src="/assets/hero-screenshot.png"
            alt="Pheron Agent Interface"
            width={1710}
            height={1112}
            style={{ width: "100%", height: "auto", display: "block" }}
            priority
          />
        </div>

      </section>

      {/* Core Capabilities Section */}
      <section id="features" className={styles.section}>
        <div className={styles.sectionHeader} style={{ alignItems: "flex-start", textAlign: "left" }}>
          <span className={styles.sectionTag}>{t("home.caps_tag", "REAL WORK, ON YOUR MAC")}</span>
          <h2 className={styles.sectionTitle}>{t("home.caps_title", "It doesn't just chat — it gets work done")}</h2>
          <p className={styles.sectionSubtitle} style={{ textAlign: "left", maxWidth: "100%", margin: "0" }}>
            {t("home.caps_subtitle", "Tell Pheron Agent what you need in plain words. It plans the steps, uses the right app or tool and hands you the finished result.")}
          </p>
        </div>

        <div className={styles.featuresGrid}>
          <div className={`${styles.featureCard} glass-card`}>
            <div className={styles.featureIcon}>🔒</div>
            <h3 className={styles.featureTitle}>{t("home.cap1_title", "Private by Design")}</h3>
            <p className={styles.featureDesc}>
              {t("home.cap1_desc", "Models run on your Mac and your chats and files never go to the cloud. It works in airplane mode; the internet is used only for web research or the services you connect, when you ask.")}
            </p>
            <div className={styles.featureMeta}>
              <span className={styles.featureMetaDot} /> {t("home.cap1_meta", "100% On-Device Inference")}
            </div>
          </div>

          <div className={`${styles.featureCard} glass-card`}>
            <div className={styles.featureIcon}>🖥️</div>
            <h3 className={styles.featureTitle}>{t("home.cap2_title", "Works Inside Your Mac Apps")}</h3>
            <p className={styles.featureDesc}>
              {t("home.cap2_desc", "One sentence is enough: Mail, Calendar, Notes, Reminders, Messages, Safari, Music and Shortcuts. It finds the contact, adds the event, sends the message.")}
            </p>
            <div className={styles.featureMeta}>
              <span className={styles.featureMetaDot} /> {t("home.cap2_meta", "Native macOS")}
            </div>
          </div>

          <div className={`${styles.featureCard} glass-card`}>
            <div className={styles.featureIcon}>🎬</div>
            <h3 className={styles.featureTitle}>{t("home.cap3_title", "Vertical Video for Reels, Shorts & TikTok")}</h3>
            <p className={styles.featureDesc}>
              {t("home.cap3_desc", "Give it raw footage: it crops to 9:16 around the face, cuts silences, turns speech into captions and lowers the music under your voice. All on your Mac with FFmpeg.")}
            </p>
            <div className={styles.featureMeta}>
              <span className={styles.featureMetaDot} /> {t("home.cap3_meta", "Local Video Editing")}
            </div>
          </div>

          <div className={`${styles.featureCard} glass-card`}>
            <div className={styles.featureIcon}>📊</div>
            <h3 className={styles.featureTitle}>{t("home.cap4_title", "Documents and Dashboards")}</h3>
            <p className={styles.featureDesc}>
              {t("home.cap4_desc", "Word, PowerPoint and Excel files via Pages, Keynote and Numbers. Interactive dashboards need no other app: preview them in the chat, save as PNG, export tables to CSV.")}
            </p>
            <div className={styles.featureMeta}>
              <span className={styles.featureMetaDot} /> {t("home.cap4_meta", "Ready-to-Use Files")}
            </div>
          </div>

          <div className={`${styles.featureCard} glass-card`}>
            <div className={styles.featureIcon}>🔎</div>
            <h3 className={styles.featureTitle}>{t("home.cap5_title", "Research Reports with Sources")}</h3>
            <p className={styles.featureDesc}>
              {t("home.cap5_desc", "Ask a question and get a report where every sentence is tied to the page it came from and checked against it before you see it.")}
            </p>
            <div className={styles.featureMeta}>
              <span className={styles.featureMetaDot} /> {t("home.cap5_meta", "Cited & Verified")}
            </div>
          </div>

          <div className={`${styles.featureCard} glass-card`}>
            <div className={styles.featureIcon}>✅</div>
            <h3 className={styles.featureTitle}>{t("home.cap6_title", "Autonomous, but You Stay in Control")}</h3>
            <p className={styles.featureDesc}>
              {t("home.cap6_desc", "Messages, emails, payments, posts and commands wait for your approval on a card, and files are backed up before they are overwritten. Scheduled tasks run within safety limits and pause themselves after repeated errors.")}
            </p>
            <div className={styles.featureMeta}>
              <span className={styles.featureMetaDot} /> {t("home.cap6_meta", "Approval Cards & Backups")}
            </div>
          </div>

        </div>

        <p className={styles.sectionSubtitle} style={{ textAlign: "center", maxWidth: "100%", margin: "32px 0 0" }}>
          {t("home.caps_strip", "32 expertise packs · 6 one-click roles · live voice dictation & read-aloud")}
        </p>
      </section>

      {/* Chat Simulation Section */}
      <section id="chat-demo" className={styles.section}>

        <div className={styles.sectionHeader} style={{ alignItems: "flex-start", textAlign: "left" }}>
          <span className={styles.sectionTag}>{t("sim.tag", "Live Simulation")}</span>
          <h2 className={styles.sectionTitle}>{t("sim.title", "Agent Workflow in Action")}</h2>
          <p className={styles.sectionSubtitle} style={{ textAlign: "left", maxWidth: "100%", margin: "0" }}>
            {t("sim.subtitle", "Watch Pheron Agent plan and execute a multi-step workflow locally using native macOS integrations.")}
          </p>
        </div>

        {/* Pheron Agent window replica (matches the real app UI) */}
        <div className={styles.rwWindow} ref={simSectionRef}>

          {/* Sidebar */}
          <div className={styles.rwSidebar}>
            <div className={styles.rwTraffic}>
              <span style={{ background: "#ff5f57" }}></span>
              <span style={{ background: "#febc2e" }}></span>
              <span style={{ background: "#28c840" }}></span>
            </div>
            <div className={styles.rwSearch}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="7"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
              {t("sim.search", "Search")}
            </div>
            <div className={styles.rwSectionRow}>
              <span>Pheron</span>
              <button className={styles.rwCompose} aria-label={t("sim.newChat", "New Chat")} onClick={() => { clearSimulation(); setTimeout(runPremiumSimulation, 100); }}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
              </button>
            </div>
            <div className={styles.rwToday}>{t("sim.today", "TODAY")}</div>
            <div className={styles.rwHistory}>
              {simActive && (
                <div className={`${styles.rwHistItem} ${styles.rwHistActive} ${styles.animSlideUpFade}`}>
                  <div>
                    <div className={styles.rwHistTitle}>{t("sim.histCurrent", "Add a budget meeting...")}</div>
                    <div className={styles.rwHistTime}>{t("sim.now", "now")}</div>
                  </div>
                </div>
              )}
              {simHistory.map((h, i) => (
                <div key={i} className={styles.rwHistItem}>
                  <svg className={styles.rwBubbleIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M21 12c0 4.4-4 8-9 8-1.3 0-2.6-.2-3.7-.7L3 21l1.5-4.2C3.6 15.4 3 13.8 3 12c0-4.4 4-8 9-8s9 3.6 9 8z"></path></svg>
                  <div>
                    <div className={styles.rwHistTitle}>{h.title}</div>
                    <div className={styles.rwHistTime}>{h.time}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className={styles.rwUser}>
              <div className={styles.rwAvatar}>PA</div>
              <div style={{ minWidth: 0 }}>
                <div className={styles.rwUserName}>Pheron User</div>
                <div className={styles.rwUserMail}>you@example.com</div>
              </div>
              <svg className={styles.rwGear} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"></path></svg>
            </div>
          </div>

          {/* Main */}
          <div className={styles.rwMain}>
            <div className={styles.rwTopBar}>
              <div className={styles.rwTitle}>{simActive ? simTitle : "Pheron Agent"}</div>
              <div className={styles.rwModel}>
                Qwen3.5 9B
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><polyline points="8 9 12 5 16 9"></polyline><polyline points="8 15 12 19 16 15"></polyline></svg>
              </div>
              {simActive && <svg className={styles.rwMore} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="12" cy="12" r="9"></circle><circle cx="8" cy="12" r=".6" fill="currentColor"></circle><circle cx="12" cy="12" r=".6" fill="currentColor"></circle><circle cx="16" cy="12" r=".6" fill="currentColor"></circle></svg>}
            </div>

            <div className={styles.rwChat} ref={chatAreaRef}>
              {!simActive && (
                <div className={styles.rwEmpty}>
                  <svg className={styles.rwSparkle} viewBox="0 0 24 24" fill="currentColor"><path d="M14 7l1.6 4.4L20 13l-4.4 1.6L14 19l-1.6-4.4L8 13l4.4-1.6z"></path><path d="M7 3l.8 2.2L10 6l-2.2.8L7 9l-.8-2.2L4 6l2.2-.8z"></path></svg>
                  <div className={styles.rwEmptyTitle}>{t("sim.startConversation", "Start a conversation")}</div>
                  <div className={styles.rwSuggest}>{t("sim.sugg1", "Search the web for something")}</div>
                  <div className={styles.rwSuggest}>{t("sim.sugg2", "Analyze a file or document")}</div>
                  <div className={styles.rwSuggest}>{t("sim.sugg3", "Run a shell command")}</div>
                </div>
              )}

              {simActive && simState !== "sending" && (
                <div className={`${styles.rwUserBubble} ${styles.animSlideUpFade}`}>
                  {t("sim.userPrompt", "Add a budget meeting with Ahmet tomorrow at 10:00, set a reminder for 9:30 and let Ahmet know on iMessage.")}
                </div>
              )}

              {(simState === "planning" || simState === "step1" || simState === "step2") && (
                <div className={`${styles.rwProgress} ${styles.animSlideUpFade}`}>
                  <span className={styles.rwSpinner}></span>
                  <div>
                    <div className={styles.rwProgressText}>
                      {simState === "planning" && t("sim.planning", "Planning the steps...")}
                      {simState === "step1" && t("sim.step1", "Adding the meeting to Calendar...")}
                      {simState === "step2" && t("sim.step2", "Setting a reminder for 9:30...")}
                    </div>
                    <div className={styles.rwProgressSub}>{simState === "step2" ? "2/2" : simState === "step1" ? "1/2" : "0/2"} {t("sim.stepsWord", "steps")}</div>
                  </div>
                </div>
              )}

              {simState === "approval" && (
                <div className={`${styles.rwAgent} ${styles.animSlideUpFade}`}>
                  <div className={styles.rwAgentLabel}>
                    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 7l1.6 4.4L20 13l-4.4 1.6L14 19l-1.6-4.4L8 13l4.4-1.6z"></path><path d="M7 3l.8 2.2L10 6l-2.2.8L7 9l-.8-2.2L4 6l2.2-.8z"></path></svg>
                    Pheron
                  </div>
                  <p>⚠️ {t("sim.approvalIntro", "This action cannot be undone or has real-world effects:")} <b>{t("sim.approvalAction", "Sending a message to")} <span className={styles.rwLink}>ahmet@example.com</span> {t("sim.viaImessage", "via iMessage...")}</b></p>
                  <ul>
                    <li>message: {t("sim.msgBody", "Hi Ahmet, we have a budget meeting scheduled for tomorrow at 10:00 AM. See you there!")}</li>
                    <li>platform: imessage</li>
                    <li>recipient: <span className={styles.rwLink}>ahmet@example.com</span></li>
                  </ul>
                  <p>{t("sim.approvalQuestion", "Do you approve? Reply \"yes\" to confirm or \"no\" to cancel.")}</p>
                  <div className={styles.rwBtns}>
                    <span className={styles.rwBtnCancel}>✕&nbsp; {t("sim.cancel", "Cancel")}</span>
                    <span className={`${styles.rwBtnApprove} ${styles.animGlowSuccess}`}>✓&nbsp; {t("sim.approve", "Approve")}</span>
                  </div>
                  <div className={`${styles.rwDone} ${styles.animStaggerFadeIn}`}>
                    <span className={styles.rwCheck}>✓</span> {t("sim.stepsCompleted", "2 steps completed")}
                  </div>
                </div>
              )}
            </div>

            {/* Input bar */}
            <div className={styles.rwInputWrap}>
              <div className={styles.rwInput}>
                <svg className={styles.rwPlus} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                <input type="text" readOnly className={`${styles.rwInputField} ${simState === "sending" ? styles.inputFadeOut : ""}`}
                  placeholder={t("sim.messagePlaceholder", "Message Pheron...")}
                  value={simState === "idle" ? t("sim.userPrompt", "Add a budget meeting with Ahmet tomorrow at 10:00, set a reminder for 9:30 and let Ahmet know on iMessage.") : ""} />
                <svg className={styles.rwMic} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><rect x="9" y="3" width="6" height="11" rx="3"></rect><path d="M5 11a7 7 0 0 0 14 0"></path><line x1="12" y1="18" x2="12" y2="21"></line></svg>
                <button aria-label="Send" className={`${styles.rwSend} ${simState === "idle" ? styles.rwSendReady : ""} ${isBtnBouncing ? styles.btnSpringBounce : ""}`} onClick={runPremiumSimulation}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="19" x2="12" y2="5"></line><polyline points="5 12 12 5 19 12"></polyline></svg>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div style={{ maxWidth: "1000px", margin: "12px auto 0", width: "100%", textAlign: "right", fontSize: "12px", color: "#888" }}>
          {t("sim.disclaimer", "* Design elements may vary in the actual application.")}
        </div>
      </section>

      {/* Frontier Grid Section */}
      <section className={styles.section}>
        <div className={styles.sectionHeader} style={{ alignItems: "flex-start", textAlign: "left" }}>
          <span className={styles.sectionTag}>{t("frontier.tag", "VERSATILITY")}</span>
          <h2 className={styles.sectionTitle}>{t("frontier.title", "Learn the details")}</h2>
          <p className={styles.sectionSubtitle} style={{ textAlign: "left", maxWidth: "100%", margin: "0" }}>
            {t("frontier.subtitle", "Pheron Agent seamlessly integrates with the world's leading AI models and your entire local codebase to accelerate development at scale.")}
          </p>
        </div>

        <div className={styles.frontierGrid}>

          {/* Card 1 */}
          <div className={styles.frontierCard}>
            <h3 className={styles.frontierCardTitle}>{t("frontier.card1_title", "MLX Optimized Local Models")}</h3>
            <p className={styles.frontierCardDesc}>
              {t("frontier.card1_desc", "Run cutting-edge AI models natively on Apple Silicon with MLX optimization.")}
            </p>
            <Link href={`/resources/docs/${language}/wiki/models_and_hardware`} className={styles.frontierCardLink}>
              {t("frontier.card1_link", "Explore models")}
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>
            </Link>
            <div className={styles.frontierCardVisual} style={{ padding: 0 }}>
              <Image src="/assets/mlx_chip_visual.png" alt="MLX Hardware Processing" width={400} height={300} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }} />
            </div>
          </div>

          {/* Card 2 */}
          <div className={styles.frontierCard}>
            <h3 className={styles.frontierCardTitle}>{t("frontier.card2_title", "SkillVault Procedural Memory")}</h3>
            <p className={styles.frontierCardDesc}>
              {t("frontier.card2_desc", "Converts past experiences into refined procedural skills, teaching the agent how to solve similar tasks automatically.")}
            </p>
            <Link href={`/resources/docs/${language}/wiki/skill_vault`} className={styles.frontierCardLink}>
              {t("frontier.card2_link", "Explore SkillVault")}
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>
            </Link>
            <div className={styles.frontierCardVisual} style={{ padding: 0 }}>
              <Image src="/assets/skill_vault_visual.png" alt="SkillVault Visual" width={400} height={300} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }} />
            </div>
          </div>

          {/* Card 3 */}
          <div className={styles.frontierCard}>
            <h3 className={styles.frontierCardTitle}>{t("frontier.card3_title", "System Stability")}</h3>
            <p className={styles.frontierCardDesc}>
              {t("frontier.card3_desc", "Experience uninterrupted performance with autonomous self-healing and intelligent hardware-aware protection.")}
            </p>
            <Link href={`/resources/docs/${language}/wiki/system_stability`} className={styles.frontierCardLink}>
              {t("frontier.card3_link", "Explore Stability")}
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
            </Link>
            <div className={styles.frontierCardVisual} style={{ padding: 0 }}>
              <Image src="/assets/system_stability_visual.png" alt="System Stability Visual" width={400} height={300} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }} />
            </div>
          </div>

        </div>
      </section>

      {/* Bottom Content Section (Changelog & About) */}
      <section className={styles.section} style={{ paddingTop: "20px" }}>

        {/* Changelog */}
        <div>
          <h2 className={styles.changelogHeader}>{t("changelog.header", "Changelog")}</h2>
          <div className={styles.changelogGrid}>

            <div className={styles.changelogCard}>
              <div className={styles.changelogMeta}>
                <span className={styles.changelogBadge}>1.1.2</span>
                <span>Dec 30, 2026</span>
              </div>
              <span className={styles.changelogTitle}>32 Expertise Packs (incl. Fitness Coach, Language Tutor & GameDev), 96 Tools, Offline Dashboards, Voice Dictation, Video/Transcription, Unity 6 & ArchiCAD</span>
            </div>

            <div className={styles.changelogCard}>
              <div className={styles.changelogMeta}>
                <span className={styles.changelogBadge}>1.1.1</span>
                <span>Dec 15, 2026</span>
              </div>
              <span className={styles.changelogTitle}>Pheron Remote (iOS 26), 26 Expertise Packs, agentskills.io & Xcode 27.3 Integrations, Record Verification & Polar.sh</span>
            </div>

            <div className={styles.changelogCard}>
              <div className={styles.changelogMeta}>
                <span className={styles.changelogBadge}>1.1.0</span>
                <span>Dec 8, 2026</span>
              </div>
              <span className={styles.changelogTitle}>Report Agent, Monthly Cost Analytics, Vision in the Main Model & Adobe/CAD Integrations</span>
            </div>

          </div>
          <Link href="/changelog" className={styles.changelogLink}>
            {t("changelog.seeAll", "See all notable changes")}
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginLeft: "4px" }}><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
          </Link>
        </div>

        {/* About Banner */}
        <div className={styles.aboutBanner}>
          <div className={styles.aboutContent}>
            <p className={styles.aboutText}>
              {t("about.text", "Pheron Agent is your sovereign, on-device AI companion. It runs 100% locally on your Apple Silicon, ensuring absolute privacy while autonomously automating your daily workflows.")}
            </p>
            <Link href="/download" className={styles.changelogLink}>
              {t("about.try", "Try it for yourself")}
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginLeft: "4px" }}><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
            </Link>
          </div>
          <div className={styles.aboutVisual}>
            <Image src="/assets/private_ai_visual.png" alt="Pheron Agent" fill sizes="(max-width: 1024px) 100vw, 65vw" style={{ objectFit: "cover" }} />
          </div>
        </div>

      </section>

      {/* Footer */}
      <SiteFooter />
    </div>
  );
}
