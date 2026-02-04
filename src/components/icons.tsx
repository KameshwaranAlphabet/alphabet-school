import type { SVGProps } from "react";

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M14.5 2.5a2.5 2.5 0 0 1 5 0V6m-15 4.5a2.5 2.5 0 0 1 0-5h5" />
      <path d="M4.5 13.5a2.5 2.5 0 0 1 0-5h5" />
      <path d="m19 13-6 8" />
      <path d="m10 13-6 8" />
      <path d="M14 6h5" />
      <path d="M9.5 8.5V6" />
      <path d="M4.5 20.5a2.5 2.5 0 0 1 5 0V15" />
      <path d="M14.5 20.5a2.5 2.5 0 0 1 5 0V15" />
    </svg>
  );
}

export function IBWorldSchoolLogo(props: SVGProps<SVGSVGElement>) {
    return (
      <svg viewBox="0 0 100 50" xmlns="http://www.w3.org/2000/svg" {...props}>
        <rect width="100" height="50" fill="#003366" />
        <circle cx="25" cy="25" r="15" fill="#FFFFFF"/>
        <path d="M20,15 L30,25 L20,35" stroke="#003366" strokeWidth="3" fill="none"/>
        <text x="50" y="30" fontFamily="Arial, sans-serif" fontSize="14" fill="#FFFFFF">IB World School</text>
      </svg>
    );
  }
  
  export function CISLogo(props: SVGProps<SVGSVGElement>) {
    return (
      <svg viewBox="0 0 100 50" xmlns="http://www.w3.org/2000/svg" {...props}>
        <rect width="100" height="50" fill="#FFFFFF" />
        <circle cx="20" cy="25" r="10" fill="#E4002B" />
        <circle cx="45" cy="25" r="10" fill="#00529B" />
        <circle cx="70" cy="25" r="10" fill="#FFCD00" />
        <text x="10" y="45" fontFamily="Arial, sans-serif" fontSize="8" fill="#000000">Council of International Schools</text>
      </svg>
    );
  }
  
  export function NEASCLogo(props: SVGProps<SVGSVGElement>) {
    return (
      <svg viewBox="0 0 100 50" xmlns="http://www.w3.org/2000/svg" {...props}>
        <rect width="100" height="50" fill="#002D62" />
        <text x="50" y="30" textAnchor="middle" fontFamily="Georgia, serif" fontSize="16" fill="white">NEASC</text>
        <path d="M10 40 Q 50 20, 90 40" stroke="white" strokeWidth="2" fill="none"/>
      </svg>
    );
  }

  export function MSACTIONSLogo(props: SVGProps<SVGSVGElement>) {
    return (
      <svg viewBox="0 0 100 50" xmlns="http://www.w3.org/2000/svg" {...props}>
        <rect width="100" height="50" fill="#F4F4F4" />
        <text x="50" y="25" textAnchor="middle" fontFamily="Impact, sans-serif" fontSize="20" fill="#003DA5">MSA</text>
        <text x="50" y="40" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="6" fill="#003DA5">Middle States Association</text>
      </svg>
    );
  }
