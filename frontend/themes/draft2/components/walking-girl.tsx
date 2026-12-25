"use client";

import styles from "./walking-girl.module.css";

export type StoryStation = {
  id: string;
  label: string;
  short: string;
};

type WalkingGirlProps = {
  progress: number;
  direction?: 1 | -1;
  isWalking?: boolean;
  activeIndex: number;
  stations: StoryStation[];
  onSelectStation: (index: number) => void;
};

export default function WalkingGirl({ progress }: WalkingGirlProps) {
  const percent = Math.max(0, Math.min(1, progress)) * 100;

  return (
    <div className={styles.barTrack} aria-hidden="true">
      <div className={styles.barFill} style={{ width: `${percent}%` }} />
    </div>
  );
}
