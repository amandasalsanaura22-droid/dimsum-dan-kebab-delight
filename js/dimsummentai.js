function pesanWhatsApp() {
    const jumlah = document.getElementById("jumlah").value;

    const nomorWA = "6282227756729"; // pakai kode negara, tanpa 0 di depan

    const pesan = `Halo kak 👋
Saya mau pesan *Dimsum Mentai*
Jumlah: ${jumlah}`;

    const url = "https://wa.me/" + nomorWA + "?text=" + encodeURIComponent(pesan);
    window.open(url, "_blank");
}