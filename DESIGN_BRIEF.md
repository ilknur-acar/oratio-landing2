# Design Brief — Oratio (English Speaking Coach)

**Versiyon:** 1.0 | **Tarih:** Nisan 2026

---

## 1. Ürün Nedir?

Oratio, kullanıcıların İngilizce konuşma pratiği yapmasına ve anında AI geri bildirimi almasına olanak tanıyan bir web uygulaması. Kullanıcı konuşur, uygulama dinler, puanlar, yönlendirir.

**Temel döngü:** Konuşma konusu al → Mikrofona konuş → Transkript + puan al → Gelişimi takip et

---

## 2. Hedef Kullanıcı

| Profil | Detay |
|--------|-------|
| Yaş | 18–35 |
| Hedef | IELTS / TOEFL / YÖKDİL sınavı veya genel gelişim |
| Seviye | A2–C1 arası |
| Cihaz | Önce mobil, masaüstü ikincil |
| Motivasyon | Konuşma korkusu, tutarsız pratik, geri bildirim eksikliği |

**Temel kullanıcı içgörüsü:** "Konuşmak istiyorum ama yanlış yapacağım korkusuyla başlayamıyorum." Oratio bu korkuyu yargısız, özel bir ortam sunarak kırar.

---

## 3. Marka Kişiliği

**Ton:** Net, yüreklendirici, yargısız. Öğretmen değil, koç.

**Kelimelerle:** Motivasyon verici · Samimi · Akıllı · Sakin

**Kelimelerle değil:** Kurumsal · Soğuk · Gösterişli · Karmaşık

**Referans his:** Bir spor uygulamasının disiplini + bir terapi uygulamasının güvenli hissi

---

## 4. Renk Sistemi

### Anlam Haritası

| Renk | Kullanım Amacı | Light | Dark |
|------|---------------|-------|------|
| **Cyan** | Brand primary · Grammar kategorisi · CTA · Mikrofon | `#0099CC` | `#00D4FF` |
| **Lime** | Vocabulary kategorisi · Başarı · Pozitif ilerleme | `#6DBF00` | `#CCFF00` |
| **Warm** | Fluency kategorisi · Dikkat · Aksiyon | `#FF5733` | `#FF6B35` |
| **Yüzey** | Kart arkaplanı | `#FFFFFF` | `#141414` |
| **Arka plan** | Sayfa zemini | `#F5F7FA` | `#0A0A0A` |
| **Metin** | Birincil metin | `#111827` | `#F5F5F5` |
| **Muted** | İkincil metin, label | `#6B7280` | `#666666` |
| **Border** | Kart/input çerçeve | `#E5E7EB` | `#2A2A2A` |

**Kural:** Üç brand rengi (cyan, lime, warm) yalnızca anlam taşıdıkları yerde kullanılır — dekoratif amaçla kullanılmaz.

---

## 5. Tipografi

**Font:** Plus Jakarta Sans (Google Fonts)

| Kullanım | Weight | Boyut (mobil) |
|----------|--------|---------------|
| Sayfa başlığı | 800 | 28–32px |
| Bölüm başlığı | 700 | 20–24px |
| Kart başlığı | 600 | 16–18px |
| Puan rakamı | 700 | 64–72px |
| Gövde metin | 400 | 14–16px |
| Label / overline | 600 | 11px, `letter-spacing: 0.1em`, UPPERCASE |

**Overline pattern:** `─── BAŞLIK` — ince cyan çizgi + büyük harf label. Bölüm başlarında tutarlı kullanılır.

---

## 6. Boşluk ve Layout

- **Max genişlik:** 512px (mobil-first, app ekranları) / 1120px (landing)
- **Padding:** Sayfa kenarı `28px`, kart içi `20–24px`
- **Section padding:** `96px 0` (landing) / `24–32px` (app ekranları)
- **Border-radius:** Kart `16px`, buton `8px`, pill `999px`
- **Grid:** Tek kolon (mobil app), 2–3 kolon (landing desktop)

---

## 7. Bileşen Sistemi

### Kartlar
Beyaz/koyu yüzey + `1px solid border` + `16px radius`. Gölge yok — düz, temiz.

