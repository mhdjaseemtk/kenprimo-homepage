/* Kenprimo logo mark (the four-triangle "K"), extracted from the official logo SVG */
import { useId } from "react";

export function Mark({ className = "" }: { className?: string }) {
  const u = useId().replace(/:/g, "");
  return (
    <svg viewBox="160 4 71.2 105.5" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`mk1${u}`} gradientUnits="userSpaceOnUse" x1="190.67" y1="45.44" x2="228.53" y2="23.8"><stop offset="0" stopColor="#FDED10" /><stop offset="1" stopColor="#FCB240" /></linearGradient>
        <linearGradient id={`mk2${u}`} gradientUnits="userSpaceOnUse" x1="160.21" y1="57.53" x2="229.15" y2="74.59"><stop offset="0" stopColor="#3C71B8" /><stop offset="1" stopColor="#54CAF2" /></linearGradient>
        <linearGradient id={`mk3${u}`} gradientUnits="userSpaceOnUse" x1="173.36" y1="47.22" x2="232.44" y2="7.9"><stop offset="0" stopColor="#71AD43" /><stop offset="1" stopColor="#16733C" /></linearGradient>
        <linearGradient id={`mk4${u}`} gradientUnits="userSpaceOnUse" x1="163.67" y1="74.83" x2="232.45" y2="92.38"><stop offset="0" stopColor="#E32527" /><stop offset="1" stopColor="#C02327" /></linearGradient>
      </defs>
      <polygon fill={`url(#mk1${u})`} points="187.331,53.514 196.787,58.073 231.185,40.569 231.185,4" />
      <polygon fill={`url(#mk2${u})`} points="160.211,40.386 231.185,74.67 160.211,74.67" />
      <polygon fill={`url(#mk3${u})`} points="160.211,40.386 231.185,4 187.331,53.514" />
      <polygon fill={`url(#mk4${u})`} points="160.211,74.67 231.185,109.447 231.185,74.67" />
    </svg>
  );
}
