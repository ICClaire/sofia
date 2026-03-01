"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export default function Home() {
  const [progress, setProgress] = useState(0);
  const [dots, setDots] = useState("");
  const [loading, setLoading] = useState(true);
  const [displayedText, setDisplayedText] = useState("");
  const [playing, setPlaying] = useState(false);
  const [textDone, setTextDone] = useState(false);
  const [textVisible, setTextVisible] = useState(true);
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxClosing, setLightboxClosing] = useState(false);
  const [cardAnimDone, setCardAnimDone] = useState(false);
  const [cardFlipped, setCardFlipped] = useState(false);
  const [scrollReady, setScrollReady] = useState(false);
  const [coinInserted, setCoinInserted] = useState(false);
  const [ticketVisible, setTicketVisible] = useState(false);
  const [ticketReady, setTicketReady] = useState(false);
  const [ticketLightbox, setTicketLightbox] = useState(false);
  const [ticketLightboxClosing, setTicketLightboxClosing] = useState(false);
  const [ticketClicked, setTicketClicked] = useState(false);
  const [phoneBuzzing, setPhoneBuzzing] = useState(false);
  const [phoneLightbox, setPhoneLightbox] = useState(false);
  const [phoneLightboxClosing, setPhoneLightboxClosing] = useState(false);
  const [chatStep, setChatStep] = useState(0);
  const [booHooVisible, setBooHooVisible] = useState(false);
  const [itineraryLightbox, setItineraryLightbox] = useState(false);
  const [itineraryLightboxClosing, setItineraryLightboxClosing] = useState(false);
  const [coinScreenPos, setCoinScreenPos] = useState<{ x: number; y: number } | null>(null);
  const [coinOffset, setCoinOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragRef = useRef({ startX: 0, startY: 0, offsetX: 0, offsetY: 0 });
  const coinRef = useRef<HTMLDivElement>(null);
  const coinSlotRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const paperAudioRef = useRef<HTMLAudioElement | null>(null);
  const phoneAudioRef = useRef<HTMLAudioElement | null>(null);
  const chatMessagesRef = useRef<HTMLDivElement>(null);

  const fullText =
    "Hi Sofia, heres a little gift for your upcoming birthday. Enjoy!";

  useEffect(() => {
    const dotInterval = setInterval(() => {
      setDots((prev) => (prev.length >= 3 ? "" : prev + "."));
    }, 500);

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        const remaining = 100 - prev;
        const increment = Math.max(1, remaining * 0.05);
        return Math.min(100, prev + increment);
      });
    }, 50);

    return () => {
      clearInterval(dotInterval);
      clearInterval(progressInterval);
    };
  }, []);

  useEffect(() => {
    if (progress >= 100) {
      const timeout = setTimeout(() => setLoading(false), 500);
      return () => clearTimeout(timeout);
    }
  }, [progress]);

  useEffect(() => {
    if (loading) return;
    audioRef.current = new Audio("/bg.mp3");
    audioRef.current.loop = true;
    audioRef.current.volume = 0.3;

    const startMusic = () => {
      audioRef.current?.play();
      setPlaying(true);
      document.removeEventListener("click", startMusic);
    };
    document.addEventListener("click", startMusic);

    return () => {
      document.removeEventListener("click", startMusic);
      audioRef.current?.pause();
    };
  }, [loading]);

  const toggleMusic = () => {
    if (!audioRef.current) return;
    if (playing) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setPlaying(!playing);
  };

  const handleEnvelopeClick = () => {
    if (envelopeOpen) return;
    paperAudioRef.current = new Audio("/paper.mp3");
    paperAudioRef.current.play();
    setEnvelopeOpen(true);
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    if (!envelopeOpen) return;
    e.preventDefault();
    setIsDragging(true);
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      offsetX: coinOffset.x,
      offsetY: coinOffset.y,
    };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging) return;
    setCoinOffset({
      x: dragRef.current.offsetX + (e.clientX - dragRef.current.startX),
      y: dragRef.current.offsetY + (e.clientY - dragRef.current.startY),
    });
  };

  const handlePointerUp = () => {
    setIsDragging(false);

    if (coinInserted || !cardAnimDone || !coinScreenPos) return;

    if (coinRef.current && coinSlotRef.current) {
      const coinRect = coinRef.current.getBoundingClientRect();
      const slotRect = coinSlotRef.current.getBoundingClientRect();

      const coinCX = coinRect.left + coinRect.width / 2;
      const coinCY = coinRect.top + coinRect.height / 2;
      const slotCX = slotRect.left + slotRect.width / 2;
      const slotCY = slotRect.top + slotRect.height / 2;

      const dist = Math.hypot(coinCX - slotCX, coinCY - slotCY);

      if (dist < 100) {
        setCoinOffset({
          x: slotCX - coinScreenPos.x,
          y: slotCY - coinScreenPos.y,
        });
        setCoinInserted(true);

        const coinAudio = new Audio("/coin.mp3");
        coinAudio.play();

        setTimeout(() => {
          const audio = new Audio("/print.mp3");
          audio.play();
        }, 500);

        setTimeout(() => setTicketVisible(true), 900);
      }
    }
  };

  useEffect(() => {
    if (envelopeOpen) {
      setScrollReady(true);
    }
  }, [envelopeOpen]);

  useEffect(() => {
    if (envelopeOpen) {
      const timer = setTimeout(() => setCardAnimDone(true), 2100);
      return () => clearTimeout(timer);
    }
  }, [envelopeOpen]);

  useEffect(() => {
    if (ticketVisible) {
      const timer = setTimeout(() => setTicketReady(true), 3000);
      return () => clearTimeout(timer);
    }
  }, [ticketVisible]);

  useEffect(() => {
    if (cardAnimDone && coinRef.current) {
      const rect = coinRef.current.getBoundingClientRect();
      setCoinScreenPos({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });
      setCoinOffset({ x: 0, y: 0 });
    }
  }, [cardAnimDone]);

  // Chat step auto-advance
  // Steps: 0=typing, 1=msg1, 2=typing, 3=msg2, 4=typing, 5=msg3, 6=typing, 7=photo+buttons
  //        8=user "sure!"+typing, 9=reply text, 10=typing, 11=itinerary photo
  useEffect(() => {
    if (!phoneLightbox) return;
    const delays: Record<number, number> = {
      0: 1200, 1: 800, 2: 1500, 3: 800, 4: 2000, 5: 800, 6: 1200,
      8: 1800, 9: 800, 10: 1200,
      20: 1500, 21: 800, 22: 1200, 23: 2000,
    };
    const delay = delays[chatStep];
    if (delay !== undefined) {
      const timer = setTimeout(() => setChatStep((s) => s + 1), delay);
      return () => clearTimeout(timer);
    }
  }, [chatStep, phoneLightbox]);

  // Nah flow → boo hoo page
  useEffect(() => {
    if (chatStep === 24 && phoneLightbox) {
      setPhoneLightboxClosing(true);
      setTimeout(() => {
        setPhoneLightbox(false);
        setPhoneLightboxClosing(false);
        setBooHooVisible(true);
      }, 300);
    }
  }, [chatStep, phoneLightbox]);

  // Auto-scroll chat
  useEffect(() => {
    if (chatMessagesRef.current) {
      chatMessagesRef.current.scrollTop = chatMessagesRef.current.scrollHeight;
    }
  }, [chatStep]);

  const handleCardClick = (e: React.MouseEvent) => {
    if (!cardAnimDone || lightboxOpen) return;
    e.stopPropagation();
    setLightboxOpen(true);
  };

  const handlePhoneClick = () => {
    if (phoneLightbox) return;
    if (phoneBuzzing) {
      setPhoneBuzzing(false);
      if (phoneAudioRef.current) {
        phoneAudioRef.current.pause();
        phoneAudioRef.current.currentTime = 0;
      }
    }
    setPhoneLightbox(true);
  };

  const handleLightboxClose = () => {
    setLightboxClosing(true);
    setTimeout(() => {
      setLightboxOpen(false);
      setLightboxClosing(false);
      setCardFlipped(false);
    }, 300);
  };

  const handleLightboxCardClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCardFlipped((prev) => !prev);
  };

  useEffect(() => {
    if (loading) return;
    let i = 0;
    const interval = setInterval(() => {
      i++;
      setDisplayedText(fullText.slice(0, i));
      if (i >= fullText.length) {
        clearInterval(interval);
        setTimeout(() => setTextDone(true), 600);
        setTimeout(() => setTextVisible(false), 90000);
      }
    }, 60);
    return () => clearInterval(interval);
  }, [loading]);

  if (loading) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center bg-[#D5E897]">
        <div className="flex flex-col items-center gap-8">
          <Image
            src="/album/loading-animation.gif"
            alt="Loading"
            width={150}
            height={150}
            unoptimized
            className="rounded-2xl"
          />

          <div className="flex flex-col items-center gap-3">
            <p className="text-2xl text-[#4a5a2a] tracking-wider whitespace-nowrap">
              loading {dots.split("").join(" ")}
            </p>

            <div className="w-52 h-5 bg-white/50 rounded-full overflow-hidden border-2 border-[#4a5a2a]/20">
              <div
                className="h-full bg-[#4a5a2a]/40 rounded-full transition-all duration-300 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main
      className="flex flex-col items-center"
      style={{
        backgroundImage: "url('/album/background image.png')",
        backgroundRepeat: "repeat",
        overflow: scrollReady ? "visible" : "hidden",
        height: scrollReady ? "auto" : "100vh",
      }}
    >
      {/* First screen */}
      <section className="min-h-screen w-full flex flex-col items-center relative">
        <p
          className="text-3xl text-[#4a5a2a] text-center mt-12 mb-10"
          style={{
            opacity: textVisible ? 1 : 0,
            transition: "opacity 1.5s ease",
          }}
        >
          {displayedText}
          {!textDone && <span className="animate-pulse">|</span>}
        </p>

        {/* Envelope wrapper */}
        <div
          className="flex-1 flex items-center justify-center"
          style={{
            opacity: textDone ? 1 : 0,
            transform: textDone ? "translateY(0)" : "translateY(30px)",
            transition: "opacity 0.8s ease, transform 0.8s ease",
            width: "100%",
          }}
        >
        <div
          onClick={handleEnvelopeClick}
          className="relative"
          style={{
            width: 500,
            height: 430,
            cursor: envelopeOpen ? "default" : "pointer",
          }}
        >
          {/* Card sliding up */}
          <div
            className="absolute left-1/2 rounded-lg overflow-hidden"
            onClick={handleCardClick}
            style={{
              width: 440,
              height: 310,
              transform: "translate(-50%, 95px)",
              zIndex: envelopeOpen ? 3 : 1,
              cursor: cardAnimDone && !lightboxOpen ? "pointer" : "default",
              ...(envelopeOpen && {
                animation: "cardSlideUpDown 1.6s cubic-bezier(0.22, 1, 0.36, 1) 0.5s both",
              }),
            }}
          >
            <Image
              src="/album/front.png"
              alt="Birthday card"
              width={440}
              height={310}
              className="w-full h-full object-cover rounded-lg"
              unoptimized
            />
          </div>

          {/* Coin popping out */}
          <div
            ref={coinRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            style={{
              width: 90,
              height: 90,
              ...(cardAnimDone && coinScreenPos
                ? {
                    position: "fixed" as const,
                    left: coinScreenPos.x + coinOffset.x - 45,
                    top: coinScreenPos.y + coinOffset.y - 45,
                  }
                : {
                    position: "absolute" as const,
                    left: "50%",
                    top: "50%",
                    transform: envelopeOpen
                      ? `translate(calc(-50% + ${coinOffset.x}px), calc(-50% + ${coinOffset.y}px))`
                      : "translate(-50%, 20px)",
                  }),
              opacity: coinInserted ? 0 : envelopeOpen ? 1 : 0,
              transition: isDragging
                ? "none"
                : coinInserted
                  ? "left 0.4s ease, top 0.4s ease, opacity 0.4s ease 0.3s, transform 0.4s ease 0.3s"
                  : (() => {
                      const delay = !cardAnimDone && envelopeOpen ? "0.9s" : "0s";
                      return `transform 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) ${delay}, opacity 0.4s ease ${delay}, left 0.3s ease ${delay}, top 0.3s ease ${delay}`;
                    })(),
              zIndex: cardAnimDone ? 40 : 5,
              cursor: envelopeOpen && !coinInserted ? "grab" : "default",
              touchAction: "none",
              userSelect: "none",
              ...(coinInserted && { transform: "scale(0.3)" }),
            }}
          >
            <Image
              src="/album/coin.png"
              alt="Birthday coin"
              width={90}
              height={90}
              className="w-full h-full object-contain drop-shadow-lg"
              draggable={false}
              unoptimized
            />
            {envelopeOpen && !coinInserted && coinOffset.x === 0 && coinOffset.y === 0 && (
              <span
                className="absolute -bottom-7 left-1/2 -translate-x-1/2 text-sm text-[#4a5a2a] whitespace-nowrap"
                style={{ animation: "pulse 2s ease-in-out infinite" }}
              >
                drag me
              </span>
            )}
          </div>

          {/* Envelope SVG */}
          <svg
            viewBox="0 0 500 430"
            width="500"
            height="430"
            className="absolute top-0 left-0"
            style={{ zIndex: 2 }}
          >
            {/* Envelope body */}
            <rect
              x="10"
              y="88"
              width="480"
              height="332"
              rx="10"
              fill="#f5e6d0"
              stroke="#d4b896"
              strokeWidth="2"
            />

            {/* Inner shadow on body */}
            <rect
              x="13"
              y="91"
              width="474"
              height="326"
              rx="9"
              fill="none"
              stroke="#e8d5bc"
              strokeWidth="1"
            />

            {/* Bottom flap */}
            <polygon
              points="10,420 250,290 490,420"
              fill="#f0dcc4"
              stroke="#d4b896"
              strokeWidth="1"
            />

            {/* Left inner fold */}
            <polygon
              points="10,88 250,290 10,420"
              fill="#eedbc2"
              stroke="#d4b896"
              strokeWidth="0.5"
              opacity="0.5"
            />

            {/* Right inner fold */}
            <polygon
              points="490,88 250,290 490,420"
              fill="#eedbc2"
              stroke="#d4b896"
              strokeWidth="0.5"
              opacity="0.5"
            />
          </svg>

          {/* Top flap - separate so it rotates */}
          <svg
            viewBox="0 0 500 200"
            width="500"
            height="200"
            className="absolute top-0 left-0"
            style={{
              zIndex: envelopeOpen ? 0 : 3,
              transformOrigin: "50% 44%",
              transform: envelopeOpen ? "rotateX(180deg)" : "rotateX(0deg)",
              transition: "transform 0.6s ease-in-out",
            }}
          >
            <polygon
              points="10,88 250,200 490,88"
              fill="#faf0e4"
              stroke="#d4b896"
              strokeWidth="2"
            />
            {/* Flap inner line */}
            <polygon
              points="24,90 250,190 476,90"
              fill="none"
              stroke="#e8d5bc"
              strokeWidth="1"
            />
          </svg>

          {/* Pink heart */}
          <svg
            viewBox="0 0 60 56"
            width="70"
            height="65"
            className="absolute"
            style={{
              top: "55%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              zIndex: envelopeOpen ? 0 : 4,
              opacity: envelopeOpen ? 0 : 1,
              transition: "opacity 0.3s ease",
            }}
          >
            <path
              d="M30 54 C30 54 2 36 2 17 C2 7 10 0 20 0 C26 0 30 5 30 5 C30 5 34 0 40 0 C50 0 58 7 58 17 C58 36 30 54 30 54Z"
              fill="#f4a0b6"
              stroke="#e8879e"
              strokeWidth="1.5"
            />
            <ellipse
              cx="20"
              cy="14"
              rx="6"
              ry="4"
              fill="white"
              opacity="0.3"
              transform="rotate(-30 20 14)"
            />
          </svg>

          {/* Tap hint */}
          {!envelopeOpen && (
            <p
              className="absolute text-[#4a5a2a] text-xl"
              style={{
                bottom: -40,
                left: "50%",
                transform: "translateX(-50%)",
                whiteSpace: "nowrap",
                animation: "pulse 2s ease-in-out infinite",
              }}
            >
              tap to open
            </p>
          )}
        </div>
      </div>

        {/* Scroll indicator */}
        {scrollReady && (
          <div
            className="absolute bottom-8 left-0 right-0 flex flex-col items-center gap-2"
            style={{
              animation: "scrollHintFadeIn 1s ease forwards",
            }}
          >
            <span className="text-[#4a5a2a]/60 text-sm">scroll down</span>
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#4a5a2a"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ opacity: 0.6, animation: "scrollBounce 2s ease-in-out infinite" }}
            >
              <path d="M7 10l5 5 5-5" />
            </svg>
          </div>
        )}
      </section>

      {/* Second section */}
      <section
        className="min-h-screen w-full flex flex-col items-center justify-start pt-24"
        style={{
          opacity: scrollReady ? 1 : 0,
          transition: "opacity 0.8s ease",
        }}
      >
        <div className="flex items-start justify-center gap-12">
          <div className="flex flex-col items-center gap-16">
            {/* Coin slot */}
            <div ref={coinSlotRef} className="flex flex-col items-center gap-3">
              <svg width="180" height="250" viewBox="0 0 180 250">
                {/* Back plate shadow */}
                <rect x="14" y="14" width="156" height="228" rx="18" fill="#a89e8e" opacity="0.4" />
                {/* Back plate */}
                <rect x="8" y="6" width="164" height="228" rx="18" fill="#c8bda8" stroke="#b0a590" strokeWidth="2.5" />
                {/* Inner plate */}
                <rect x="22" y="20" width="136" height="200" rx="14" fill="#d9d0bc" stroke="#c4b8a2" strokeWidth="1.5" />
                {/* Shine */}
                <rect x="28" y="26" width="124" height="50" rx="10" fill="white" opacity="0.12" />
                {/* Slot surround */}
                <rect x="42" y="92" width="96" height="36" rx="8" fill="#b8ae98" stroke="#a09680" strokeWidth="1.5" />
                {/* Slot opening */}
                <rect x="50" y="102" width="80" height="12" rx="6" fill="#1a1a1a" />
                <rect x="54" y="105" width="72" height="6" rx="3" fill="#0a0a0a" />
                {/* Slot inner highlight */}
                <rect x="54" y="102" width="72" height="3" rx="1.5" fill="white" opacity="0.08" />
                {/* Down arrow guide */}
                <path d="M90 148 L80 162 L100 162 Z" fill="#a09680" opacity="0.5" />
                <path d="M90 166 L83 177 L97 177 Z" fill="#a09680" opacity="0.3" />
                {/* Corner screws */}
                <circle cx="40" cy="40" r="6" fill="#c0b6a0" stroke="#a89e88" strokeWidth="1.2" />
                <line x1="37" y1="40" x2="43" y2="40" stroke="#968c76" strokeWidth="1" />
                <line x1="40" y1="37" x2="40" y2="43" stroke="#968c76" strokeWidth="1" />
                <circle cx="140" cy="40" r="6" fill="#c0b6a0" stroke="#a89e88" strokeWidth="1.2" />
                <line x1="137" y1="40" x2="143" y2="40" stroke="#968c76" strokeWidth="1" />
                <line x1="140" y1="37" x2="140" y2="43" stroke="#968c76" strokeWidth="1" />
                <circle cx="40" cy="200" r="6" fill="#c0b6a0" stroke="#a89e88" strokeWidth="1.2" />
                <line x1="37" y1="200" x2="43" y2="200" stroke="#968c76" strokeWidth="1" />
                <line x1="40" y1="197" x2="40" y2="203" stroke="#968c76" strokeWidth="1" />
                <circle cx="140" cy="200" r="6" fill="#c0b6a0" stroke="#a89e88" strokeWidth="1.2" />
                <line x1="137" y1="200" x2="143" y2="200" stroke="#968c76" strokeWidth="1" />
                <line x1="140" y1="197" x2="140" y2="203" stroke="#968c76" strokeWidth="1" />
              </svg>
              {!coinInserted && (
                <span
                  className="text-[#4a5a2a] text-sm"
                  style={{ animation: "pulse 2s ease-in-out infinite" }}
                >
                  insert coin
                </span>
              )}
            </div>

            {/* Printer output */}
            <div className="flex flex-col items-center relative">
              {/* Printer slit - on top */}
              <svg width="320" height="20" viewBox="0 0 320 20" className="relative" style={{ zIndex: 2 }}>
                <rect x="10" y="2" width="300" height="16" rx="4" fill="#666" stroke="#555" strokeWidth="1.5" />
                <rect x="16" y="6" width="288" height="8" rx="3" fill="#333" />
                <rect x="16" y="6" width="288" height="3" rx="2" fill="white" opacity="0.08" />
              </svg>
              {/* Ticket sliding out from behind slit */}
              <div
                className="relative -mt-1 overflow-hidden"
                onClick={() => {
                  if (!ticketReady) return;
                  setTicketClicked(true);
                  setTicketLightbox(true);
                }}
                style={{
                  width: 300,
                  height: ticketVisible ? 320 : 0,
                  zIndex: 1,
                  cursor: ticketReady ? "pointer" : "default",
                }}
              >
                <div
                  style={{
                    animation: ticketVisible ? "ticketSlide 3s linear forwards" : "none",
                    transform: ticketVisible ? undefined : "translateY(-100%)",
                  }}
                >
                  <Image
                    src="/album/ticket.png"
                    alt="Ticket"
                    width={400}
                    height={300}
                    className="h-auto object-cover"
                    style={{ transform: "rotate(90deg)", transformOrigin: "center center", marginTop: 85, marginBottom: 85 }}
                    unoptimized
                  />
                </div>
              </div>
              {ticketReady && !ticketClicked && (
                <span
                  className="text-[#4a5a2a] text-sm mt-2"
                  style={{ animation: "pulse 2s ease-in-out infinite" }}
                >
                  tap to view
                </span>
              )}
            </div>
          </div>

          {/* Phone */}
          <div
            className="flex flex-col items-center gap-3 mt-4"
            onClick={handlePhoneClick}
            style={{
              cursor: ticketClicked ? "pointer" : "default",
              animation: phoneBuzzing ? "phoneBuzz 1.5s ease-in-out infinite" : "none",
              opacity: ticketClicked && !ticketLightbox ? 1 : 0,
              transition: "opacity 0.8s ease 0.3s",
            }}
          >
            <svg width="120" height="240" viewBox="0 0 120 240">
              {/* Phone body */}
              <rect x="2" y="2" width="116" height="236" rx="18" fill="#1c1c1e" stroke="#333" strokeWidth="1.5" />
              {/* Inner bezel */}
              <rect x="6" y="6" width="108" height="228" rx="15" fill="#2c2c2e" />
              {/* Screen */}
              <rect x="8" y="28" width="104" height="196" rx="3" fill={phoneBuzzing ? "#0a0a12" : "#000"} />
              {/* Screen glow when buzzing */}
              {phoneBuzzing && (
                <>
                  <rect x="8" y="28" width="104" height="196" rx="3" fill="#D5E897" opacity="0.08" />
                  {/* Notification bar */}
                  <rect x="16" y="80" width="88" height="52" rx="10" fill="#fff" opacity="0.08" />
                  <rect x="24" y="88" width="12" height="12" rx="6" fill="#D5E897" opacity="0.5" />
                  <rect x="42" y="89" width="50" height="4" rx="2" fill="#fff" opacity="0.2" />
                  <rect x="42" y="97" width="36" height="3" rx="1.5" fill="#fff" opacity="0.1" />
                  {/* Time */}
                  <text x="60" y="52" textAnchor="middle" fill="#fff" opacity="0.4" fontSize="14" fontFamily="sans-serif">9:41</text>
                </>
              )}
              {/* Screen on with chat preview after first open */}
              {!phoneBuzzing && chatStep > 0 && (
                <>
                  <rect x="8" y="28" width="104" height="196" rx="3" fill="#0a0a12" />
                  {/* Time */}
                  <text x="60" y="52" textAnchor="middle" fill="#fff" opacity="0.4" fontSize="14" fontFamily="sans-serif">9:41</text>
                  {/* Chat header bar */}
                  <rect x="8" y="60" width="104" height="1" fill="#fff" opacity="0.08" />
                  {/* Avatar */}
                  <circle cx="26" cy="46" r="8" fill="#D5E897" opacity="0.6" />
                  {/* Name placeholder */}
                  <rect x="38" y="42" width="40" height="4" rx="2" fill="#fff" opacity="0.25" />
                  <rect x="38" y="49" width="24" height="3" rx="1.5" fill="#4ade80" opacity="0.3" />
                  {/* Chat bubble previews */}
                  <rect x="14" y="70" width="56" height="14" rx="7" fill="#fff" opacity="0.08" />
                  <rect x="14" y="90" width="72" height="14" rx="7" fill="#fff" opacity="0.06" />
                  <rect x="14" y="110" width="48" height="14" rx="7" fill="#fff" opacity="0.05" />
                </>
              )}
              {/* Dynamic island */}
              <rect x="38" y="12" width="44" height="12" rx="6" fill="#000" />
              <circle cx="68" cy="18" r="3" fill="#1a1a2e" />
              <circle cx="68" cy="18" r="1.5" fill="#2a2a4e" opacity="0.6" />
              {/* Home indicator */}
              <rect x="40" y="230" width="40" height="4" rx="2" fill="#555" />
              {/* Side button - power */}
              <rect x="117" y="58" width="3" height="22" rx="1.5" fill="#333" />
              {/* Volume buttons */}
              <rect x="0" y="52" width="3" height="14" rx="1.5" fill="#333" />
              <rect x="0" y="72" width="3" height="14" rx="1.5" fill="#333" />
              {/* Silent switch */}
              <rect x="0" y="40" width="3" height="6" rx="1.5" fill="#333" />
            </svg>
            {(phoneBuzzing || chatStep > 0) && (
              <span
                className="text-[#4a5a2a] text-sm whitespace-nowrap"
                style={{ animation: "pulse 2s ease-in-out infinite" }}
              >
                {phoneBuzzing ? "tap to check" : "tap to open"}
              </span>
            )}
          </div>
        </div>
      </section>

      <div
        onClick={toggleMusic}
        className="fixed bottom-6 right-6 cursor-pointer"
        style={{ width: 100, height: 100 }}
      >
        {/* Tonearm */}
        <svg
          width="40"
          height="60"
          viewBox="0 0 30 45"
          className="absolute -top-2 right-0 z-10"
          style={{
            transformOrigin: "22px 5px",
            transform: playing ? "rotate(20deg)" : "rotate(0deg)",
            transition: "transform 0.5s ease",
          }}
        >
          {/* Pivot base */}
          <circle cx="22" cy="5" r="5" fill="#888" />
          <circle cx="22" cy="5" r="3" fill="#aaa" />
          {/* Arm */}
          <line x1="22" y1="5" x2="5" y2="38" stroke="#999" strokeWidth="2.5" strokeLinecap="round" />
          {/* Headshell */}
          <line x1="5" y1="38" x2="3" y2="44" stroke="#777" strokeWidth="3" strokeLinecap="round" />
          {/* Stylus */}
          <circle cx="3" cy="44" r="1.5" fill="#555" />
        </svg>

        {/* Vinyl disc */}
        <svg
          width="80"
          height="80"
          viewBox="0 0 100 100"
          className="absolute bottom-0 left-0"
          style={{
            animationName: "spin",
            animationDuration: "2s",
            animationTimingFunction: "linear",
            animationIterationCount: "infinite",
            animationPlayState: playing ? "running" : "paused",
          }}
        >
          {/* Outer disc */}
          <circle cx="50" cy="50" r="48" fill="#1a1a1a" />
          <circle cx="50" cy="50" r="46" fill="#222" />

          {/* Grooves */}
          <circle cx="50" cy="50" r="40" fill="none" stroke="#2a2a2a" strokeWidth="1" />
          <circle cx="50" cy="50" r="36" fill="none" stroke="#1e1e1e" strokeWidth="0.5" />
          <circle cx="50" cy="50" r="33" fill="none" stroke="#2a2a2a" strokeWidth="1" />
          <circle cx="50" cy="50" r="29" fill="none" stroke="#1e1e1e" strokeWidth="0.5" />
          <circle cx="50" cy="50" r="26" fill="none" stroke="#2a2a2a" strokeWidth="1" />
          <circle cx="50" cy="50" r="22" fill="none" stroke="#1e1e1e" strokeWidth="0.5" />

          {/* Shine highlight */}
          <ellipse cx="38" cy="38" rx="18" ry="14" fill="white" opacity="0.06" transform="rotate(-30 38 38)" />

          {/* Label */}
          <circle cx="50" cy="50" r="15" fill="#D5E897" />
          <circle cx="50" cy="50" r="13" fill="#c5d887" />

          {/* Center hole */}
          <circle cx="50" cy="50" r="3" fill="#1a1a1a" />
        </svg>
      </div>

      {/* Phone Lightbox - Chat */}
      {phoneLightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center"
          onClick={() => {
            setPhoneLightboxClosing(true);
            setTimeout(() => {
              setPhoneLightbox(false);
              setPhoneLightboxClosing(false);
            }, 300);
          }}
          style={{
            backgroundColor: "rgba(0, 0, 0, 0.85)",
            backdropFilter: "blur(12px)",
            animation: phoneLightboxClosing
              ? "lightboxFadeOut 0.3s ease forwards"
              : "lightboxFadeIn 0.3s ease forwards",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex flex-col"
            style={{
              width: "min(380px, 85vw)",
              aspectRatio: "9 / 19.5",
              background: "#000",
              borderRadius: 32,
              border: "3px solid #333",
              overflow: "hidden",
              animation: phoneLightboxClosing
                ? "lightboxZoomOut 0.3s ease forwards"
                : "lightboxZoomIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) forwards",
            }}
          >
            {/* Status bar */}
            <div className="flex items-center justify-between px-6 pt-3 pb-1" style={{ fontFamily: "sans-serif" }}>
              <span className="text-white/50 text-xs">9:41</span>
              <div className="flex items-center gap-1.5">
                <svg width="14" height="10" viewBox="0 0 16 12" fill="white" opacity="0.4">
                  <rect x="0" y="8" width="3" height="4" rx="0.5" />
                  <rect x="4.5" y="5" width="3" height="7" rx="0.5" />
                  <rect x="9" y="2" width="3" height="10" rx="0.5" />
                  <rect x="13" y="0" width="3" height="12" rx="0.5" />
                </svg>
                <svg width="22" height="10" viewBox="0 0 24 12" fill="none" stroke="white" opacity="0.4" strokeWidth="1">
                  <rect x="0.5" y="0.5" width="20" height="11" rx="2" />
                  <rect x="2" y="2" width="14" height="8" rx="1" fill="white" opacity="0.4" />
                </svg>
              </div>
            </div>

            {/* Chat header */}
            <div className="flex items-center gap-3 px-4 py-2" style={{ borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
              <button
                onClick={() => {
                  setPhoneLightboxClosing(true);
                  setTimeout(() => {
                    setPhoneLightbox(false);
                    setPhoneLightboxClosing(false);
                  }, 300);
                }}
                className="text-blue-400 cursor-pointer"
                style={{ fontFamily: "sans-serif", fontSize: 22, lineHeight: 1 }}
              >
                &lsaquo;
              </button>
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold" style={{ background: "#D5E897", color: "#2a3518" }}>
                bf
              </div>
              <div>
                <p className="text-white text-sm font-medium" style={{ fontFamily: "sans-serif" }}>best friend</p>
                <p className="text-green-400 text-xs" style={{ fontFamily: "sans-serif" }}>online</p>
              </div>
            </div>

            {/* Messages area */}
            <div ref={chatMessagesRef} className="flex-1 flex flex-col gap-2.5 px-4 py-4 overflow-y-auto">
              {/* Typing → "hi sofi!" */}
              {chatStep === 0 && (
                <div className="flex items-end gap-2" style={{ animation: "lightboxFadeIn 0.3s ease forwards" }}>
                  <div className="w-6 h-6 rounded-full flex-shrink-0 flex items-center justify-center font-bold" style={{ background: "#D5E897", color: "#2a3518", fontSize: 8 }}>bf</div>
                  <div className="rounded-2xl px-4 py-3 flex gap-1.5" style={{ background: "rgba(255,255,255,0.12)" }}>
                    <span className="w-2 h-2 rounded-full bg-white/50" style={{ animation: "typingDot 1.4s ease-in-out infinite 0s" }} />
                    <span className="w-2 h-2 rounded-full bg-white/50" style={{ animation: "typingDot 1.4s ease-in-out infinite 0.2s" }} />
                    <span className="w-2 h-2 rounded-full bg-white/50" style={{ animation: "typingDot 1.4s ease-in-out infinite 0.4s" }} />
                  </div>
                </div>
              )}
              {chatStep >= 1 && (
                <div className="flex items-end gap-2" style={{ animation: chatStep === 1 ? "lightboxFadeIn 0.3s ease forwards" : undefined }}>
                  <div className="w-6 h-6 rounded-full flex-shrink-0 flex items-center justify-center font-bold" style={{ background: "#D5E897", color: "#2a3518", fontSize: 8 }}>bf</div>
                  <div className="rounded-2xl rounded-bl-sm px-3.5 py-2.5" style={{ background: "rgba(255,255,255,0.12)", maxWidth: "75%" }}>
                    <p className="text-white text-sm" style={{ fontFamily: "sans-serif" }}>hi sofi!</p>
                  </div>
                </div>
              )}

              {/* Typing → "I hope you liked my little gift for you!" */}
              {chatStep === 2 && (
                <div className="flex items-end gap-2" style={{ animation: "lightboxFadeIn 0.3s ease forwards" }}>
                  <div className="w-6 h-6 rounded-full flex-shrink-0 invisible">bf</div>
                  <div className="rounded-2xl px-4 py-3 flex gap-1.5" style={{ background: "rgba(255,255,255,0.12)" }}>
                    <span className="w-2 h-2 rounded-full bg-white/50" style={{ animation: "typingDot 1.4s ease-in-out infinite 0s" }} />
                    <span className="w-2 h-2 rounded-full bg-white/50" style={{ animation: "typingDot 1.4s ease-in-out infinite 0.2s" }} />
                    <span className="w-2 h-2 rounded-full bg-white/50" style={{ animation: "typingDot 1.4s ease-in-out infinite 0.4s" }} />
                  </div>
                </div>
              )}
              {chatStep >= 3 && (
                <div className="flex items-end gap-2" style={{ animation: chatStep === 3 ? "lightboxFadeIn 0.3s ease forwards" : undefined }}>
                  <div className="w-6 h-6 rounded-full flex-shrink-0 invisible">bf</div>
                  <div className="rounded-2xl rounded-bl-sm px-3.5 py-2.5" style={{ background: "rgba(255,255,255,0.12)", maxWidth: "80%" }}>
                    <p className="text-white text-sm" style={{ fontFamily: "sans-serif" }}>I hope you liked my little gift for you!</p>
                  </div>
                </div>
              )}

              {/* Typing → "So do you wanna go on a date..." */}
              {chatStep === 4 && (
                <div className="flex items-end gap-2" style={{ animation: "lightboxFadeIn 0.3s ease forwards" }}>
                  <div className="w-6 h-6 rounded-full flex-shrink-0 invisible">bf</div>
                  <div className="rounded-2xl px-4 py-3 flex gap-1.5" style={{ background: "rgba(255,255,255,0.12)" }}>
                    <span className="w-2 h-2 rounded-full bg-white/50" style={{ animation: "typingDot 1.4s ease-in-out infinite 0s" }} />
                    <span className="w-2 h-2 rounded-full bg-white/50" style={{ animation: "typingDot 1.4s ease-in-out infinite 0.2s" }} />
                    <span className="w-2 h-2 rounded-full bg-white/50" style={{ animation: "typingDot 1.4s ease-in-out infinite 0.4s" }} />
                  </div>
                </div>
              )}
              {chatStep >= 5 && (
                <div className="flex items-end gap-2" style={{ animation: chatStep === 5 ? "lightboxFadeIn 0.3s ease forwards" : undefined }}>
                  <div className="w-6 h-6 rounded-full flex-shrink-0 invisible">bf</div>
                  <div className="rounded-2xl rounded-bl-sm px-3.5 py-2.5" style={{ background: "rgba(255,255,255,0.12)", maxWidth: "85%" }}>
                    <p className="text-white text-sm" style={{ fontFamily: "sans-serif" }}>So do you wanna go on a date with me on your birthday? hehe</p>
                  </div>
                </div>
              )}

              {/* Typing → Photo (text-photo1.jpg) */}
              {chatStep === 6 && (
                <div className="flex items-end gap-2" style={{ animation: "lightboxFadeIn 0.3s ease forwards" }}>
                  <div className="w-6 h-6 rounded-full flex-shrink-0 invisible">bf</div>
                  <div className="rounded-2xl px-4 py-3 flex gap-1.5" style={{ background: "rgba(255,255,255,0.12)" }}>
                    <span className="w-2 h-2 rounded-full bg-white/50" style={{ animation: "typingDot 1.4s ease-in-out infinite 0s" }} />
                    <span className="w-2 h-2 rounded-full bg-white/50" style={{ animation: "typingDot 1.4s ease-in-out infinite 0.2s" }} />
                    <span className="w-2 h-2 rounded-full bg-white/50" style={{ animation: "typingDot 1.4s ease-in-out infinite 0.4s" }} />
                  </div>
                </div>
              )}
              {chatStep >= 7 && (
                <div className="flex items-end gap-2" style={{ animation: chatStep === 7 ? "lightboxFadeIn 0.3s ease forwards" : undefined }}>
                  <div className="w-6 h-6 rounded-full flex-shrink-0 invisible">bf</div>
                  <div className="rounded-2xl rounded-bl-sm overflow-hidden" style={{ maxWidth: "75%" }}>
                    <Image src="/album/text-photo1.jpg" alt="Photo" width={220} height={220} className="object-cover" style={{ display: "block" }} unoptimized />
                  </div>
                </div>
              )}

              {/* User reply: "sure!" */}
              {chatStep >= 8 && chatStep < 20 && (
                <div className="flex justify-end" style={{ animation: chatStep === 8 ? "lightboxFadeIn 0.3s ease forwards" : undefined }}>
                  <div className="rounded-2xl rounded-br-sm px-3.5 py-2.5" style={{ background: "#D5E897", maxWidth: "75%" }}>
                    <p className="text-sm font-medium" style={{ color: "#2a3518", fontFamily: "sans-serif" }}>sure!</p>
                  </div>
                </div>
              )}

              {/* Typing → "yay! heres your itinerary..." */}
              {chatStep === 8 && (
                <div className="flex items-end gap-2" style={{ animation: "lightboxFadeIn 0.3s ease forwards" }}>
                  <div className="w-6 h-6 rounded-full flex-shrink-0 flex items-center justify-center font-bold" style={{ background: "#D5E897", color: "#2a3518", fontSize: 8 }}>bf</div>
                  <div className="rounded-2xl px-4 py-3 flex gap-1.5" style={{ background: "rgba(255,255,255,0.12)" }}>
                    <span className="w-2 h-2 rounded-full bg-white/50" style={{ animation: "typingDot 1.4s ease-in-out infinite 0s" }} />
                    <span className="w-2 h-2 rounded-full bg-white/50" style={{ animation: "typingDot 1.4s ease-in-out infinite 0.2s" }} />
                    <span className="w-2 h-2 rounded-full bg-white/50" style={{ animation: "typingDot 1.4s ease-in-out infinite 0.4s" }} />
                  </div>
                </div>
              )}
              {chatStep >= 9 && chatStep < 20 && (
                <div className="flex items-end gap-2" style={{ animation: chatStep === 9 ? "lightboxFadeIn 0.3s ease forwards" : undefined }}>
                  <div className="w-6 h-6 rounded-full flex-shrink-0 flex items-center justify-center font-bold" style={{ background: "#D5E897", color: "#2a3518", fontSize: 8 }}>bf</div>
                  <div className="rounded-2xl rounded-bl-sm px-3.5 py-2.5" style={{ background: "rgba(255,255,255,0.12)", maxWidth: "85%" }}>
                    <p className="text-white text-sm" style={{ fontFamily: "sans-serif" }}>yay! heres your itinerary, wear your best outfit!</p>
                  </div>
                </div>
              )}

              {/* Typing → Itinerary photo */}
              {chatStep === 10 && (
                <div className="flex items-end gap-2" style={{ animation: "lightboxFadeIn 0.3s ease forwards" }}>
                  <div className="w-6 h-6 rounded-full flex-shrink-0 invisible">bf</div>
                  <div className="rounded-2xl px-4 py-3 flex gap-1.5" style={{ background: "rgba(255,255,255,0.12)" }}>
                    <span className="w-2 h-2 rounded-full bg-white/50" style={{ animation: "typingDot 1.4s ease-in-out infinite 0s" }} />
                    <span className="w-2 h-2 rounded-full bg-white/50" style={{ animation: "typingDot 1.4s ease-in-out infinite 0.2s" }} />
                    <span className="w-2 h-2 rounded-full bg-white/50" style={{ animation: "typingDot 1.4s ease-in-out infinite 0.4s" }} />
                  </div>
                </div>
              )}
              {chatStep >= 11 && chatStep < 20 && (
                <div className="flex items-end gap-2" style={{ animation: chatStep === 11 ? "lightboxFadeIn 0.3s ease forwards" : undefined }}>
                  <div className="w-6 h-6 rounded-full flex-shrink-0 invisible">bf</div>
                  <div
                    className="rounded-2xl rounded-bl-sm overflow-hidden cursor-pointer transition-transform hover:scale-[1.02] active:scale-95"
                    style={{ maxWidth: "75%" }}
                    onClick={() => setItineraryLightbox(true)}
                  >
                    <Image src="/album/itinerary.png" alt="Itinerary" width={200} height={340} className="object-cover" style={{ display: "block" }} unoptimized />
                  </div>
                </div>
              )}

              {/* "nah" flow */}
              {chatStep >= 20 && (
                <div className="flex justify-end" style={{ animation: chatStep === 20 ? "lightboxFadeIn 0.3s ease forwards" : undefined }}>
                  <div className="rounded-2xl rounded-br-sm px-3.5 py-2.5" style={{ background: "#D5E897", maxWidth: "75%" }}>
                    <p className="text-sm font-medium" style={{ color: "#2a3518", fontFamily: "sans-serif" }}>nah</p>
                  </div>
                </div>
              )}
              {chatStep === 20 && (
                <div className="flex items-end gap-2" style={{ animation: "lightboxFadeIn 0.3s ease forwards" }}>
                  <div className="w-6 h-6 rounded-full flex-shrink-0 flex items-center justify-center font-bold" style={{ background: "#D5E897", color: "#2a3518", fontSize: 8 }}>bf</div>
                  <div className="rounded-2xl px-4 py-3 flex gap-1.5" style={{ background: "rgba(255,255,255,0.12)" }}>
                    <span className="w-2 h-2 rounded-full bg-white/50" style={{ animation: "typingDot 1.4s ease-in-out infinite 0s" }} />
                    <span className="w-2 h-2 rounded-full bg-white/50" style={{ animation: "typingDot 1.4s ease-in-out infinite 0.2s" }} />
                    <span className="w-2 h-2 rounded-full bg-white/50" style={{ animation: "typingDot 1.4s ease-in-out infinite 0.4s" }} />
                  </div>
                </div>
              )}
              {chatStep >= 21 && (
                <div className="flex items-end gap-2" style={{ animation: chatStep === 21 ? "lightboxFadeIn 0.3s ease forwards" : undefined }}>
                  <div className="w-6 h-6 rounded-full flex-shrink-0 flex items-center justify-center font-bold" style={{ background: "#D5E897", color: "#2a3518", fontSize: 8 }}>bf</div>
                  <div className="rounded-2xl rounded-bl-sm px-3.5 py-2.5" style={{ background: "rgba(255,255,255,0.12)", maxWidth: "75%" }}>
                    <p className="text-white text-sm" style={{ fontFamily: "sans-serif" }}>WHAT WHY?! )):</p>
                  </div>
                </div>
              )}
              {chatStep === 22 && (
                <div className="flex items-end gap-2" style={{ animation: "lightboxFadeIn 0.3s ease forwards" }}>
                  <div className="w-6 h-6 rounded-full flex-shrink-0 invisible">bf</div>
                  <div className="rounded-2xl px-4 py-3 flex gap-1.5" style={{ background: "rgba(255,255,255,0.12)" }}>
                    <span className="w-2 h-2 rounded-full bg-white/50" style={{ animation: "typingDot 1.4s ease-in-out infinite 0s" }} />
                    <span className="w-2 h-2 rounded-full bg-white/50" style={{ animation: "typingDot 1.4s ease-in-out infinite 0.2s" }} />
                    <span className="w-2 h-2 rounded-full bg-white/50" style={{ animation: "typingDot 1.4s ease-in-out infinite 0.4s" }} />
                  </div>
                </div>
              )}
              {chatStep >= 23 && (
                <div className="flex items-end gap-2" style={{ animation: chatStep === 23 ? "lightboxFadeIn 0.3s ease forwards" : undefined }}>
                  <div className="w-6 h-6 rounded-full flex-shrink-0 invisible">bf</div>
                  <div className="rounded-2xl rounded-bl-sm overflow-hidden" style={{ maxWidth: "75%" }}>
                    <Image src="/album/text-photo2.jpg" alt="Photo" width={220} height={220} className="object-cover" style={{ display: "block" }} unoptimized />
                  </div>
                </div>
              )}

              {/* sure! / nah buttons */}
              {chatStep === 7 && (
                <div className="flex justify-center gap-3 pt-2" style={{ animation: "lightboxFadeIn 0.4s ease forwards" }}>
                  <button
                    onClick={() => setChatStep(8)}
                    className="px-8 py-2.5 rounded-full text-sm font-medium cursor-pointer transition-transform hover:scale-105 active:scale-95"
                    style={{ background: "#D5E897", color: "#2a3518", fontFamily: "sans-serif" }}
                  >
                    sure!
                  </button>
                  <button
                    onClick={() => setChatStep(20)}
                    className="px-8 py-2.5 rounded-full text-sm font-medium cursor-pointer transition-transform hover:scale-105 active:scale-95"
                    style={{ background: "rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.6)", fontFamily: "sans-serif" }}
                  >
                    nah
                  </button>
                </div>
              )}
            </div>

            {/* Home indicator */}
            <div className="flex justify-center pb-2">
              <div className="w-32 h-1 rounded-full bg-white/30" />
            </div>
          </div>
        </div>
      )}

      {/* Boo Hoo Page */}
      {booHooVisible && (
        <div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-8"
          style={{
            background: "#D5E897",
            animation: "booHooFadeIn 0.5s ease forwards",
          }}
        >
          <Image
            src="/album/sad.gif"
            alt="Sad"
            width={180}
            height={180}
            unoptimized
            className="rounded-2xl"
          />

          <p className="text-[#4a5a2a] text-4xl">boo hoo..</p>

          <button
            onClick={() => {
              setBooHooVisible(false);
              setChatStep(7);
            }}
            className="px-8 py-3 rounded-full text-lg cursor-pointer transition-transform hover:scale-105 active:scale-95"
            style={{ background: "#4a5a2a", color: "#D5E897" }}
          >
            try again
          </button>
        </div>
      )}

      {/* Itinerary Lightbox (over phone) */}
      {itineraryLightbox && (
        <div
          className="fixed inset-0 flex items-center justify-center"
          style={{
            zIndex: 60,
            backgroundColor: "rgba(0, 0, 0, 0.8)",
            backdropFilter: "blur(8px)",
            animation: itineraryLightboxClosing
              ? "lightboxFadeOut 0.3s ease forwards"
              : "lightboxFadeIn 0.3s ease forwards",
          }}
          onClick={() => {
            setItineraryLightboxClosing(true);
            setTimeout(() => {
              setItineraryLightbox(false);
              setItineraryLightboxClosing(false);
            }, 300);
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative"
            style={{
              animation: itineraryLightboxClosing
                ? "lightboxZoomOut 0.3s ease forwards"
                : "lightboxZoomIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) forwards",
            }}
          >
            <button
              onClick={() => {
                setItineraryLightboxClosing(true);
                setTimeout(() => {
                  setItineraryLightbox(false);
                  setItineraryLightboxClosing(false);
                }, 300);
              }}
              className="absolute -top-4 -right-4 w-9 h-9 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white text-xl hover:bg-white/40 transition-colors cursor-pointer"
              style={{ zIndex: 10 }}
            >
              &times;
            </button>
            <Image
              src="/album/itinerary.png"
              alt="Birthday itinerary"
              width={500}
              height={850}
              className="rounded-2xl drop-shadow-2xl"
              style={{ maxWidth: "90vw", maxHeight: "90vh", objectFit: "contain" }}
              unoptimized
            />
          </div>
        </div>
      )}

      {/* Ticket Lightbox */}
      {ticketLightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center"
          onClick={() => {
            setTicketLightboxClosing(true);
            setTimeout(() => {
              setTicketLightbox(false);
              setTicketLightboxClosing(false);
              if (!phoneBuzzing && ticketClicked) {
                setPhoneBuzzing(true);
                phoneAudioRef.current = new Audio("/phone.mp3");
                phoneAudioRef.current.play();
              }
            }, 300);
          }}
          style={{
            backgroundColor: "rgba(0, 0, 0, 0.7)",
            backdropFilter: "blur(8px)",
            animation: ticketLightboxClosing
              ? "lightboxFadeOut 0.3s ease forwards"
              : "lightboxFadeIn 0.3s ease forwards",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative"
            style={{
              animation: ticketLightboxClosing
                ? "lightboxZoomOut 0.3s ease forwards"
                : "lightboxZoomIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) forwards",
            }}
          >
            <button
              onClick={() => {
                setTicketLightboxClosing(true);
                setTimeout(() => {
                  setTicketLightbox(false);
                  setTicketLightboxClosing(false);
                  if (!phoneBuzzing && ticketClicked) {
                    setPhoneBuzzing(true);
                    phoneAudioRef.current = new Audio("/phone.mp3");
                    phoneAudioRef.current.play();
                  }
                }, 300);
              }}
              className="absolute -top-4 -right-4 w-9 h-9 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white text-xl hover:bg-white/40 transition-colors cursor-pointer"
              style={{ zIndex: 10 }}
            >
              &times;
            </button>
            <Image
              src="/album/ticket.png"
              alt="Ticket"
              width={800}
              height={600}
              className="rounded-2xl drop-shadow-2xl"
              style={{ maxWidth: "90vw", maxHeight: "90vh", objectFit: "contain", transform: "rotate(90deg)" }}
              unoptimized
            />
          </div>
        </div>
      )}

      {/* Card Lightbox */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center"
          onClick={handleLightboxClose}
          style={{
            backgroundColor: "rgba(0, 0, 0, 0.7)",
            backdropFilter: "blur(8px)",
            animation: lightboxClosing
              ? "lightboxFadeOut 0.3s ease forwards"
              : "lightboxFadeIn 0.3s ease forwards",
          }}
        >
          <div
            onClick={handleLightboxCardClick}
            style={{
              perspective: 1200,
              cursor: "pointer",
              animation: lightboxClosing
                ? "lightboxZoomOut 0.3s ease forwards"
                : "lightboxZoomIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) forwards",
            }}
          >
            <div
              style={{
                width: "min(880px, 90vw)",
                aspectRatio: "440 / 310",
                position: "relative",
                transformStyle: "preserve-3d",
                transition: "transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)",
                transform: cardFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
              }}
            >
              {/* Front */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  backfaceVisibility: "hidden",
                }}
              >
                <Image
                  src="/album/front.png"
                  alt="Birthday card front"
                  fill
                  className="rounded-2xl drop-shadow-2xl object-cover"
                  unoptimized
                />
              </div>
              {/* Back */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  backfaceVisibility: "hidden",
                  transform: "rotateY(180deg)",
                }}
              >
                <Image
                  src="/album/back.png"
                  alt="Birthday card back"
                  fill
                  className="rounded-2xl drop-shadow-2xl object-cover"
                  unoptimized
                />
              </div>
            </div>
            <p
              className="text-white/60 text-center mt-4 text-sm"
              style={{
                animation: "pulse 2s ease-in-out infinite",
              }}
            >
              {cardFlipped ? "tap to see front" : "tap to flip"}
            </p>
          </div>
        </div>
      )}
    </main>
  );
}
