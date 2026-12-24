import Image from 'next/image';

type MicrosoftIconProps = {
  size?: number;
  className?: string;
};

// Official Microsoft artwork. Do not crop, recolor, rotate, or distort it.
const createIcon = (src: string) =>
  function MicrosoftIcon({ size = 28, className = '' }: MicrosoftIconProps) {
    return (
      <Image
        src={src}
        alt=''
        width={size}
        height={size}
        className={`object-contain ${className}`}
      />
    );
  };

export const PowerAppsIcon = createIcon('/images/technologies/power-apps.svg');
export const PowerAutomateIcon = createIcon(
  '/images/technologies/power-automate.svg'
);
export const PowerBiIcon = createIcon('/images/technologies/power-bi.svg');
export const SharePointIcon = createIcon('/images/technologies/sharepoint.svg');
