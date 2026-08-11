import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { mediaUrl } from '../api/client';

export default function ImageRotator({ images, alt, intervalMs = 5000 }) {
  const [index, setIndex] = useState(0);
  const list = images?.length ? images : [];

  useEffect(() => {
    setIndex(0);
  }, [list.join('|')]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (list.length < 2) return undefined;
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % list.length);
    }, intervalMs);
    return () => clearInterval(timer);
  }, [list.length, intervalMs]);

  if (!list.length) return null;

  return (
    <>
      <AnimatePresence mode="wait">
        <motion.img
          key={list[index]}
          src={mediaUrl(list[index])}
          alt={alt}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        />
      </AnimatePresence>
      {list.length > 1 && (
        <div className="image-rotator-dots" aria-hidden>
          {list.map((src, i) => (
            <span
              key={src + i}
              className={`image-rotator-dot ${i === index ? 'active' : ''}`}
            />
          ))}
        </div>
      )}
    </>
  );
}
