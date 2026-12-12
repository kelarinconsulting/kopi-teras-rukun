import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, Trash2, X, ShoppingBag } from "lucide-react";
import { formatRupiah, MenuItem } from "../data/umkmMenuData";

export type CartLine = { item: MenuItem; quantity: number; note: string };
type Props = {
  open: boolean;
  onClose: () => void;
  cart: CartLine[];
  setCart: (cart: CartLine[]) => void;
};
export default function OrderDrawer({ open, onClose, cart, setCart }: Props) {
  const update = (id: string, patch: Partial<CartLine>) =>
    setCart(
      cart
        .map((line) => (line.item.id === id ? { ...line, ...patch } : line))
        .filter((line) => line.quantity > 0),
    );
  const total = cart.reduce(
    (sum, line) => sum + line.item.price * line.quantity,
    0,
  );
  const sendOrder = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") || "");
    const method = String(data.get("method") || "");
    const detail = String(data.get("detail") || "-");
    const lines = cart
      .map(
        (line) =>
          `• ${line.item.name} x${line.quantity} — ${formatRupiah(line.item.price * line.quantity)}${line.note ? `\\n  Catatan: ${line.note}` : ""}`,
      )
      .join("\\n");
    const message = `Halo Kopi Teras Rukun! Saya mau pesan ya.\\n\\nNama: ${name}\\nMetode: ${method}\\nAlamat / meja: ${detail}\\n\\nPesanan:\\n${lines}\\n\\nTotal: ${formatRupiah(total)}\\nTerima kasih!`;
    window.open(
      `https://wa.me/6281234567890?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
  };
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.button
            aria-label="Tutup keranjang"
            className="fixed inset-0 z-[60] bg-ink/45 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Keranjang pesanan"
            className="fixed right-0 top-0 z-[61] flex h-full w-full max-w-[470px] flex-col border-l-[1.5px] border-ink bg-oat shadow-2xl"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 260 }}
          >
            <div className="flex items-center justify-between border-b-[1.5px] border-ink p-5">
              <div>
                <p className="section-kicker">PESANAN KAMU</p>
                <h2 className="display text-2xl font-extrabold">
                  Keranjang Rukun
                </h2>
              </div>
              <button
                onClick={onClose}
                className="rounded-full border border-ink p-2"
                aria-label="Tutup"
              >
                <X size={20} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-5">
              {cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <ShoppingBag size={42} className="mb-3 text-terra" />
                  <h3 className="display text-xl font-bold">
                    Keranjang masih kosong
                  </h3>
                  <p className="mt-2 text-sm text-muted">
                    Yuk pilih kopi atau kudapan favoritmu.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {cart.map((line) => (
                    <div
                      key={line.item.id}
                      className="rounded-xl border-[1.5px] border-ink bg-white p-3"
                    >
                      <div className="flex justify-between gap-3">
                        <div>
                          <h3 className="font-bold">{line.item.name}</h3>
                          <p className="font-mono text-xs text-muted">
                            {formatRupiah(line.item.price)} / item
                          </p>
                        </div>
                        <button
                          aria-label={`Hapus ${line.item.name}`}
                          onClick={() => update(line.item.id, { quantity: 0 })}
                          className="text-muted hover:text-terra"
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                      <div className="mt-3 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <button
                            aria-label="Kurangi"
                            className="rounded-lg border border-ink p-1"
                            onClick={() =>
                              update(line.item.id, {
                                quantity: line.quantity - 1,
                              })
                            }
                          >
                            <Minus size={15} />
                          </button>
                          <span className="font-mono text-sm">
                            {line.quantity}
                          </span>
                          <button
                            aria-label="Tambah"
                            className="rounded-lg border border-ink p-1"
                            onClick={() =>
                              update(line.item.id, {
                                quantity: line.quantity + 1,
                              })
                            }
                          >
                            <Plus size={15} />
                          </button>
                        </div>
                        <b className="font-mono text-sm">
                          {formatRupiah(line.item.price * line.quantity)}
                        </b>
                      </div>
                      <input
                        aria-label={`Catatan untuk ${line.item.name}`}
                        value={line.note}
                        onChange={(e) =>
                          update(line.item.id, { note: e.target.value })
                        }
                        placeholder="Catatan, mis. es sedikit, gula normal"
                        className="mt-3 w-full rounded-lg border border-[#d7cec0] bg-oat px-3 py-2 text-xs"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
            {cart.length > 0 && (
              <form
                onSubmit={sendOrder}
                className="space-y-3 border-t-[1.5px] border-ink bg-white p-5"
              >
                <div className="flex justify-between text-sm">
                  <span>Subtotal</span>
                  <b className="font-mono text-lg">{formatRupiah(total)}</b>
                </div>
                <label className="block text-xs font-bold">
                  Nama pemesan
                  <input
                    name="name"
                    required
                    placeholder="Nama kamu"
                    className="mt-1 w-full rounded-lg border border-ink px-3 py-2 text-sm"
                  />
                </label>
                <label className="block text-xs font-bold">
                  Cara pesan
                  <select
                    name="method"
                    className="mt-1 w-full rounded-lg border border-ink px-3 py-2 text-sm"
                  >
                    <option>Ambil di Kedai (Takeaway)</option>
                    <option>Makan di Tempat (Dine-In)</option>
                    <option>Antar Sekitar (Kurir Lokal / Ojol)</option>
                  </select>
                </label>
                <label className="block text-xs font-bold">
                  Alamat / nomor meja
                  <input
                    name="detail"
                    placeholder="Isi alamat atau nomor meja (opsional)"
                    className="mt-1 w-full rounded-lg border border-ink px-3 py-2 text-sm"
                  />
                </label>
                <button className="craft-button w-full rounded-xl bg-terra px-4 py-3 font-bold text-white">
                  Kirim Pesanan ke WhatsApp ↗
                </button>
                <p className="text-center text-[10px] text-muted">
                  Pesanan akan dibuka sebagai chat WhatsApp untuk dikonfirmasi.
                </p>
              </form>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
