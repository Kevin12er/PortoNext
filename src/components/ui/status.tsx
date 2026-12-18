type StatusProps = {
  live: boolean;
};

// Tanpa warna: titik penuh = ada demo live, cincin kosong = hanya repo.
export default function Status({ live }: StatusProps) {
  return (
    <span className="inline-flex items-center gap-2 whitespace-nowrap text-[15px] text-muted">
      <span
        className={`size-2 rounded-full ${
          live ? "bg-emerald-400" : "border-[1.5px] border-muted"
        }`}
      />
      {live ? "Live" : "Repo only"}
    </span>
  );
}
