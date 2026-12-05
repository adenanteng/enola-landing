import type { Metadata } from "next"
import Link from "next/link"

import {
  ContactEmail,
  LegalPage,
  type LegalSection,
} from "@/components/legal-page"

export const metadata: Metadata = {
  title: "Syarat dan Ketentuan | Enola",
  description:
    "Syarat dan ketentuan penggunaan situs dan layanan yang dikelola CV Enola Group.",
}

// Perbarui tanggal ini setiap kali isi syarat berubah.
const BERLAKU_SEJAK = "5 Desember 2026"

const sections: LegalSection[] = [
  {
    title: "1. Penerimaan syarat",
    body: (
      <p>
        Syarat dan ketentuan ini mengatur penggunaan situs enola.id dan layanan
        yang dikelola CV Enola Group (&ldquo;kami&rdquo;), termasuk layanan
        pencatatan Harian melalui WhatsApp. Dengan memakai layanan kami, Anda
        menyetujui syarat ini. Bila tidak setuju, mohon tidak memakai layanan.
      </p>
    ),
  },
  {
    title: "2. Layanan",
    body: (
      <p>
        Harian adalah alat pencatat: Anda mengirim pesan ke nomor WhatsApp resmi
        kami untuk mencatat dan melihat kembali catatan harian, seperti
        pemasukan dan pengeluaran. Layanan ini hanya mencatat informasi yang
        Anda berikan dan <strong>bukan</strong> nasihat keuangan, investasi,
        pajak, atau hukum.
      </p>
    ),
  },
  {
    title: "3. Kewajiban pengguna",
    body: (
      <ul className="list-disc space-y-2 pl-5">
        <li>Memakai layanan sesuai hukum yang berlaku di Indonesia.</li>
        <li>
          Tidak mengirim konten yang melanggar hukum, spam, atau kode berbahaya,
          dan tidak mencoba mengganggu atau membobol layanan.
        </li>
        <li>
          Menjaga keamanan akun WhatsApp dan perangkat Anda sendiri. Pesan dari
          nomor Anda kami anggap berasal dari Anda.
        </li>
        <li>
          Mematuhi ketentuan WhatsApp, karena layanan ini berjalan di atas
          platform WhatsApp milik Meta.
        </li>
      </ul>
    ),
  },
  {
    title: "4. Data dan privasi",
    body: (
      <p>
        Catatan yang Anda buat tetap milik Anda. Cara kami mengumpulkan dan
        memakai data dijelaskan dalam{" "}
        <Link href="/kebijakan-privasi" className="text-primary underline">
          Kebijakan Privasi
        </Link>
        .
      </p>
    ),
  },
  {
    title: "5. Ketersediaan layanan",
    body: (
      <p>
        Kami berusaha menjaga layanan tetap berjalan, tetapi layanan disediakan
        &ldquo;sebagaimana adanya&rdquo;. Layanan bisa terganggu karena
        pemeliharaan, gangguan jaringan, atau perubahan pada platform pihak
        ketiga seperti WhatsApp. Kami dapat mengubah, menambah, atau
        menghentikan fitur dengan pemberitahuan yang wajar.
      </p>
    ),
  },
  {
    title: "6. Batasan tanggung jawab",
    body: (
      <p>
        Sejauh diizinkan hukum, kami tidak bertanggung jawab atas kerugian tidak
        langsung yang timbul dari penggunaan layanan, termasuk keputusan yang
        Anda ambil berdasarkan catatan di layanan. Periksa kembali catatan
        penting Anda secara berkala.
      </p>
    ),
  },
  {
    title: "7. Penghentian",
    body: (
      <p>
        Anda dapat berhenti memakai layanan kapan saja dan meminta penghapusan
        data lewat email di bawah. Kami dapat menangguhkan atau menghentikan
        akses bila layanan disalahgunakan atau syarat ini dilanggar.
      </p>
    ),
  },
  {
    title: "8. Hukum yang berlaku",
    body: (
      <p>
        Syarat ini tunduk pada hukum Republik Indonesia. Perselisihan
        diselesaikan terlebih dahulu secara musyawarah.
      </p>
    ),
  },
  {
    title: "9. Perubahan syarat",
    body: (
      <p>
        Kami dapat memperbarui syarat ini. Versi terbaru selalu tersedia di
        halaman ini beserta tanggal berlakunya. Dengan terus memakai layanan
        setelah perubahan, Anda dianggap menyetujui syarat yang baru.
      </p>
    ),
  },
  {
    title: "10. Hubungi kami",
    body: (
      <p>
        CV Enola Group, Jalan Cirebon Nomor 054, Taman Asri, Baradatu, Way
        Kanan, Lampung 34761. Email: <ContactEmail />.
      </p>
    ),
  },
]

export default function SyaratKetentuanPage() {
  return (
    <LegalPage
      title="Syarat dan Ketentuan"
      effectiveSince={BERLAKU_SEJAK}
      sections={sections}
    />
  )
}
