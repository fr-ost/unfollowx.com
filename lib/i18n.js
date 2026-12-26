import fs from 'node:fs';
import path from 'node:path';
import { EXTENSION } from '@/lib/site';

// Localized landing pages (/es, /pt-br, /hi, /id, /tr, /ar, /ja, /fr, /de).
// Body copy comes from the developer's official Chrome Web Store translations
// (fr-ost/UNFOLLOWX → STORE_LISTING.md → "Translated listings"), extracted to
// content/i18n/<slug>.json. Only the short interface strings below were
// written for the website.

export const LOCALES = [
  {
    slug: 'es', hreflang: 'es', ogLocale: 'es_ES', name: 'Español', dir: 'ltr',
    ui: {
      cta: 'Añadir a Chrome: gratis', where: 'Es gratis, sin ningún plan de pago, y funciona en Chrome o Edge en un ordenador, no en el móvil.',
      trust: ['Gratis para siempre', 'Sin registro', 'Sin suscripción', 'Sin contraseña de X'],
      shots: 'La extensión real', caption: 'Interfaz real de la extensión (en inglés) · cuentas de ejemplo',
      privacy: 'Política de privacidad (en inglés)', english: 'Leer en inglés', languages: 'Idiomas',
      featureNote: 'Si está activado el uso anónimo de funciones (activado en las instalaciones nuevas), también envía qué funciones se usan y si funcionan, solo con recuentos y valores fijos. Puedes desactivarlo en Ajustes.',
      adsNote: 'Desde la versión 7.4.5, en Chrome y Edge, la ventana emergente y el panel muestran un pequeño anuncio de AdsOnBread cada uno. Para mostrarlo y contarlo, AdsOnBread recibe el idioma de tu navegador, un ID aleatorio que cambia cada 24 horas, si el anuncio se vio o se pulsó y el país desde el que te conectas (por tu dirección IP). Nunca tu cuenta de X ni tus listas. Los anuncios no se pueden desactivar.',
      bandTitle: 'Tu lista de seguidos en X. Tus reglas.', bandText: 'Herramientas potentes para gestionar a quién sigues, sin pagar ninguna suscripción.'
    }
  },
  {
    slug: 'pt-br', hreflang: 'pt-BR', ogLocale: 'pt_BR', name: 'Português (Brasil)', dir: 'ltr',
    ui: {
      cta: 'Adicionar ao Chrome: grátis', where: 'É grátis, sem nenhum plano pago, e funciona no Chrome ou no Edge, no computador, não no celular.',
      trust: ['Grátis para sempre', 'Sem cadastro', 'Sem assinatura', 'Sem senha do X'],
      shots: 'A extensão de verdade', caption: 'Interface real da extensão (em inglês) · contas de exemplo',
      privacy: 'Política de privacidade (em inglês)', english: 'Ler em inglês', languages: 'Idiomas',
      featureNote: 'Se o uso anônimo de recursos estiver ativado (ativado em novas instalações), ela também envia quais recursos são usados e se funcionam, apenas com contagens e valores fixos. Você pode desativar nas Configurações.',
      adsNote: 'A partir da versão 7.4.5, no Chrome e no Edge, o pop-up e o painel mostram, cada um, um pequeno anúncio da AdsOnBread. Para exibi-lo e contá-lo, a AdsOnBread recebe o idioma do seu navegador, um ID aleatório que muda a cada 24 horas, se o anúncio foi visto ou clicado e o país de onde você se conecta (pelo seu endereço IP). Nunca sua conta do X ou suas listas. Os anúncios não podem ser desativados.',
      bandTitle: 'Sua lista de seguidos no X. Suas regras.', bandText: 'Ferramentas poderosas para gerenciar quem você segue, sem pagar assinatura.'
    }
  },
  {
    slug: 'hi', hreflang: 'hi', ogLocale: 'hi_IN', name: 'हिन्दी', dir: 'ltr',
    ui: {
      cta: 'Chrome में जोड़ें: मुफ़्त', where: 'यह मुफ़्त है, इसका कोई पेड प्लान नहीं है, और यह कंप्यूटर पर Chrome या Edge में चलता है, फ़ोन पर नहीं।',
      trust: ['हमेशा के लिए मुफ़्त', 'कोई साइन-अप नहीं', 'कोई सब्सक्रिप्शन नहीं', 'X पासवर्ड की ज़रूरत नहीं'],
      shots: 'असली एक्सटेंशन', caption: 'एक्सटेंशन का असली इंटरफ़ेस (अंग्रेज़ी में) · नमूना अकाउंट',
      privacy: 'गोपनीयता नीति (अंग्रेज़ी में)', english: 'अंग्रेज़ी में पढ़ें', languages: 'भाषाएँ',
      featureNote: 'अगर गुमनाम फ़ीचर-उपयोग साझा करना चालू है (नए इंस्टॉलेशन में यह चालू रहता है), तो यह यह भी भेजता है कि कौन-से फ़ीचर इस्तेमाल होते हैं और वे काम करते हैं या नहीं, सिर्फ़ गिनती और तय मान। आप इसे सेटिंग्स में बंद कर सकते हैं।',
      adsNote: 'वर्ज़न 7.4.5 से, Chrome और Edge में पॉपअप और डैशबोर्ड, दोनों में AdsOnBread का एक-एक छोटा विज्ञापन दिखता है। उसे दिखाने और गिनने के लिए AdsOnBread को आपके ब्राउज़र की भाषा, हर 24 घंटे में बदलने वाली एक रैंडम ID, विज्ञापन देखा या क्लिक किया गया या नहीं, और आपके कनेक्शन का देश (आपके IP पते से) मिलता है। आपका X अकाउंट या आपकी सूचियाँ कभी नहीं। विज्ञापन बंद नहीं किए जा सकते।',
      bandTitle: 'आपकी X फ़ॉलोइंग लिस्ट। आपके नियम।', bandText: 'बिना किसी सब्सक्रिप्शन के, फ़ॉलोइंग मैनेज करने के दमदार टूल।'
    }
  },
  {
    slug: 'id', hreflang: 'id', ogLocale: 'id_ID', name: 'Bahasa Indonesia', dir: 'ltr',
    ui: {
      cta: 'Tambahkan ke Chrome: gratis', where: 'Gratis, tanpa paket berbayar, dan berjalan di Chrome atau Edge di komputer, bukan di ponsel.',
      trust: ['Gratis selamanya', 'Tanpa daftar', 'Tanpa langganan', 'Tanpa kata sandi X'],
      shots: 'Ekstensi aslinya', caption: 'Antarmuka asli ekstensi (dalam bahasa Inggris) · akun contoh',
      privacy: 'Kebijakan privasi (dalam bahasa Inggris)', english: 'Baca dalam bahasa Inggris', languages: 'Bahasa',
      featureNote: 'Jika berbagi penggunaan fitur secara anonim aktif (aktif pada pemasangan baru), ekstensi juga mengirim fitur mana yang digunakan dan apakah berfungsi, hanya berupa jumlah dan nilai tetap. Anda dapat mematikannya di Pengaturan.',
      adsNote: 'Mulai versi 7.4.5, di Chrome dan Edge, popup dan dasbor masing-masing menampilkan satu iklan kecil dari AdsOnBread. Untuk menampilkan dan menghitungnya, AdsOnBread menerima bahasa browser Anda, ID acak yang berganti setiap 24 jam, apakah iklan dilihat atau diklik, dan negara asal koneksi Anda (dari alamat IP Anda). Tidak pernah akun X atau daftar Anda. Iklan tidak dapat dimatikan.',
      bandTitle: 'Daftar mengikuti X Anda. Aturan Anda.', bandText: 'Alat canggih untuk mengelola akun yang Anda ikuti, tanpa membayar langganan.'
    }
  },
  {
    slug: 'tr', hreflang: 'tr', ogLocale: 'tr_TR', name: 'Türkçe', dir: 'ltr',
    ui: {
      cta: 'Chrome’a ekle: ücretsiz', where: 'Ücretsizdir, ücretli planı yoktur ve telefonda değil, bilgisayarda Chrome veya Edge’de çalışır.',
      trust: ['Sonsuza dek ücretsiz', 'Kayıt yok', 'Abonelik yok', 'X şifresi gerekmez'],
      shots: 'Gerçek eklenti', caption: 'Eklentinin gerçek arayüzü (İngilizce) · örnek hesaplar',
      privacy: 'Gizlilik politikası (İngilizce)', english: 'İngilizce oku', languages: 'Diller',
      featureNote: 'Anonim özellik kullanımı paylaşımı açıksa (yeni kurulumlarda açıktır), hangi özelliklerin kullanıldığı ve çalışıp çalışmadığı da gönderilir; yalnızca sayılar ve sabit değerler. Ayarlar’dan kapatabilirsin.',
      adsNote: '7.4.5 sürümünden itibaren, Chrome ve Edge’de açılır pencere ve panel, AdsOnBread’den birer küçük reklam gösterir. Reklamı göstermek ve saymak için AdsOnBread’e tarayıcının dili, 24 saatte bir değişen rastgele bir kimlik, reklamın görülüp görülmediği ya da tıklanıp tıklanmadığı ve bağlandığın ülke (IP adresinden) gider. X hesabın ya da listelerin asla gitmez. Reklamlar kapatılamaz.',
      bandTitle: 'X takip listen. Senin kuralların.', bandText: 'Abonelik ödemeden, takip listeni yönetmek için güçlü araçlar.'
    }
  },
  {
    slug: 'ar', hreflang: 'ar', ogLocale: 'ar_AR', name: 'العربية', dir: 'rtl',
    ui: {
      cta: 'أضِف إلى Chrome: مجانًا', where: 'وهو مجاني بلا أي باقة مدفوعة، ويعمل في Chrome أو Edge على الكمبيوتر، لا على الهاتف.',
      trust: ['مجاني للأبد', 'بدون تسجيل', 'بدون اشتراك', 'بدون كلمة مرور X'],
      shots: 'الإضافة الحقيقية', caption: 'واجهة الإضافة الحقيقية (بالإنجليزية) · حسابات تجريبية',
      privacy: 'سياسة الخصوصية (بالإنجليزية)', english: 'اقرأ بالإنجليزية', languages: 'اللغات',
      featureNote: 'إذا كانت مشاركة استخدام الميزات بشكل مجهول مفعّلة (وهي مفعّلة في التثبيتات الجديدة)، فإن الإضافة ترسل أيضًا الميزات المستخدمة وما إذا كانت تعمل، بأعداد وقيم ثابتة فقط. يمكنك إيقافها من الإعدادات.',
      adsNote: 'اعتبارًا من الإصدار 7.4.5، وفي Chrome وEdge، تعرض كل من النافذة المنبثقة ولوحة التحكم إعلانًا صغيرًا واحدًا من AdsOnBread. ولعرضه واحتسابه، تتلقى AdsOnBread لغة متصفحك، ومعرّفًا عشوائيًا يتغير كل 24 ساعة، وما إذا شوهد الإعلان أو نُقر عليه، والبلد الذي تتصل منه (من عنوان IP الخاص بك). ولا تتلقى أبدًا حسابك على X أو قوائمك. ولا يمكن إيقاف الإعلانات.',
      bandTitle: 'قائمة متابعاتك على X. بقواعدك أنت.', bandText: 'أدوات قوية لإدارة من تتابعهم، دون دفع أي اشتراك.'
    }
  },
  {
    slug: 'ja', hreflang: 'ja', ogLocale: 'ja_JP', name: '日本語', dir: 'ltr',
    ui: {
      cta: 'Chrome に追加（無料）', where: '無料で、有料プランはありません。スマートフォンではなく、パソコンの Chrome または Edge で動作します。',
      trust: ['ずっと無料', '登録不要', 'サブスクリプションなし', 'X のパスワード不要'],
      shots: '実際の拡張機能', caption: '拡張機能の実際の画面（英語表示）· サンプルアカウント',
      privacy: 'プライバシーポリシー（英語）', english: '英語で読む', languages: '言語',
      featureNote: '「機能の利用状況を匿名で共有」がオンの場合（新規インストールでは最初からオン）、どの機能が使われ、正しく動いているかも送信します。送信するのは件数と決まった値だけです。設定でオフにできます。',
      adsNote: 'バージョン 7.4.5 から、Chrome と Edge のポップアップとダッシュボードには、AdsOnBread の小さな広告がそれぞれ 1 つ表示されます。広告の表示と集計のために、AdsOnBread にはブラウザの言語、24 時間ごとに変わるランダムな ID、広告が表示・クリックされたかどうか、接続元の国（IP アドレスから判定）が伝わります。X アカウントやリストが伝わることは決してありません。広告をオフにすることはできません。',
      bandTitle: 'X のフォロー中リストを、あなたのルールで。', bandText: 'フォローを管理するための強力なツールを、サブスクリプション料金なしで使えます。'
    }
  },
  {
    slug: 'fr', hreflang: 'fr', ogLocale: 'fr_FR', name: 'Français', dir: 'ltr',
    ui: {
      cta: 'Ajouter à Chrome, gratuit', where: 'UnfollowX Pro est gratuit, sans formule payante, et fonctionne dans Chrome ou Edge sur un ordinateur, pas sur téléphone.',
      trust: ['Gratuit pour toujours', 'Sans inscription', 'Sans abonnement payant', 'Sans mot de passe X'],
      shots: 'La véritable extension', caption: 'Interface réelle de l’extension (en anglais) · comptes d’exemple',
      privacy: 'Politique de confidentialité (en anglais)', english: 'Lire en anglais', languages: 'Langues',
      featureNote: 'Si le partage de l’utilisation anonyme des fonctionnalités est activé (il l’est sur les nouvelles installations), l’extension indique aussi quelles fonctionnalités sont utilisées et si elles fonctionnent, uniquement avec des nombres et des valeurs fixes. Vous pouvez le désactiver dans les Paramètres.',
      adsNote: 'À partir de la version 7.4.5, dans Chrome et Edge, la fenêtre de l’extension et le tableau de bord affichent chacun une petite publicité d’AdsOnBread. Pour l’afficher et la compter, AdsOnBread reçoit la langue de votre navigateur, un identifiant aléatoire qui change toutes les 24 heures, si la publicité a été vue ou cliquée, et le pays depuis lequel vous vous connectez (d’après votre adresse IP). Jamais votre compte X ni vos listes. Les publicités ne peuvent pas être désactivées.',
      bandTitle: 'Vos abonnements X. Vos règles.', bandText: 'Des outils puissants pour gérer les comptes que vous suivez, sans payer d’abonnement.'
    }
  },
  {
    slug: 'de', hreflang: 'de', ogLocale: 'de_DE', name: 'Deutsch', dir: 'ltr',
    ui: {
      cta: 'Zu Chrome hinzufügen: gratis', where: 'Es ist kostenlos, ohne Bezahlversion, und läuft in Chrome oder Edge am Computer, nicht auf dem Handy.',
      trust: ['Für immer kostenlos', 'Ohne Anmeldung', 'Ohne Abo', 'Ohne X-Passwort'],
      shots: 'Die echte Erweiterung', caption: 'Echte Oberfläche der Erweiterung (auf Englisch) · Beispielkonten',
      privacy: 'Datenschutzerklärung (auf Englisch)', english: 'Auf Englisch lesen', languages: 'Sprachen',
      featureNote: 'Ist „Anonyme Funktionsnutzung teilen“ eingeschaltet (bei neuen Installationen ist es an), sendet die Erweiterung auch, welche Funktionen genutzt werden und ob sie funktionieren, nur als Zählungen und feste Werte. Du kannst das in den Einstellungen ausschalten.',
      adsNote: 'Ab Version 7.4.5 zeigen Pop-up und Dashboard in Chrome und Edge je eine kleine Anzeige von AdsOnBread. Um sie anzuzeigen und zu zählen, bekommt AdsOnBread die Sprache deines Browsers, eine zufällige ID, die alle 24 Stunden wechselt, ob die Anzeige gesehen oder angeklickt wurde, und das Land, aus dem du dich verbindest (anhand deiner IP-Adresse). Niemals dein X-Konto oder deine Listen. Die Anzeigen lassen sich nicht abschalten.',
      bandTitle: 'Deine Liste „Folge ich“ auf X. Deine Regeln.', bandText: 'Starke Tools, um zu verwalten, wem du folgst, ganz ohne Abo.'
    }
  }
];

