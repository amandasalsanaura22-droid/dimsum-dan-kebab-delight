function pesanWhatsApp() {
    const noWA = " 0822-2775-6729"; // ganti nomor WhatsApp kamu
    const pesan = "Halo kak 👋 Saya mau pesan jajanan (dimsum / kebab).";

    const url = `https://wa.me/${noWA}?text=${encodeURIComponent(pesan)}`;
    window.open(url, "_blank");
}
