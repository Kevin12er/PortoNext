type StatusProps = {
  live: boolean;
};

// Satu-satunya tempat warna aksen dipakai sebagai penanda: proyek ini punya demo live atau tidak.
export default function Status({ live }: StatusProps) {
  return (
    <span
      className={`inline-flex items-center gap-2 font-sans text-sm font-medium tracking-normal ${
        live ? "text-foreground" : "text-muted"
      }`}
    >
      <span
        className={`size-2.5 rounded-full ${
          live ? "bg-accent" : "border-[1.5px] border-muted"
        }`}
      />
      {live ? "Live" : "Repo only"}
    </span>
  );
}
