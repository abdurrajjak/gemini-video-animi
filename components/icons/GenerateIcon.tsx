
import React from 'react';

const GenerateIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="m12 3-1.9 1.9a2.5 2.5 0 0 0 0 3.54l1.9 1.9" />
    <path d="M15.21 5.43 12 8.64l-1.9-1.9a2.5 2.5 0 0 0-3.54 0l-1.9 1.9a2.5 2.5 0 0 0 0 3.54l1.9 1.9" />
    <path d="M21 9h-2.12" />
    <path d="M3 15h2.12" />
    <path d="m12 21 1.9-1.9a2.5 2.5 0 0 0 0-3.54l-1.9-1.9" />
    <path d="M8.79 18.57 12 15.36l1.9 1.9a2.5 2.5 0 0 0 3.54 0l1.9-1.9a2.5 2.5 0 0 0 0-3.54l-1.9-1.9" />
  </svg>
);

export default GenerateIcon;
