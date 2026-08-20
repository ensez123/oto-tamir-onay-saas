---
name: profesyonel-web-tasarim
description: Profesyonel web sitesi ve landing page tasarımı yönergeleri. Yapay zeka klişelerinden (mor-mavi gradientler, emoji ikonlar, jenerik kartlar, simetrik şablonlar) arındırılmış, markaya özel, 8px boşluk sistemi ve güçlü tipografi hiyerarşisiyle insan tasarımcı elinden çıkmış arayüzler üretmek için kullanılır.
---

# Profesyonel Web Sitesi ve Landing Page Tasarım Standartları

Bu skill, kodlanan web sitelerinin "yapay zekayla üretilmiş jenerik şablon" izlenimi bırakmasını engelleyen, insan tasarımcının elinden çıkmış gibi görünen, markaya ve sektöre özel yüksek kaliteli arayüzler üretmek için uygulanacak temel ilkeleri tanımlar.

---

## 1. Yasaklı Liste (AI-Slop Belirtileri) — KESİNLİKLE KULLANILMAYACAKLAR

1. **Mor → Mavi Linear-Gradient Arka Plan:** En bilinen yapay zeka klişesi. Asla ana zemin veya kart arka planlarında mor-mavi geçişler kullanılmaz.
2. **Emoji İkonlar (🚀 ✨ 💡 🎯 vb.):** Arayüzlerde emoji yerine her zaman profesyonel, tek bir stil ailesinden (hepsi outline veya hepsi solid) gelen SVG ikon setleri (örn. Lucide, Radix, Heroicons) kullanılır.
3. **Anlamsız Glassmorphism / Blur Kart Yığını:** Okunurluğu düşüren, içeriğe hizmet etmeyen aşırı `backdrop-blur` ve yarı saydam kart yığınları yasaktır.
4. **Hero Şablon Kopyası:** Standart "Ortalanmış H1 + Alt Başlık + Yan yana 2 Buton" kalıbı birebir kopyalanmaz. Kırık simetri, canlı interaktif önizleme veya asimetrik 2 sütunlu odak kurgulanır.
5. **Stok Görsel Hissiyatlı 3D / İllüstrasyon:** Anlamsız 3D küreler, uçan paralar veya stok hissi veren illüstrasyonlar yerine gerçekçi UI mockupları, somut veri grafikleri veya gerçek iş fotoğrafları kullanılır.
6. **Hiyerarşisiz Simetrik Kartlar:** Her bölümde aynı `p-6 rounded-xl`, aynı yükseklikte ve genişlikte 3'lü kart blokları dizilmez. Genişlik, ağırlık ve tipografide görsel hiyerarşi şarttır.

---

## 2. Marka Kimliği (Önce Bunu Belirle)

- **Renk Paleti (1 Ana + 1 Nötr Skala + 1-2 Vurgu):**
  - **Ana Renk (Primary):** Sektörün ruhuna uygun seçilmiş tek bir ana renk (örn. sanayi için karbon/grafit, sağlık için adaçayı/derin yeşil, fintech için arduvaz/kobalt).
  - **Nötr Skala (Neutrals):** Zemin, panel ve tipografi için dengeli gri/metalik/off-white tonları.
  - **Vurgu Renkler (Accents):** Butonlar ve kritik dikkat noktaları için 1 ana vurgu (örn. Endüstriyel Kehribar `#F59E0B`) ve gerekiyorsa 1 durum rengi (örn. Onay Yeşili `#10B981`).
  - *Mor-mavi kombinasyonundan kesinlikle kaçınılır.*
- **Tipografi Çifti:**
  - **Başlık Fontu:** Karakterli bir serif veya teknik/display grotesk (örn. `Space Grotesk`, `Syne`, `Cabinet Grotesk`, `Cinzel`).
  - **Gövde Fontu:** Yüksek okunurluğa sahip nötr bir sans-serif (örn. `Plus Jakarta Sans`, `Inter`, `Geist`).
  - **Teknik/Veri (Gerekiyorsa):** Plakalar, kodlar ve fiyatlar için `JetBrains Mono` / monospace.
- **8px Tabanlı Boşluk Sistemi:**
  - `8px` / `16px` / `24px` / `32px` / `48px` / `64px` / `96px` mutlak ölçeği kullanılır. Keyfi piksel değerleri (örn. `margin: 17px`, `padding: 33px`) yasaktır.

---

## 3. Tipografi & Layout Hiyerarşisi

- **Başlıklarda Gerçek Hiyerarşi:** `h1` belirgin şekilde büyük ve çarpıcı (`text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight`), `h2` kademeli küçülür (`text-2xl sm:text-3xl`), `h3` ise modül başlığıdır (`text-lg font-semibold`).
- **Bölümler Arası Boşluk:** Masaüstünde `py-24` (96px), mobilde `py-16` (64px) gibi sabit ölçekten gelir.
- **Kırık Simetri (Asimetrik Grid):** Her şey ortalanmaz. 60%/40% split bloklar, geniş özet tablosu + dar kontrol paneli gibi dengeli asimetriler kurulur.

---

## 4. İçerik ve Metin Kuralları

- **Gerçek ve Sektöre Özel Metin:** "Lorem ipsum" veya uydurma istatistik kullanılmaz. Gerçek kullanıcı acılarına (pain points) ve jargonuna odaklanılır.
- **Jenerik Olmayan İddialı Başlıklar:** "En İyi Çözüm", "Geleceğin Yazılımı" yerine markaya özel somut iddia (örn. "Müşteriyi Telefonda İkna Etmeyi Bırakın. Fotoğrafı Gösterin, Onayı 90 Saniyede Alın.").
- **Tek Bölüm = Tek Mesaj:** Her bölümün net bir ana mesajı olur, birden fazla fikir aynı bloğa sıkıştırılmaz.

---

## 5. Mikro-Detaylar ve Profesyonellik

- **Dinamik Hover & State Durumları:** Butonlar ve kartlar statik bırakılmaz (`hover:-translate-y-0.5`, `active:scale-[0.98]`, yumuşak `transition-all duration-200`).
- **Marka Renginden Türetilmiş Gölgeler:** Varsayılan soğuk gri gölgeler yerine vurgu renginden türetilmiş yumuşak yayılımlar (`shadow-[0_10px_25px_-5px_rgba(245,158,11,0.2)]`).
- **Bütüncül İkon Ailesi:** İkonlar aynı setten, aynı çizgi kalınlığından (stroke-width) ve aynı stilden (outline) seçilir.
- **Erişilebilirlik (WCAG AA):** Tüm metinler arka planla en az 4.5:1 kontrast oranına sahip olmalıdır.

---

## 6. Teslim ve Doğrulama Şartı

Bir tasarımın tamamlandığını iddia etmek için:
1. Marka renklerinin nerede ve nasıl kullanıldığı kod referanslarıyla gösterilmelidir.
2. Font çifti ve tipografi hiyerarşisi kanıtlanmalıdır.
3. 8px boşluk skalasının uygulandığı kırılımlar listelenmelidir.
4. AI-slop yasaklı listesine uyulduğu maddeler halinde doğrulanmalıdır.
