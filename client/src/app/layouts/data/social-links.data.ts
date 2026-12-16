import { EmailIcon } from '@/shared/components/icons/EmailIcon';
import { GitHubIcon } from '@/shared/components/icons/GitHubIcon';
import { LinkedInIcon } from '@/shared/components/icons/LinkedInIcon';
import type { SocialLink } from '../interfaces/social-link.interface';

/** The author's links, in the footer. */
export const SOCIAL_LINKS: SocialLink[] = [
  { href: 'https://github.com/CristianDaniel1', label: 'GitHub', icon: GitHubIcon },
  { href: 'https://www.linkedin.com/in/cristiandaniel1/', label: 'LinkedIn', icon: LinkedInIcon },
  { href: 'mailto:cristiandaniel.1050@gmail.com', label: 'E-mail', icon: EmailIcon },
];
