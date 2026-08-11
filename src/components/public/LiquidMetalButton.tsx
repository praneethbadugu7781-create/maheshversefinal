'use client';

import React, { useState, useRef, useEffect } from 'react';
import { ArrowUpRight } from 'lucide-react';

interface LiquidMetalButtonProps {
  label?: string;
  onClick?: () => void;
  className?: string;
  showArrow?: boolean;
}

export default function LiquidMetalButton({
  label = 'ENQUIRE NOW',
  onClick,
  className = '',
  showArrow = true,
}: LiquidMetalButtonProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [ripples, setRipples] = useState<Array<{ x: number; y: number; id: number }>>([]);
  const shaderRef = useRef<HTMLDivElement>(null);
  const shaderMount = useRef<any>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const rippleId = useRef(0);

  useEffect(() => {
    const styleId = 'shader-canvas-style-mrv-v2';
    if (!document.getElementById(styleId)) {
      const style = document.createElement('style');
      style.id = styleId;
      style.textContent = `
        .shader-container-mrv-v2 canvas {
          width: 100% !important;
          height: 100% !important;
          display: block !important;
          position: absolute !important;
          top: 0 !important;
          left: 0 !important;
          border-radius: 100px !important;
          opacity: 0.85 !important;
        }
        @keyframes ripple-mrv-v2 {
          0% {
            transform: translate(-50%, -50%) scale(0);
            opacity: 0.7;
          }
          100% {
            transform: translate(-50%, -50%) scale(4);
            opacity: 0;
          }
        }
      `;
      document.head.appendChild(style);
    }

    const loadShader = async () => {
      try {
        const { liquidMetalFragmentShader, ShaderMount } = await import('@paper-design/shaders');

        if (shaderRef.current) {
          if (shaderMount.current?.destroy) {
            shaderMount.current.destroy();
          }

          shaderMount.current = new ShaderMount(
            shaderRef.current,
            liquidMetalFragmentShader,
            {
              u_repetition: 4,
              u_softness: 0.4,
              u_shiftRed: 0.15,
              u_shiftBlue: 0.15,
              u_distortion: 0.2,
              u_contour: 0.1,
              u_angle: 45,
              u_scale: 6,
              u_shape: 1,
              u_offsetX: 0.1,
              u_offsetY: -0.1,
            },
            undefined,
            0.8
          );
        }
      } catch (error) {
        console.error('Failed to load shader:', error);
      }
    };

    loadShader();

    return () => {
      if (shaderMount.current?.destroy) {
        shaderMount.current.destroy();
        shaderMount.current = null;
      }
    };
  }, []);

  const handleMouseEnter = () => {
    setIsHovered(true);
    shaderMount.current?.setSpeed?.(1.5);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setIsPressed(false);
    shaderMount.current?.setSpeed?.(0.6);
  };

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (shaderMount.current?.setSpeed) {
      shaderMount.current.setSpeed(3.0);
      setTimeout(() => {
        if (isHovered) {
          shaderMount.current?.setSpeed?.(1.5);
        } else {
          shaderMount.current?.setSpeed?.(0.6);
        }
      }, 400);
    }

    if (buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const ripple = { x, y, id: rippleId.current++ };

      setRipples((prev) => [...prev, ripple]);
      setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== ripple.id));
      }, 600);
    }

    onClick?.();
  };

  return (
    <div className={`relative inline-block ${className}`}>
      <div
        style={{
          position: 'relative',
          borderRadius: '100px',
          overflow: 'hidden',
          backgroundColor: '#09090b',
          boxShadow: isHovered
            ? '0 10px 25px -5px rgba(0, 0, 0, 0.4), 0 0 15px rgba(184, 155, 94, 0.3)'
            : '0 4px 14px 0 rgba(0, 0, 0, 0.35)',
          transition: 'all 0.3s ease',
          transform: isPressed ? 'scale(0.97)' : isHovered ? 'scale(1.02)' : 'scale(1)',
        }}
        className="px-7 py-3 flex items-center justify-center cursor-pointer select-none border border-[#2d2d3c]"
      >
        {/* Animated WebGL Liquid Metal Shader Canvas Background */}
        <div
          ref={shaderRef}
          className="shader-container-mrv-v2"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            borderRadius: '100px',
            overflow: 'hidden',
            pointerEvents: 'none',
            zIndex: 1,
          }}
        />

        {/* Dark Metallic Overlay for Contrast */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'radial-gradient(circle at center, rgba(18, 18, 24, 0.4) 0%, rgba(9, 9, 11, 0.75) 100%)',
            borderRadius: '100px',
            pointerEvents: 'none',
            zIndex: 2,
          }}
        />

        {/* Foreground Label & Arrow */}
        <div
          style={{
            position: 'relative',
            zIndex: 10,
            pointerEvents: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
          }}
        >
          <span
            style={{
              fontSize: '11px',
              color: '#ffffff',
              fontWeight: 800,
              textTransform: 'uppercase',
              letterSpacing: '0.12em',
              textShadow: '0px 2px 4px rgba(0, 0, 0, 0.9)',
              whiteSpace: 'nowrap',
            }}
          >
            {label}
          </span>
          {showArrow && <ArrowUpRight className="w-4 h-4 text-white drop-shadow-md" />}
        </div>

        {/* Interactive Click Layer & Ripples */}
        <button
          ref={buttonRef}
          onClick={handleClick}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          onMouseDown={() => setIsPressed(true)}
          onMouseUp={() => setIsPressed(false)}
          style={{
            position: 'absolute',
            inset: 0,
            background: 'transparent',
            border: 'none',
            cursor: 'pointer',
            outline: 'none',
            zIndex: 20,
            borderRadius: '100px',
          }}
          aria-label={label}
        >
          {ripples.map((ripple) => (
            <span
              key={ripple.id}
              style={{
                position: 'absolute',
                left: `${ripple.x}px`,
                top: `${ripple.y}px`,
                width: '20px',
                height: '20px',
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(255, 255, 255, 0.7) 0%, rgba(255, 255, 255, 0) 70%)',
                pointerEvents: 'none',
                animation: 'ripple-mrv-v2 0.6s ease-out',
              }}
            />
          ))}
        </button>
      </div>
    </div>
  );
}
