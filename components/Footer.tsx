export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-20 border-t border-white/10 bg-[var(--surface-1)]">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 py-8 text-sm space-y-3">
        <p className="text-[var(--text-3)]">© {year} Dechdecho Suamkumpung (Day). All rights reserved.</p>
        <p className="text-[var(--text-2)] font-medium">
          ลิขสิทธิ์ทั้งหมดเป็นของ Dechdecho Suamkumpung เพียงผู้เดียว
        </p>
      </div>
    </footer>
  );
}