export const LOCALE_SLUGS = LOCALES.map((l) => l.slug);

/** hreflang → path map shared by the homepage, localized pages and sitemap. */
export const LANGUAGE_ALTERNATES = {
  en: '/',
  ...Object.fromEntries(LOCALES.map((l) => [l.hreflang, `/${l.slug}`])),
  'x-default': '/'
};

const DIR = path.join(process.cwd(), 'content', 'i18n');

// Page titles / H1s: the official store titles with only the “and unlimited”
// words removed, so the headline leads with “free” and fits ~60 characters.
// No new translation — every remaining word is from the store listing.
const TITLES = {
  es: 'UnfollowX Pro: dejar de seguir en masa en X (Twitter), gratis',
  'pt-br': 'UnfollowX Pro: unfollow em massa no X (Twitter), grátis',
  hi: 'UnfollowX Pro: X (Twitter) के लिए मुफ़्त मास अनफ़ॉलो',
  id: 'UnfollowX Pro: Unfollow Massal di X (Twitter), Gratis',
  tr: 'Twitter Takip Etmeyenler ve Toplu Takipten Çıkma | UnfollowX Pro',
  ar: 'UnfollowX Pro: إلغاء المتابعة الجماعي على X (تويتر) مجانًا',
  ja: 'UnfollowX Pro：X（Twitter）の一括フォロー解除を無料で',
  de: 'UnfollowX Pro: Massen-Entfolgen auf X (Twitter), kostenlos',
  fr: 'UnfollowX Pro : unfollow en masse sur X (Twitter), gratuit'
};

