type StatusProps = {
  live: boolean;
};

// Teks saja: aksen = ada demo live, abu-abu = hanya repo.
export default function Status({ live }: StatusProps) {
  return (
    <span className={live ? "text-accent" : "text-muted"}>
      {live ? "Live" : "Repo only"}
    </span>
  );
}
