import type { Metadata } from "next";
import Link from "next/link";
import PastPortLegalLayout from "@/components/PastPortLegalLayout";

export const metadata: Metadata = {
  title: "PastPort — Gizlilik Politikası",
  description:
    "PastPort mobil uygulaması gizlilik politikası, toplanan veriler, üçüncü taraf hizmet sağlayıcılar ve veri silme hakları.",
  robots: { index: false, follow: false },
};

export default function PrivacyPolicyTr() {
  return (
    <PastPortLegalLayout
      lang="tr"
      currentPage="privacy"
      title="PastPort Gizlilik Politikası"
      subtitle="Son Güncelleme: 18 Aralık 2026"
    >
      <section>
        <h2 className="text-xl font-semibold mb-3 text-gray-900">1. Giriş</h2>
        <p>
          PastPort (&quot;Uygulama&quot;), Fatih Karaşoğlu
          (&quot;Geliştirici&quot;, &quot;biz&quot;) tarafından geliştirilmiş
          bir mobil uygulamadır. Gizliliğinize önem veriyoruz. Bu Gizlilik
          Politikası, PastPort mobil uygulamasını kullanırken hangi verilerin
          toplandığını, nasıl işlendiğini, hangi üçüncü taraf hizmetlerle
          paylaşıldığını ve verileriniz üzerindeki haklarınızı açıklar.
          Uygulamayı kullanarak bu politikada belirtilen uygulamaları kabul
          etmiş olursunuz.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3 text-gray-900">
          2. Topladığımız Veriler
        </h2>
        <p className="mb-4">
          Uygulamanın temel işlevlerini sunabilmek için yalnızca gerekli olan
          asgari verileri işleriz:
        </p>
        <ul className="list-disc pl-6 space-y-3">
          <li>
            <strong className="text-gray-900">Hesap Bilgileri:</strong> Kayıt
            olurken belirlediğiniz kullanıcı adı, e-posta adresi ve parola.
            Parolanız düz metin olarak saklanmaz; endüstri standardı şifreleme
            yöntemleriyle kimlik doğrulama altyapımızda korunur.
          </li>
          <li>
            <strong className="text-gray-900">
              Kaydedilen Arşiv ve Kota Bilgileri:
            </strong>{" "}
            Uygulama içinde arşivinize kaydetmeyi seçtiğiniz tarihsel keşifler
            ve günlük ücretsiz kullanım hakkı sayaçlarınız hesabınızla ilişkili
            olarak saklanır.
          </li>
          <li>
            <strong className="text-gray-900">
              Konum Verisi (İsteğe Bağlı):
            </strong>{" "}
            Harita üzerindeki &quot;Konumuma Git&quot; özelliğini kullanmayı
            tercih ederseniz, cihazınızdan yalnızca o anlık ön plan (foreground)
            konum bilgisi istenir. Konumunuz arka planda takip edilmez ve
            hesabınızla eşleştirilmiş bir konum geçmişi olarak saklanmaz.
          </li>
          <li>
            <strong className="text-gray-900">Anonim Arama Önbelleği:</strong>{" "}
            Aynı konum ve tarih aralığı için daha hızlı yanıt sunabilmek
            amacıyla, yalnızca konum adı, tarih aralığı ve dil bilgisine bağlı
            üretilen tarihsel özetler hiçbir kişisel veri veya kullanıcı kimliği
            içermeden anonim olarak önbelleğe alınabilir.
          </li>
          <li>
            <strong className="text-gray-900">
              Teknik ve Güvenlik Verileri:
            </strong>{" "}
            Hizmet güvenliğini sağlamak, kötüye kullanımı önlemek ve teknik
            hataları gidermek amacıyla standart sunucu günlükleri (ör. IP
            adresi, istek zamanı, cihaz işletim sistemi bilgisi) altyapı
            sağlayıcılarımız tarafından geçici olarak işlenebilir.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3 text-gray-900">
          3. Verilerinizi Nasıl Kullanıyoruz?
        </h2>
        <p className="mb-4">
          Topladığımız verileri yalnızca aşağıdaki amaçlarla kullanırız:
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            Kullanıcı hesabınızı oluşturmak, oturum açma ve parola sıfırlama
            (doğrulama kodu) işlemlerini gerçekleştirmek,
          </li>
          <li>
            Seçtiğiniz konum ve tarih aralığına özel yapay zeka destekli
            tarihsel içerikler üretmek ve arşivinizi cihazlarınız arasında
            saklamak,
          </li>
          <li>
            Günlük keşif limitlerini yönetmek, hizmet güvenliğini sağlamak ve
            uygulama performansını iyileştirmek.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3 text-gray-900">
          4. Üçüncü Taraf Hizmet Sağlayıcılar
        </h2>
        <p className="mb-4">
          PastPort, temel işlevlerini yerine getirmek için aşağıdaki güvenilir
          üçüncü taraf altyapılarını kullanır. Kişisel verilerinizi reklam
          ağlarına <strong className="text-gray-900">satmaz</strong>,{" "}
          <strong className="text-gray-900">kiralamaz</strong> ve bu politikada
          belirtilen amaçlar dışında paylaşmayız:
        </p>
        <ul className="list-disc pl-6 space-y-3">
          <li>
            <strong className="text-gray-900">Supabase:</strong> Kimlik
            doğrulama, veritabanı ve sunucu fonksiyonları altyapısı. Hesap
            bilgileriniz, günlük kota durumunuz ve kaydettiğiniz arşiv içerikleri
            Supabase üzerinde güvenli şekilde saklanır.
          </li>
          <li>
            <strong className="text-gray-900">
              OpenFreeMap ve OpenStreetMap (Nominatim):
            </strong>{" "}
            Etkileşimli haritanın görüntülenmesi ve haritada seçtiğiniz
            koordinatların şehir/ülke adına dönüştürülmesi için kullanılır. Bu
            işlemler sırasında yalnızca harita/koordinat sorgusu ve standart ağ
            bağlantısı bilgisi iletilir.
          </li>
          <li>
            <strong className="text-gray-900">
              Yapay Zeka İçerik Sağlayıcıları (Cloudflare Workers AI ve
              OpenRouter):
            </strong>{" "}
            Tarihsel özetlerin oluşturulması amacıyla yalnızca seçilen konum
            adı, tarih aralığı ve uygulama dili sunucularımız üzerinden
            iletilir. E-posta adresiniz, kullanıcı adınız veya kimlik bilgileriniz
            yapay zeka sağlayıcılarına gönderilmez.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3 text-gray-900">
          5. Veri Güvenliği ve Saklama Süresi
        </h2>
        <p>
          Verileriniz aktarım sırasında HTTPS/TLS ile şifrelenir ve erişim
          kontrolleriyle (Satır Düzeyi Güvenlik / RLS) korunur. Hesap
          verileriniz ve arşiv kayıtlarınız, hesabınız aktif olduğu sürece
          saklanır. Hesabınızı sildiğinizde tüm kişisel verileriniz kalıcı
          olarak kaldırılır.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3 text-gray-900">
          6. Veri Silme Hakkı
        </h2>
        <p className="mb-4">
          Hesabınızı ve ilişkili tüm kişisel verilerinizi (profil, kimlik
          doğrulama kayıtları, kota kayıtları ve kaydedilen keşif arşivi)
          dilediğiniz zaman:
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            Uygulama içerisinden{" "}
            <strong className="text-gray-900">Profil &gt; Hesabı Sil</strong>{" "}
            adımlarını izleyerek anında ve kalıcı olarak silebilirsiniz, veya
          </li>
          <li>
            Uygulamaya erişiminiz yoksa{" "}
            <Link
              href="/delete-account/tr"
              className="text-blue-600 hover:text-blue-800 hover:underline transition-colors font-semibold"
            >
              Hesap Silme
            </Link>{" "}
            sayfamızdaki talimatlar doğrultusunda{" "}
            <a
              href="mailto:supportpastport@gmail.com"
              className="text-blue-600 hover:text-blue-800 hover:underline transition-colors font-semibold"
            >
              supportpastport@gmail.com
            </a>{" "}
            adresine kayıtlı e-posta adresinizden talepte bulunabilirsiniz.
            E-posta ile iletilen silme talepleri en geç{" "}
            <strong className="text-gray-900">7 iş günü</strong> içinde
            tamamlanır.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3 text-gray-900">
          7. Çocukların Gizliliği
        </h2>
        <p>
          PastPort, 13 yaşın altındaki çocuklara yönelik değildir ve 13 yaşın
          altındaki kişilerden bilerek kişisel veri toplamaz. 13 yaşın altındaki
          bir çocuğa ait verilerin toplandığını fark ederseniz lütfen bizimle
          iletişime geçin; ilgili veriler derhal silinecektir.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3 text-gray-900">
          8. Değişiklikler ve İletişim
        </h2>
        <p className="mb-4">
          Bu Gizlilik Politikası zaman zaman güncellenebilir. Güncel sürüm her
          zaman bu sayfada ve uygulama içindeki ilgili bağlantıda yayınlanır.
          Sorularınız veya veri talepleriniz için bizimle iletişime
          geçebilirsiniz:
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
