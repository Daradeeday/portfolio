let _prisma: any = null;

export async function getPrisma() {
  try {
    if (_prisma) return _prisma;
    // dynamic import so build doesn't fail if client not generated yet
    const mod = await import("@prisma/client").catch(() => null);
    if (!mod) return null;
    const { PrismaClient } = mod as any;
    _prisma = globalThis.__dayPrisma ?? new PrismaClient();
    if (!globalThis.__dayPrisma) (globalThis as any).__dayPrisma = _prisma;
    // quick check (ignore errors)
    try { await _prisma.$queryRaw`SELECT 1`; } catch {}
    return _prisma;
  } catch (e) {
    console.error("[getPrisma] failed:", e);
    return null;
  }
}
