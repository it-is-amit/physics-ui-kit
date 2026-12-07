"use client";

import { Archive, Bell, ChevronRight, Search, Star } from "lucide-react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useRef, type CSSProperties, type PointerEvent } from "react";

const messages = [
  { from: "Maya Chen", subject: "The motion feels right", preview: "A tiny detail: the release follows the gesture.", color: "#ff8364" },
  { from: "Rohan Shah", subject: "Inbox prototype", preview: "Can we try the 60% snap on mobile?", color: "#7eb5ff" },
  { from: "Kinetix team", subject: "Revision one shipped", preview: "No fake physics. Just useful movement.", color: "#b7d95e" },
];

export function HeroProductShot() {
  const ref = useRef<HTMLDivElement>(null);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springX = useSpring(rotateX, { stiffness: 150, damping: 22 });
  const springY = useSpring(rotateY, { stiffness: 150, damping: 22 });
  const glowX = useTransform(springY, [-8, 8], [35, 65]);

  function move(event: PointerEvent<HTMLDivElement>) {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    rotateY.set(((event.clientX - rect.left) / rect.width - 0.5) * 10);
    rotateX.set(-((event.clientY - rect.top) / rect.height - 0.5) * 8);
  }

  function leave() {
    rotateX.set(0);
    rotateY.set(0);
  }

  return (
    <motion.div
      ref={ref}
      className="product-shot"
      style={{ rotateX: springX, rotateY: springY, "--glow-position": glowX } as CSSProperties}
      onPointerMove={move}
      onPointerLeave={leave}
    >
      <div className="product-shot__chrome">
        <div className="product-shot__dots"><i /><i /><i /></div>
        <span>inbox / today</span>
        <Bell aria-hidden="true" size={14} />
      </div>
      <div className="product-shot__toolbar">
        <div className="product-shot__brand"><span>K</span> inbox</div>
        <div className="product-shot__search"><Search aria-hidden="true" size={13} /> Search messages</div>
        <div className="product-shot__avatar">AV</div>
      </div>
      <div className="product-shot__body">
        <aside>
          <span className="product-shot__nav-active"><Archive aria-hidden="true" size={13} /> Inbox <b>12</b></span>
          <span><Star aria-hidden="true" size={13} /> Starred</span>
          <span>Drafts <b>3</b></span>
        </aside>
        <div className="product-shot__inbox-main">
          <div className="product-shot__heading">
            <div><p>Tuesday, 07 December</p><h2>Good morning, Amit.</h2></div>
            <span className="mono-label">12 unread</span>
          </div>
          <div className="product-shot__messages">
            {messages.map((message, index) => (
              <motion.div key={message.from} className="product-message" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + index * 0.1 }}>
                <span className="product-message__avatar" style={{ background: message.color }}>{message.from.split(" ").map((part) => part[0]).join("")}</span>
                <div className="product-message__copy">
                  <div><b>{message.from}</b><time>10:{24 - index * 5} AM</time></div>
                  <strong>{message.subject}</strong>
                  <p>{message.preview}</p>
                </div>
                <ChevronRight aria-hidden="true" size={14} />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
