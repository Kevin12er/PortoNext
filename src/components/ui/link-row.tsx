type LinkRowProps = {
  href: string;
  label: string;
};

function getHost(href: string) {
  return new URL(href).hostname.replace(/^www\./, "");
}

export default function LinkRow({ href, label }: LinkRowProps) {
  return (
    <li>
      <a
        href={href.replace(/\.git$/, "")}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex min-h-11 items-center justify-between gap-4 border-t border-line py-2.5"
      >
        <span className="group-hover:underline">{label}</span>
        <span className="wrap-break-word text-right font-mono text-sm text-muted">
          {getHost(href)}
        </span>
      </a>
    </li>
  );
}
