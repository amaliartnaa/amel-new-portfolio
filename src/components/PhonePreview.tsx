import Image from 'next/image';

type PhonePreviewProps = {
  screens: { src: string; alt: string }[];
};

/** App screens in phone frames, for projects that run on a phone. */
export default function PhonePreview({ screens }: PhonePreviewProps) {
  return (
    <div className='flex min-w-0 items-center justify-center gap-4 sm:gap-6'>
      {screens.map((screen) => (
        <div
          key={screen.src}
          className='min-w-0 max-w-[190px] flex-1 rounded-2xl border-2 border-[#626469] bg-[#111214] p-1 shadow-[0_14px_18px_rgb(0_0_0/35%)] sm:rounded-3xl sm:p-1.5'
        >
          <div className='relative aspect-[1/2] overflow-hidden rounded-xl bg-[#080808] sm:rounded-2xl'>
            <Image
              src={screen.src}
              alt={screen.alt}
              fill
              sizes='(min-width: 640px) 190px, 45vw'
              className='object-cover object-top'
            />
          </div>
        </div>
      ))}
    </div>
  );
}
