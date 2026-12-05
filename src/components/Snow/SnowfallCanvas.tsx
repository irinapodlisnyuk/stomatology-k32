'use client';

import React, { useEffect, useId, useRef, useState } from 'react';
import styles from './SnowfallCanvas.module.scss';

// Функция отрисовки одной 6-лучевой резной снежинки на Canvas
function drawSnowflake(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  rotation: number,
  opacity: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.strokeStyle = `rgba(255, 255, 255, ${opacity})`;
  ctx.lineWidth = Math.max(1, radius * 0.14);
  ctx.lineCap = 'round';

  for (let i = 0; i < 6; i++) {
    ctx.rotate(Math.PI / 3);
    ctx.beginPath();
    // Основной луч снежинки
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -radius);

    // Боковые веточки
    const branchPos = radius * 0.58;
    const branchLen = radius * 0.32;
    ctx.moveTo(0, -branchPos);
    ctx.lineTo(-branchLen, -branchPos - branchLen * 0.6);
    ctx.moveTo(0, -branchPos);
    ctx.lineTo(branchLen, -branchPos - branchLen * 0.6);

    ctx.stroke();
  }

  ctx.restore();
}

export default function SnowPromoModal() {
  const [isOpen, setIsOpen] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const titleId = useId();

  // Показываем при открытии сайта (1 раз за сессию)
  useEffect(() => {
    const isClosed = sessionStorage.getItem('k32_snow_promo_closed');
    if (!isClosed) {
      const timer = setTimeout(() => setIsOpen(true), 3000);
      return () => clearTimeout(timer);
    }
  }, []);

  // Закрытие по Escape и блокировка скролла страницы
  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen]);

  // Анимация падающих и вращающихся снежинок на весь экран
  useEffect(() => {
    if (!isOpen || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvasRef.current) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    // 75 снежинок разного размера, скорости и угла поворота
    const flakes = Array.from({ length: 75 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 7 + 5, // размер снежинки (от 5 до 12 px)
      speedY: Math.random() * 1.1 + 0.5,
      swayOffset: Math.random() * Math.PI * 2,
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.025, // плавное вращение
      opacity: Math.random() * 0.45 + 0.45,
    }));

    let angle = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      angle += 0.01;

      for (const f of flakes) {
        drawSnowflake(ctx, f.x, f.y, f.r, f.rotation, f.opacity);

        f.y += f.speedY;
        f.x += Math.sin(angle + f.swayOffset) * 0.7;
        f.rotation += f.rotationSpeed;

        if (f.y > height + f.r) {
          f.y = -f.r;
          f.x = Math.random() * width;
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isOpen]);

  const handleClose = () => {
    setIsOpen(false);
    sessionStorage.setItem('k32_snow_promo_closed', 'true');
  };

  if (!isOpen) return null;

  return (
    <div
      className={styles.overlay}
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />

      <div
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <button
          type="button"
          className={styles.closeBtn}
          onClick={handleClose}
          aria-label="Закрыть окно акций"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>

          <header className={styles.header}>
          <p className={styles.badge}>Зимнее предложение • Клиника +32</p>
          <h2 id={titleId} className={styles.title}>
            Подарите улыбке здоровье и сияние
          </h2>
          <p className={styles.subtitle}>
            Особые условия на заботу о зубах до конца декабря:
          </p>
        </header>

        <ul className={styles.promoList}>
          <li className={styles.promoItem}>
            <span className={styles.discountBadge}>−5%</span>
            <div className={styles.promoText}>
              <strong>Профессиональная гигиена полости рта</strong>
              <span>Бережное снятие налета и камня для здоровья десен</span>
            </div>
          </li>

          <li className={styles.promoItem}>
            <span className={styles.discountBadge}>−5%</span>
            <div className={styles.promoText}>
              <strong>Терапевтический прием и лечение</strong>
              <span>Действует при единовременной оплате в день визита</span>
            </div>
          </li>
        </ul>

        <p className={styles.disclaimer}>
          Акция действует до 30 декабря. Скидки не суммируются с другими предложениями.
          Имеются противопоказания, необходима консультация специалиста.
        </p>
      </div>
    </div>
  );
}