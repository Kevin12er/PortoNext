type ServiceCardProps = {
  title: string;
  description: string;
};

export default function ServiceCard({ title, description }: ServiceCardProps) {
  return (
    <li className="border-t border-line py-4">
      <strong className="block font-medium text-foreground">{title}</strong>
      <span className="text-[15px] text-muted">{description}</span>
    </li>
  );
}
