import type { Metadata } from "next";
import PastPortLegalLayout from "@/components/PastPortLegalLayout";

export const metadata: Metadata = {
  title: "PastPort — Şartlar ve Koşullar",
  description:
    "PastPort mobil uygulaması kullanım şartları ve koşulları, günlük keşif hakları, fikri mülkiyet ve hesap kuralları.",
  robots: { index: false, follow: false },
};

export default function TermsAndConditionsTr() {
  return (
    <PastPortLegalLayout
      lang="tr"
      currentPage="terms"
      title="PastPort Şartlar ve Koşullar"
      subtitle="Son Güncelleme: 18 Aralık 2026"
    >
      <section>
        <h2 className="text-xl font-semibold mb-3 text-gray-900">
          1. Sözleşmenin Kabulü
        </h2>
        <p>
          PastPort mobil uygulamasını indirerek, kurarak veya kullanarak bu
          Şartlar ve Koşullar&apos;ı okuduğunuzu, anladığınızı ve bunlara bağlı
          kalmayı kabul ettiğinizi beyan edersiniz. Bu şartların herhangi bir
          bölümünü kabul etmiyorsanız lütfen uygulamayı kullanmayı bırakın.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3 text-gray-900">
          2. Hizmetin Doğası ve Sorumluluk Reddi
        </h2>
        <p className="mb-4">
          PastPort, kullanıcılara seçtikleri konumların ve tarih aralıklarının
          kültürel ve tarihsel atmosferi hakkında yapay zeka destekli içerikler
          sunan genel kültür, eğitim ve keşif amaçlı bir uygulamadır.
        </p>
        <ul className="list-disc pl-6 space-y-3">
          <li>
            <strong className="text-gray-900">Veri Doğruluğu:</strong> Yapay
            zeka tarafından üretilen tarihsel içeriklerin mutlak doğruluğu,
            güncelliği veya eksiksizliği garanti edilmez. Uygulamadaki içerikler
            akademik araştırma, hukuki inceleme veya resmi belge kaynağı olarak
            kullanılmamalıdır.
          </li>
          <li>
            <strong className="text-gray-900">Kullanım Amacı:</strong> Hizmet
            yalnızca kişisel ve ticari olmayan kullanım içindir.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3 text-gray-900">
          3. Kullanıcı Hesapları ve Yaş Sınırı
        </h2>
        <p className="mb-4">
          Uygulamayı kullanabilmek için en az 13 yaşında olmanız ve doğru
          bilgilerle bir hesap oluşturmanız gerekmektedir.
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            Hesap bilgilerinizin (parola, doğrulama kodları vb.) gizliliğini
            korumak tamamen sizin sorumluluğunuzdadır.
          </li>
          <li>
            Hesabınız üzerinden gerçekleştirilen tüm işlemlerden siz
            sorumlusunuz.
          </li>
          <li>
            Sistemi kötüye kullanmak, otomatik isteklerle (bot/scraping)
            altyapıyı zorlamak veya hizmet kısıtlamalarını aşmaya çalışmak
            yasaktır.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3 text-gray-900">
          4. Günlük Keşif Hakları
        </h2>
        <p className="mb-4">
          PastPort, kullanıcılara belirli limitler dahilinde (varsayılan olarak
          günde 3 ücretsiz keşif) kullanım hakkı sunar.
        </p>
        <ul className="list-disc pl-6 space-y-3">
          <li>
            Ücretsiz günlük kullanım limitleri veya ileride sunulabilecek ek
            kullanım hakları, hizmetin sürdürülebilirliği kapsamında önceden
            bildirimde bulunmaksızın güncellenebilir veya sınırlandırılabilir.
          </li>
          <li>
            Kullanım hakları paraya çevrilemez, üçüncü kişilere devredilemez ve
            başka bir hizmette kullanılamaz.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3 text-gray-900">
          5. Fikri Mülkiyet ve Harita Atıfları
        </h2>
        <p>
          Uygulamanın tasarımı, yazılım kodları, arayüz bileşenleri ve marka
          unsurları Fatih Karaşoğlu&apos;na veya ilgili lisansörlerine aittir.
          Uygulamayı izinsiz kopyalayamaz, çoğaltamaz veya tersine mühendislik
          uygulayamazsınız. Uygulama içindeki harita verileri © OpenStreetMap
          katkıcılarına ve OpenFreeMap altyapısına aittir.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3 text-gray-900">
          6. Hesabın Sonlandırılması ve Silinmesi
        </h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            Dilediğiniz zaman uygulama içindeki{" "}
            <strong className="text-gray-900">Profil &gt; Hesabı Sil</strong>{" "}
            seçeneğiyle veya{" "}
            <a
              href="mailto:supportpastport@gmail.com"
              className="text-blue-600 hover:text-blue-800 hover:underline transition-colors font-semibold"
            >
              supportpastport@gmail.com
            </a>{" "}
            üzerinden talep ileterek hesabınızı kalıcı olarak silebilirsiniz.
          </li>
          <li>
            PastPort, bu şartların ihlali veya kötüye kullanım tespiti halinde
            hesabınızı askıya alma veya kalıcı olarak sonlandırma hakkını saklı
            tutar.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3 text-gray-900">
          7. Değişiklikler
        </h2>
        <p>
          Bu Şartlar ve Koşullar gerektiğinde güncellenebilir. Güncellenen
          metnin yayınlanmasının ardından uygulamayı kullanmaya devam etmeniz
          yeni şartları kabul ettiğiniz anlamına gelir.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3 text-gray-900">
          8. İletişim
        </h2>
        <p className="mb-4">
          Şartlar ve Koşullar ile ilgili her türlü sorunuz için bizimle
          iletişime geçebilirsiniz:
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            <strong className="text-gray-900">Geliştirici:</strong> Fatih
            Karaşoğlu
          </li>
          <li>
            <strong className="text-gray-900">E-posta:</strong>{" "}
            <a
              href="mailto:supportpastport@gmail.com"
              className="text-blue-600 hover:text-blue-800 hover:underline transition-colors font-medium"
            >
              supportpastport@gmail.com
            </a>
          </li>
        </ul>
      </section>
    </PastPortLegalLayout>
  );
}
