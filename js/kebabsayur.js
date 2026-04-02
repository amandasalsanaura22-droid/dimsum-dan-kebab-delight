function pesanWhatsApp() {
    const jumlah = document.getElementById("jumlah").value;

    const noWA = "082227756729"; // tanpa spasi & tanda -
    const pesan = `Halo kak 👋
Saya mau pesan *Kebab Sayur*
Jumlah: ${jumlah}`;

    const url = `https://wa.me/${noWA}?text=${encodeURIComponent(pesan)}`;
    window.open(url, "_blank");
}

