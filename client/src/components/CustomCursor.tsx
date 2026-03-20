/* ============================================================
   BLISSFUL — Custom Cursor Component
   Design: Circular cursor with trailing dot and magnetic hover effect
   Philosophy: Dark Void Minimalism — cursor reveals the hidden
   ============================================================ */

import { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);
  const posRef = useRef({ x: 0, y: 0 });
  const followerPosRef = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const cursor = cursorRef.current;
    const follower = followerRef.current;
    if (!cursor || !follower) return;

    const onMouseMove = (e: MouseEvent) => {
      posRef.current = { x: e.clientX, y: e.clientY };
      cursor.style.transform = `translate(${e.clientX - 4}px, ${e.clientY - 4}px)`;
    };

    const animateFollower = () => {
      followerPosRef.current.x += (posRef.current.x - followerPosRef.current.x) * 0.12;
      followerPosRef.current.y += (posRef.current.y - followerPosRef.current.y) * 0.12;
      follower.style.transform = `translate(${followerPosRef.current.x - 20}px, ${followerPosRef.current.y - 20}px)`;
      rafRef.current = requestAnimationFrame(animateFollower);
    };

    const onMouseEnterLink = () => {
      cursor.classList.add('scale-150');
      follower.classList.add('scale-150', 'border-[#212529]', 'opacity-80');
    };

    const onMouseLeaveLink = () => {
      cursor.classList.remove('scale-150');
      follower.classList.remove('scale-150', 'border-[#212529]', 'opacity-80');
    };

    const onMouseDown = () => {
      cursor.classList.add('scale-75');
      follower.classList.add('scale-75');
    };

    const onMouseUp = () => {
      cursor.classList.remove('scale-75');
      follower.classList.remove('scale-75');
    };

    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mousedown', onMouseDown);
    document.addEventListener('mouseup', onMouseUp);

    const links = document.querySelectorAll('a, button, [role="button"], .product-card');
    links.forEach(link => {
      link.addEventListener('mouseenter', onMouseEnterLink);
      link.addEventListener('mouseleave', onMouseLeaveLink);
    });

    rafRef.current = requestAnimationFrame(animateFollower);

    // Re-attach to dynamically added elements via MutationObserver
    const observer = new MutationObserver(() => {
      const newLinks = document.querySelectorAll('a, button, [role="button"], .product-card');
      newLinks.forEach(link => {
        link.removeEventListener('mouseenter', onMouseEnterLink);
        link.removeEventListener('mouseleave', onMouseLeaveLink);
        link.addEventListener('mouseenter', onMouseEnterLink);
        link.addEventListener('mouseleave', onMouseLeaveLink);
      });
    });
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mousedown', onMouseDown);
      document.removeEventListener('mouseup', onMouseUp);
      cancelAnimationFrame(rafRef.current);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      {/* Main cursor dot */}
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-[#212529] pointer-events-none z-[99999] transition-transform duration-100 mix-blend-difference"
        style={{ willChange: 'transform' }}
      />
      {/* Follower ring */}
      <div
        ref={followerRef}
        className="fixed top-0 left-0 w-10 h-10 rounded-full border border-[#F2EDE4]/40 pointer-events-none z-[99998] transition-[border-color,opacity,transform] duration-300"
        style={{ willChange: 'transform' }}
      />
    </>
  );
}
