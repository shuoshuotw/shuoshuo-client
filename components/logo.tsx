import type { SVGProps } from "react";

/** The mark in assets/shuoshuo-favicon.svg: two right-angle brackets and the two red strokes. The brackets follow the text colour. */
export function Logo({ size = 26 }: { size?: number }) {
  return (
    <svg className="logo" viewBox="14 14 92 92" width={size} height={size} aria-hidden="true">
      <g fill="none" strokeWidth="12" strokeLinecap="butt" strokeLinejoin="miter" stroke="currentColor">
        <path d="M20 26H94V48" />
        <path d="M26 72V94H100" />
      </g>
      {/* Two paths with a unit length, so a press can lift each stroke off and write it again (speakLogo) */}
      <g fill="none" strokeWidth="12" strokeLinecap="butt" stroke="var(--brand-red)">
        <path className="logo-stroke" pathLength={1} d="M50 40V64" />
        <path className="logo-stroke" pathLength={1} d="M70 40V80" />
      </g>
    </svg>
  );
}

/** One corner of the frame around a quote, drawn with the logo's stroke: ┌ opens it, ┘ closes it. */
export function Bracket({ end = false }: { end?: boolean }) {
  return (
    <svg className={end ? "bracket bracket-close" : "bracket bracket-open"} viewBox="0 0 40 40" aria-hidden="true">
      <path fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="butt" strokeLinejoin="miter" d={end ? "M37.5 2V37.5H2" : "M2.5 38V2.5H38"} />
    </svg>
  );
}

// https://lucide.dev/icons/mail-send this icon in 1.83.0, but the version we used still in 1.61.0, i dont wanna update the whole package just for the single icon LOL
// Takes what a lucide-react icon takes, so the footer's size={16} and aria-hidden reach it like its neighbours'
export function MailSend({ size = 24, ...props }: SVGProps<SVGSVGElement> & { size?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="lucide lucide-mail-send"
      {...props}
    >
      <path d="M21.317 14.035a.5.5 0 0 1 .649.647l-2.75 7a.5.5 0 0 1-.928.01l-1.012-2.428a1 1 0 0 0-.54-.54l-2.427-1.008a.5.5 0 0 1 .008-.927z" />
      <path d="M22 10V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h6.93" />
      <path d="m22 7-8.97 5.7a2 2 0 0 1-2.06 0L2 7" />
    </svg>
  );
}