### Butonlar
- **Primary:** Cyan fill, beyaz metin, `8px radius`, hover'da `ctaGlow` animasyonu
- **Secondary:** Border + metin, fill yok
- **Ghost:** Yalnızca metin, hafif hover bg

### Puan Göstergesi
- Büyük rakam (72px, bold) + kategori rengiyle gradient
- Alt bar: `transition: width 700ms cubic-bezier(0.16,1,0.3,1)` — animate ile doldu

### Mikrofon Butonu
- Yuvarlak, büyük (dokunma hedefi min 64px)
- Kayıt sırasında: `micPulse` animasyonu — cyan halka dışa doğru yayılır
- Aktif değilken: nötr gri

### Ses Dalgası (Recording)
7 bar, sıralı animasyon, cyan renk. Kullanıcıya "dinliyorum" hissi verir.

---

## 8. Animasyon Kuralları

| Animasyon | Nerede | Süre |
|-----------|--------|------|
| `micPulse` | Kayıt sırasında mikrofon | 1.4s infinite |
| `ctaGlow` | Hero CTA butonu | 2.4s infinite |
| Puan sayacı | Feedback ekranı, rakam 0'dan çıkar | ~700ms |
| Progress bar | Feedback kategori barları | 700ms ease |
| Fade-in scroll | Landing bölümleri görünürken | 300ms |
| Wave bars | Ses kaydı göstergesi | 0.7–1s infinite |

**Sınır:** Animasyon süresi 300ms'i geçmez (wave/pulse hariç, onlar arayüz geri bildirimi). Her ekranda en fazla 1 aktif animasyon.

---

## 9. Ekranlar ve Amaçları

| Ekran | Kullanıcı sorusu | Tasarım önceliği |
|-------|-----------------|-----------------|
| Landing `/` | "Bu ne, benim için mi?" | Hero netliği, demo erişimi, güven |
| Login `/login` | "Nasıl giriş yapabilirim?" | Sürtünmesiz magic link akışı |
| Onboarding `/onboarding` | "Seviyem ne, ne çalışmalıyım?" | 3 adım, ilerleme çubuğu, motivasyon |
| Practice `/practice` | "Hadi konuşayım" | Mikrofon odaklı, sade, güvenli his |
| Feedback | "Ne kadar iyi yaptım?" | Puan okunabilirliği, motive edici mesaj |
| Progress `/progress` | "Gelişiyor muyum?" | Grafik netliği, haftalık özet |

---

## 10. Dark Mode

Her iki tema eşit kalitede tasarlanır — dark mode afterthought değil, birincil seçenek.

- Toggle: Sağ üst köşe, `38px × 21px` pill switch
- `localStorage`'da kalıcı
- Geçiş: `0.25s` background + color transition
- Dark'ta cyan ve lime daha parlak (`#00D4FF`, `#CCFF00`) — kontrast korumak için

---

## 11. Erişilebilirlik Hedefleri

- Metin/arka plan kontrast oranı: **WCAG AA minimum** (4.5:1)
- Tüm buton ve ikonlarda `aria-label`
- Dokunma hedefi: minimum **44×44px**
- Klavye navigasyonu: tab sırası mantıklı, odak göstergesi görünür
- Lighthouse Erişilebilirlik skoru: **90+**

---

## 12. Performans Hedefleri

- Lighthouse Performance: **90+**
- LCP (Largest Contentful Paint): **< 2.5 saniye**
- Görseller: WebP, `next/image` ile optimize
- 3. parti scriptler: `strategy="afterInteractive"` veya `"lazyOnload"`

---

## 13. Tasarım Kararları ve Gerekçeleri

**Neden 3 renk kategorisi?** Grammar/Vocabulary/Fluency CEFR değerlendirme kriterleriyle birebir eşleşiyor. Renkler bu kategorileri hafızada sabitliyor.

**Neden büyük puan rakamı?** Kullanıcının "başarı hissi" yaşaması için puan en önemli bilgi. Ekranda hiyerarşinin zirvesinde olmalı.

**Neden bottom nav?** Mobil kullanımda başparmak erişim bölgesi alt kısım. Practice + Progress iki ana aksiyon — ikisi de kolay erişilmeli.

**Neden landing'de hesapsız demo?** En büyük dönüşüm engeli "önce kaydol" adımı. Demo önce gelir, taahhüt sonra.
