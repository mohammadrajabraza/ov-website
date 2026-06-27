import Link from 'next/link';
import { Instagram, Facebook, Youtube, MessageCircle, Music } from 'lucide-react';
import { SOCIAL_LINKS } from '@/lib/constants/social';

interface SocialIconsProps {
  size?: 'sm' | 'md' | 'lg';
  layout?: 'horizontal' | 'vertical';
  showLabels?: boolean;
  className?: string;
}

const iconSizes = {
  sm: 'w-4 h-4',
  md: 'w-5 h-5',
  lg: 'w-6 h-6',
};

const IconComponent = ({ icon, size = 'md' }: { icon: string; size: string }) => {
  const sizeClass = iconSizes[size as keyof typeof iconSizes] || 'w-5 h-5';
  
  switch (icon) {
    case 'instagram':
      return <Instagram className={sizeClass} />;
    case 'facebook':
      return <Facebook className={sizeClass} />;
    case 'youtube':
      return <Youtube className={sizeClass} />;
    case 'tiktok':
      return <Music className={sizeClass} />;
    case 'whatsapp':
      return <MessageCircle className={sizeClass} />;
    default:
      return null;
  }
};

export function SocialIcons({
  size = 'md',
  layout = 'horizontal',
  showLabels = false,
  className = '',
}: SocialIconsProps) {
  const containerClass =
    layout === 'horizontal'
      ? `flex items-center gap-4 sm:gap-6 ${className}`
      : `flex flex-col gap-3 sm:gap-4 ${className}`;

  const mainLinks = [
    SOCIAL_LINKS.instagram,
    SOCIAL_LINKS.facebook,
    SOCIAL_LINKS.youtube,
    SOCIAL_LINKS.tiktok,
  ];

  return (
    <div className={containerClass}>
      {mainLinks.map((link) => (
        <Link
          key={link.icon}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-muted-foreground hover:text-accent transition-colors duration-300"
          aria-label={link.name}
        >
          <IconComponent icon={link.icon} size={size} />
        </Link>
      ))}
    </div>
  );
}

export function SocialIconsExtended({
  showCommunity = true,
  className = '',
}: {
  showCommunity?: boolean;
  className?: string;
}) {
  return (
    <div className={`space-y-3 sm:space-y-4 ${className}`}>
      <SocialIcons layout="vertical" showLabels={true} />
      {showCommunity && (
        <Link
          href={SOCIAL_LINKS.whatsappCommunity.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 text-xs sm:text-sm bg-accent/10 text-accent hover:bg-accent/20 rounded-lg transition-colors duration-300"
        >
          <MessageCircle className="w-4 h-4" />
          {SOCIAL_LINKS.whatsappCommunity.label}
        </Link>
      )}
    </div>
  );
}