export function getLocale(slug) {
  const meta = LOCALES.find((l) => l.slug === slug);
  if (!meta) return null;
  const content = JSON.parse(fs.readFileSync(path.join(DIR, `${slug}.json`), 'utf8'));
  // The language list comes from lib/site.js, so it can't fall behind a release.
  content.sections.also.items = content.sections.also.items.map((item) => (item === '{languages}' ? EXTENSION.languages.join(', ') : item));
  return { ...meta, ...content, storeTitle: content.title, title: TITLES[slug] || content.title };
}

const ARTICLES = path.join(process.cwd(), 'content', 'articles');

/** True when content/articles/<lang>/<slug>.md exists (a translated guide). */
export const hasLocalArticle = (lang, slug) => fs.existsSync(path.join(ARTICLES, lang, `${slug}.md`));

/** Points an internal link to its translation in `lang`, or returns it unchanged. */
export function localizeHref(href, lang) {
  if (lang === 'en' || !href.startsWith('/')) return href;
  const [pathname, hash] = href.split('#');
  const suffix = hash ? `#${hash}` : '';
  if (pathname === '/' && !hash) return `/${lang}`;
  if (/^\/(mass-unfollow-twitter|twitter-non-followers-checker|x-follower-tracker)$/.test(pathname)) return `/${lang}${pathname}${suffix}`;
  const slug = pathname.match(/^\/blog\/([a-z0-9-]+)$/)?.[1];
  // Heading anchors differ per language, so a link to a translated guide drops them.
  if (slug && hasLocalArticle(lang, slug)) return `/${lang}/blog/${slug}`;
  return href;
}

/** The same for every [text](/link) in a string. */
export const localizeLinks = (text, lang) => (lang === 'en' ? text : text.replace(/\]\((\/[^)\s]*)\)/g, (_, href) => `](${localizeHref(href, lang)})`));

/** Store headings are ALL CAPS; render those in sentence case (mixed case and scripts without case are unchanged). */
export function headingCase(text, hreflang) {
  const lower = text.toLocaleLowerCase(hreflang);
  if (lower === text || text !== text.toLocaleUpperCase(hreflang)) return text;
  const first = lower.charAt(0).toLocaleUpperCase(hreflang) + lower.slice(1);
  return first.replace(/\bx\b/g, 'X').replace(/\btwitter\b/gi, 'Twitter');
}
