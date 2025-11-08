import React from 'react';

const iconProps = {
  className: "w-8 h-8",
  strokeWidth: 1.5
};

// Fix: complete the AIEngineIcon component and add missing icon components.
export const AIEngineIcon: React.FC = () => (
  <svg {...iconProps} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M10.343 3.94c.09-.542.56-.94 1.11-.94h1.093c.55 0 1.02.398 1.11.94l.149.894c.07.424.384.764.78.93.398.164.855.142 1.205-.108l.737-.527c.44-.315.99-.25 1.365.125l.805.805c.375.375.44 1.025.125 1.365l-.527.737c-.25.35-.272.806-.108 1.204.165.397.505.71.93.78l.893.15c.543.09.94.56.94 1.11v1.093c0 .55-.397 1.02-.94 1.11l-.893.149c-.425.07-.765.383-.93.78-.165.398-.143.854.108 1.204l.527.738c.315.44.25.99-.125 1.365l-.805.805c-.375-.375-1.025.44-1.365.125l-.737-.527c-.35-.25-.806-.272-1.204-.108-.397.165-.71.505-.78.93l-.15.894c-.09.542-.56.94-1.11.94h-1.093c-.55 0-1.02-.398-1.11-.94l-.149-.894c-.07-.424-.384-.764-.78-.93-.398-.164-.855-.142-1.205.108l-.737.527c-.44.315-.99.25-1.365-.125l-.805-.805c-.375-.375-.44-1.025-.125-1.365l.527-.737c.25-.35.272-.806.108-1.204-.165-.397-.505-.71-.93-.78l-.893-.15c-.543-.09-.94-.56-.94-1.11v-1.093c0-.55.397-1.02.94-1.11l.893-.149c.425-.07.765-.383.93-.78.165-.398.143-.854-.108-1.204l-.527-.738c-.315-.44-.25-.99.125-1.365l.805-.805c.375-.375 1.025-.44 1.365-.125l.737.527c.35.25.806.272 1.204.108.397-.165.71.505.78-.93l.15-.894z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

export const SmartStrategyIcon: React.FC = () => (
    <svg {...iconProps} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6a7.5 7.5 0 107.5 7.5h-7.5V6z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 10.5H21A7.5 7.5 0 0013.5 3v7.5z" />
    </svg>
);

export const RiskControlIcon: React.FC = () => (
    <svg {...iconProps} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
);

export const RealPerformanceIcon: React.FC = () => (
    <svg {...iconProps} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-3.94-3.94m3.94 3.94L20.06 7.94" />
    </svg>
);

const productIconProps = {
  className: "w-16 h-16",
  strokeWidth: 1
};

export const ProductIconV3: React.FC = () => (
    <svg {...productIconProps} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9" />
    </svg>
);

export const ProductIconV4: React.FC = () => (
    <svg {...productIconProps} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="m21 7.5-9-5.25L3 7.5m18 0-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9m-9-5.25v5.25m9-5.25v5.25m0-9-9 5.25m9-5.25L12 2.25m9 5.25-9 5.25M3 7.5l9 5.25m-9-5.25L12 2.25m-9 5.25l9-5.25m9 5.25-9-5.25M9 12.75l3 1.75 3-1.75m-6 0v5.25l3 1.75 3-1.75V12.75m-6 5.25 3 1.75 3-1.75M9 12.75l3-1.75m-3 1.75 3 1.75m3-1.75-3-1.75" />
    </svg>
);

export const ProductIconTitan: React.FC = () => (
    <svg {...productIconProps} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 18.75h-9a9.75 9.75 0 011.316-5.033 9.75 9.75 0 011.838-3.442 9.75 9.75 0 011.644-1.84 9.75 9.75 0 011.452-1.233A9.75 9.75 0 0112 5.25c.825 0 1.627.12 2.394.351a9.75 9.75 0 011.452 1.233 9.75 9.75 0 011.644 1.84 9.75 9.75 0 011.838 3.442A9.75 9.75 0 0121 13.717V15" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 18.75a4.5 4.5 0 00-9 0" />
    </svg>
);

const checkIconProps = {
    className: "w-5 h-5",
    strokeWidth: 2
};

export const CheckIcon: React.FC = () => (
    <svg {...checkIconProps} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
    </svg>
);

export const ExpertConsultationIcon: React.FC = () => (
    <svg {...iconProps} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m-7.5-2.228a4.5 4.5 0 00-1.025.07M3 18.75a9.094 9.094 0 013.741-.479 3 3 0 014.682-2.72m-7.5 0a4.5 4.5 0 014.5-4.5v-1.5a6.75 6.75 0 00-6.75 6.75v1.5a6.75 6.75 0 006.75 6.75v-1.5a4.5 4.5 0 01-4.5-4.5zm9-6a4.5 4.5 0 014.5-4.5v-1.5a6.75 6.75 0 00-6.75 6.75v1.5a6.75 6.75 0 006.75 6.75v-1.5a4.5 4.5 0 01-4.5-4.5z" />
    </svg>
);

export const AdvancedTrainingIcon: React.FC = () => (
    <svg {...iconProps} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5z" />
    </svg>
);

export const CustomerSupportIcon: React.FC = () => (
    <svg {...iconProps} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h3m-3 12h3m-8.25-8.25L5.25 6m13.5 13.5L18.75 18m-13.5 0L5.25 18m13.5-12L18.75 6M12 21a9 9 0 100-18 9 9 0 000 18z" />
    </svg>
);
