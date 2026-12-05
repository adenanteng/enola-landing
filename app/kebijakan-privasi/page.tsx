import type { Metadata } from "next"
import {
  ContactEmail,
  LegalPage,
  type LegalSection,
} from "@/components/legal-page"

export const metadata: Metadata = {
  title: "Kebijakan Privasi | Enola",
  description:
    "Cara CV Enola Group mengumpulkan, memakai, dan melindungi data pribadi pengguna layanan Enola.",
}

// Perbarui tanggal ini setiap kali isi kebijakan berubah.
const BERLAKU_SEJAK = "5 Desember 2026"

const sections: LegalSection[] = [
  {
    title: "1. Siapa kami",
    body: (
      <p>
        Kebijakan ini berlaku untuk situs enola.id dan layanan yang dikelola CV
        Enola Group (&ldquo;kami&rdquo;), termasuk layanan pencatatan Harian
        melalui WhatsApp. Kami adalah pengendali data pribadi yang Anda berikan
        saat memakai layanan tersebut.
      </p>
    ),
  },
  {
    title: "2. Data yang kami kumpulkan",
    body: (
      <ul className="list-disc space-y-2 pl-5">
        <li>
          <strong>Data kontak</strong>: nama, nomor telepon, dan alamat email
          yang Anda kirim lewat formulir kontak, email, atau WhatsApp.
        </li>
        <li>
          <strong>Data layanan WhatsApp</strong>: nomor WhatsApp, nama profil,
          isi pesan yang Anda kirim ke nomor resmi kami, serta catatan yang Anda
          buat lewat pesan tersebut (misalnya jumlah, kategori, catatan, dan
          tanggal transaksi).
        </li>
        <li>
          <strong>Data teknis</strong>: log server seperti waktu akses dan
          status pengiriman pesan, untuk menjaga layanan tetap berjalan.
        </li>
      </ul>
    ),
  },
  {
    title: "3. Cara kami memakai data",
    body: (
      <ul className="list-disc space-y-2 pl-5">
        <li>Menjalankan layanan yang Anda minta, termasuk membalas pesan.</li>
        <li>Menyimpan dan menampilkan kembali catatan Anda.</li>
        <li>Menanggapi pertanyaan dan permintaan dukungan.</li>
        <li>Menjaga keamanan dan mendeteksi penyalahgunaan layanan.</li>
      </ul>
    ),
  },
  {
    title: "4. Berbagi data dengan pihak lain",
    body: (
      <>
        <p>
          Kami <strong>tidak menjual</strong> data pribadi Anda. Data hanya
          dibagikan kepada penyedia yang dibutuhkan untuk menjalankan layanan:
        </p>
        <ul className="mt-2 list-disc space-y-2 pl-5">
          <li>
            Meta Platforms (WhatsApp Business Platform), yang mengantarkan pesan
            antara Anda dan kami sesuai kebijakan privasi WhatsApp.
          </li>
          <li>Penyedia infrastruktur server dan hosting kami.</li>
          <li>Instansi berwenang bila diwajibkan oleh hukum.</li>
        </ul>
      </>
    ),
  },
  {
    title: "5. Penyimpanan dan keamanan",
    body: (
      <p>
        Data disimpan selama layanan Anda aktif atau selama dibutuhkan untuk
        tujuan di atas. Kami membatasi akses ke data, memakai koneksi
        terenkripsi (HTTPS), dan memverifikasi setiap pesan masuk dari WhatsApp
        sebelum diproses.
      </p>
    ),
  },
  {
    title: "6. Hak Anda",
    body: (
      <p>
        Sesuai Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data
        Pribadi, Anda berhak meminta akses, perbaikan, atau penghapusan data
        Anda, serta menarik persetujuan pemrosesan. Kirim permintaan ke email di
        bawah; kami menanggapinya dalam jangka waktu yang ditetapkan
        undang-undang tersebut.
      </p>
    ),
  },
  {
    title: "7. Perubahan kebijakan",
    body: (
      <p>
        Kami dapat memperbarui kebijakan ini. Versi terbaru selalu tersedia di
        halaman ini beserta tanggal berlakunya.
      </p>
    ),
  },
  {
    title: "8. Hubungi kami",
    body: (
      <p>
        CV Enola Group, Jalan Cirebon Nomor 054, Taman Asri, Baradatu, Way
        Kanan, Lampung 34761. Email: <ContactEmail />.
      </p>
    ),
  },
]

export default function KebijakanPrivasiPage() {
  return (
    <LegalPage
      title="Kebijakan Privasi"
      effectiveSince={BERLAKU_SEJAK}
      sections={sections}
    />
  )
}
