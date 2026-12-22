import type { Metadata } from "next";
import PastPortLegalLayout from "@/components/PastPortLegalLayout";

export const metadata: Metadata = {
  title: "PastPort — Hesap ve Veri Silme Talebi",
  description:
    "PastPort hesabınızı ve ilişkili tüm kişisel verilerinizi uygulama içinden veya e-posta yoluyla kalıcı olarak silme talimatları.",
  robots: { index: false, follow: false },
};

export default function DeleteAccountTr() {
  return (
    <PastPortLegalLayout
      lang="tr"
      currentPage="delete-account"
      title="PastPort — Hesap ve Veri Silme Talebi"
    >
      <div className="rounded-lg bg-gray-50 border border-gray-100 p-4 text-sm space-y-1">
        <p>
          <strong className="text-gray-900">Uygulama:</strong> PastPort
        </p>
        <p>
          <strong className="text-gray-900">Geliştirici:</strong> Fatih
          Karaşoğlu
        </p>
      </div>

      <p>
        PastPort hesabınızı ve hesabınızla ilişkili tüm kişisel verilerinizi
        dilediğiniz zaman kalıcı olarak silebilirsiniz.
      </p>

      <section>
        <h2 className="text-xl font-semibold mb-3 text-gray-900">
          Seçenek 1: Uygulama İçinden Anında Silme (Önerilen)
        </h2>
        <ol className="list-decimal pl-6 space-y-2">
          <li>PastPort uygulamasında hesabınıza giriş yapın.</li>
          <li>
            Alt menüden <strong className="text-gray-900">Profil</strong>{" "}
            sekmesine gidin.
          </li>
          <li>
            Sayfanın alt kısmındaki{" "}
            <strong className="text-gray-900">Hesabı Sil</strong> butonuna
            dokunun ve onaylayın.
          </li>
          <li>
            Hesabınız ve tüm kişisel verileriniz anında ve kalıcı olarak
            silinir.
          </li>
        </ol>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3 text-gray-900">
          Seçenek 2: Uygulama Dışından (E-posta ile) Silme Talebi
        </h2>
        <p className="mb-4">
          Uygulamayı cihazınızdan kaldırdıysanız veya hesabınıza erişemiyorsanız:
        </p>
        <ol className="list-decimal pl-6 space-y-2">
          <li>
            PastPort&apos;a kayıtlı e-posta adresinizden{" "}
            <a
              href="mailto:supportpastport@gmail.com?subject=PastPort%20Hesap%20Silme%20Talebi"
              className="text-blue-600 hover:text-blue-800 hover:underline transition-colors font-semibold"
            >
              supportpastport@gmail.com
            </a>{" "}
            adresine bir e-posta gönderin.
          </li>
          <li>
            E-posta konusuna{" "}
            <strong className="text-gray-900">
              &quot;PastPort Hesap Silme Talebi&quot;
            </strong>{" "}
            yazın ve içeriğinde kayıtlı kullanıcı adınızı belirtin.
          </li>
          <li>
            Kimlik doğrulamasının ardından talebiniz en geç{" "}
            <strong className="text-gray-900">7 iş günü</strong> içinde işleme
            alınır ve silme işlemi tamamlandığında size e-posta ile bilgi
            verilir.
          </li>
        </ol>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3 text-gray-900">
          Hangi Veriler Silinir?
        </h2>
        <p className="mb-4">
          Hesap silme işlemi tamamlandığında aşağıdaki verilerin tamamı kalıcı
          olarak silinir ve geri getirilemez:
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li>Kimlik doğrulama kaydınız ve e-posta adresiniz,</li>
          <li>Kullanıcı profiliniz ve kullanıcı adınız,</li>
          <li>Günlük keşif hakkı / kota kayıtlarınız,</li>
          <li>PastPort Arşivi&apos;ne kaydettiğiniz tüm kişisel keşifleriniz.</li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3 text-gray-900">
          Hangi Veriler Saklanır ve Saklama Süresi
        </h2>
        <p>
          Hesabınızla veya kimliğinizle ilişkilendirilebilen{" "}
          <strong className="text-gray-900">
            hiçbir kişisel veri saklanmaz
          </strong>
          . Yalnızca genel önbellekte bulunan, herhangi bir kullanıcıya bağlı
          olmayan anonim tarihsel şehir/dönem metinleri sistem performansını
          korumak amacıyla anonim olarak kalabilir. Altyapı sağlayıcılarının
          standart güvenlik günlükleri ise sağlayıcıların kısa süreli saklama
          politikaları çerçevesinde otomatik olarak sona erer.
        </p>
      </section>
    </PastPortLegalLayout>
  );
}
