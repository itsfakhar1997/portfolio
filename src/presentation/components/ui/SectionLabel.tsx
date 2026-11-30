import { Icon, type IconName } from './Icon';

/** Heading label: an icon badge and name, trailed by a short rule. */
export function SectionLabel({ icon, children }: { icon: IconName; children: string }) {
  return (
    <p className="label-tag">
      <span className="label-tag__icon"><Icon name={icon} size={15} /></span>
      <span className="label-tag__text">{children}</span>
      <i aria-hidden="true" />
    </p>
  );
}
