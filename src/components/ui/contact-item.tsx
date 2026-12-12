import TextLink from "./text-link";

type ContactItemProps = {
  label: string;
  value: string;
  href?: string;
};

export default function ContactItem({ label, value, href }: ContactItemProps) {
  return (
    <li className="border-t border-line py-3">
      <span className="block text-sm capitalize text-muted">{label}</span>
      {href ? (
        <TextLink href={href}>{value}</TextLink>
      ) : (
        <span className="inline-flex min-h-11 items-center">{value}</span>
      )}
    </li>
  );
}
