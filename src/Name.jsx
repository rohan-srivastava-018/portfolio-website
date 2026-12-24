import React, { useEffect, useState } from 'react';

// Builds the typing animation. Each frame is [milliseconds to wait, text, cursor position].
const buildFrames = () => {
  const frames = [[0, '', 0]];
  let text = '';
  let cursor = 0;
  const push = (wait) => frames.push([wait, text, cursor]);
  const type = (chars, speed = 100) => {
    for (const c of chars) {
      text = text.slice(0, cursor) + c + text.slice(cursor);
      cursor += 1;
      push(speed);
    }
  };
  const erase = (count, firstWait, speed = 70) => {
    for (let i = 0; i < count; i += 1) {
      text = text.slice(0, cursor - 1) + text.slice(cursor);
      cursor -= 1;
      push(i === 0 ? firstWait : speed);
    }
  };
  const moveLeftTo = (position, firstWait, speed = 45) => {
    for (let wait = firstWait; cursor > position; wait = speed) {
      cursor -= 1;
      push(wait);
    }
  };

  type('Hey!', 120);
  erase(4, 1100);
  type("I'm Rohan Srivastava!");
  erase(1, 1500); // drop the "!"
  moveLeftTo("I'm ".length, 500); // walk back to the start
  erase("I'm ".length, 350, 110); // take out "I'm "
  return frames;
};

const frames = buildFrames();
const last = frames.length - 1;

const Name = () => {
  const [frame, setFrame] = useState(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ? last : 0
  );

  useEffect(() => {
    if (frame === last) return undefined;
    const timer = setTimeout(() => setFrame(frame + 1), frames[frame + 1][0]);
    return () => clearTimeout(timer);
  }, [frame]);

  const [, shown, at] = frames[frame];
  const state = frame === last ? 'done' : 'typing';

  return (
    <span aria-hidden="true">
      {shown.slice(0, at)}
      {/* the key remounts the caret at the end, so its final blinks start fresh */}
      <span key={state} className={`caret ${state}`} />
      {shown.slice(at)}
    </span>
  );
};

export default Name;
