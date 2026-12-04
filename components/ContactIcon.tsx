type ContactIconProps = {
  type: 'email' | 'linkedin' | 'github';
};

export function ContactIcon({ type }: ContactIconProps) {
  return <span className={`contact-icon contact-icon--${type}`} aria-hidden="true" />;
}
