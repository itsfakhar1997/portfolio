import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Icon, type IconName } from './Icon';

interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'ghost';
  icon?: IconName;
  /** Internal route. */
  to?: string;
  /** External or mail link. */
  href?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
}

export function Button({ children, variant = 'primary', icon, to, href, onClick, type = 'button' }: ButtonProps) {
  const className = `btn btn--${variant}`;
  const content = (
    <>
      <span>{children}</span>
      {icon && <Icon name={icon} />}
    </>
  );

  if (to) return <Link className={className} to={to}>{content}</Link>;
  if (href) {
    const external = href.startsWith('http');
    return (
      <a className={className} href={href} {...(external && { target: '_blank', rel: 'noreferrer' })}>
        {content}
      </a>
    );
  }
  return <button type={type} className={className} onClick={onClick}>{content}</button>;
}
