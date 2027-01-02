"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

interface MagneticButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  href?: string;
  external?: boolean;
  onClick?: () => void;
  className?: string;
  type?: "button" | "submit";
  fullWidth?: boolean;
}

export function MagneticButton({
  children,
  variant = "primary",
  href,
  external = false,
  onClick,
  className = "",
  type = "button",
  fullWidth = false,
}: MagneticButtonProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 260, damping: 20, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 260, damping: 20, mass: 0.4 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || e.pointerType !== "mouse" || !wrapperRef.current) return;
    const rect = wrapperRef.current.getBoundingClientRect();
    const offsetX = e.clientX - (rect.left + rect.width / 2);
    const offsetY = e.clientY - (rect.top + rect.height / 2);
    rawX.set(offsetX * 0.16);
    rawY.set(offsetY * 0.16);
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const isPrimary = variant === "primary";

  const surfaceClass = isPrimary
    ? "bg-[#0A0A0A] text-[#FFFFFF] hover:bg-[#1C1C1F] dark:bg-[#F8F9FA] dark:text-[#0A0A0A] dark:hover:bg-[#E4E4E7]"
    : "bg-[#FFFFFF] text-[#0A0A0A] border border-[#E4E4E7] hover:border-[#0A0A0A] dark:bg-[#141416] dark:text-[#F8F9FA] dark:border-[#27272A] dark:hover:border-[#F8F9FA]";

  const iconBubbleClass = isPrimary
    ? "bg-[#C25934] text-[#FFFFFF]"
    : "bg-[#F8F9FA] text-[#0A0A0A] dark:bg-[#0A0A0A] dark:text-[#F8F9FA]";

  const sharedClasses = `group inline-flex ${
    fullWidth ? "w-full justify-between" : "justify-center"
  } items-center gap-3.5 rounded-full pl-6 pr-2 py-2 text-sm font-semibold whitespace-nowrap active:scale-[0.97] transition-[background-color,border-color,color,transform] duration-200 cursor-pointer ${surfaceClass} ${className}`;

  const innerContent = (
    <>
      <span>{children}</span>
      <span
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105 ${iconBubbleClass}`}
        aria-hidden="true"
      >
        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>
    </>
  );

  return (
    <motion.div
      ref={wrapperRef}
      style={{ x, y }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={fullWidth ? "w-full" : "inline-flex"}
    >
      {href ? (
        external || href.startsWith("#") ? (
          <a
            href={href}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            className={sharedClasses}
          >
            {innerContent}
          </a>
        ) : (
          <Link href={href} className={sharedClasses}>
            {innerContent}
          </Link>
        )
      ) : (
        <button type={type} onClick={onClick} className={sharedClasses}>
          {innerContent}
        </button>
      )}
    </motion.div>
  );
}
