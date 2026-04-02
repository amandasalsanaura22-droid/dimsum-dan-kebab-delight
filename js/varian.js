function pesanWhatsApp() {
    const menu = document.getElementById("menu").value;
    const varian = document.getElementById("varian").value;
    const jumlah = document.getElementById("jumlah").value;

    const noWA = " 0822-2775-6729"; // ganti nomor WhatsApp kamu

    const pesan = `Halo kak 👋
Saya mau pesan:
Menu: *${menu}*
Varian: *${varian}*
Jumlah: ${jumlah}`;

    const url = `https://wa.me/${noWA}?text=${encodeURIComponent(pesan)}`;
    window.open(url, "_blank");
}
