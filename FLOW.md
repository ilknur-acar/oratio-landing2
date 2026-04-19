# English Speech Analyzer — Uygulama Akışı

## 1. Landing (/)

### Hero Bölümü
- Başlık: "Speak. Analyze. Improve."
- Alt başlık: Kısa açıklama — konuşma pratiğinin önemi
- **Canlı speech analyzer**: Direkt mikrofon butonu, kullanıcı konuşur
  - Gerçek zamanlı transcript görünür
  - Konuşma bitince: overall skor + normalde gösterdiği gibi alanı getirir ama altı bulanıklaşır yani okuyamaz.
  - Kayıt olmadan çalışır
  - Feedback sonunda CTA: "Track your progress — Sign up free"

### Alt Bölüm (statik)
- Örnek feedback kartları (showcase)
- Özellik tanıtımı

---

## 2. Auth (/login)

### Magic Link (ana yöntem)
- Email input
- "Send magic link" butonu
- Altında text button: "Sign in with password →"

### Klasik Giriş (/signin)
- Email + password
- "Sign in" butonu
- Altında: "Don't have an account? Sign up"

### Auth Sonrası Yönlendirme
- Profile tamamlanmamışsa → /onboarding
- Tamamlanmışsa → /practice

---

## 3. Onboarding (/onboarding)

### Adım 1 — Hakkında (tek ekran, 3 soru)
- "How old are you?" → number input
- "Are you preparing for an exam?" → IELTS / TOEFL / YÖKDİL / No, just improving
- "How long have you been studying English?" → Just started / 1–2 years / 3+ years

### Adım 2 — Kelime Testi
- Açıklama: "Let's quickly find your level — pick the words you know"
- 5 tur, her turda 6 kelime (A2–C1 karışık seviyelerde)
- Kullanıcı bildiği kelimeleri seçer (çoklu seçim)
- İlerleme barı gösterilir (1/5, 2/5...)
- Süre baskısı yok, ama sade ve hızlı hissetmeli
- Arka planda gizli seviye skoru hesaplanır

### Adım 3 — Sonuç (motivasyonel)
Seviyeye göre 3 farklı mesaj (kullanıcıya seviye etiketi gösterilmez):
- Düşük: "We'll get you there — let's start building your confidence!"
- Orta: "Nice foundation! Let's take your speaking to the next level."
- Yüksek: "Impressive! Let's fine-tune your fluency."

"Let's go" butonu → /practice

---

## 4. Practice (/practice)

### Akış (tek ekranda state geçişleri)

**State 1 — Prompt**
- Kategori seçimi (Daily Life / Travel / Work / Opinion / Storytelling)
- Seviyeye uygun prompt gösterilir
- "New prompt" butonu (aynı kategoride yeni prompt üretir)
- "Start recording" butonu

**State 2 — Kayıt**
- Büyük mikrofon ikonu (animasyonlu, kayıt yapıldığını belli eder)
- Sayaç (60 sn, dolunca otomatik bitirir — kullanıcı erken de bitirebilir)
- "Stop" butonu

**State 3 — Analiz**
- "Analyzing your speech..." loading ekranı
- Kısa motivasyonel yükleme mesajları

**State 4 — Feedback**
- 3 kart: Grammar / Vocabulary / Fluency
  - Her kart: skor (0-100) + kısa yorum + somut örnek
- Overall skor (büyük, vurgulu)
- Motivasyonel mesaj (skora göre değişir)
- 2 buton: "Try again" (aynı prompt) / "New prompt"

---

## 5. Progress (/progress)

### Üst Bölüm — Bu Hafta
- Haftalık ortalama overall skor
- Kaç gün giriş yapıldı (örn. "4 of 7 days")
- Motivasyonel rozet veya mesaj

### Orta Bölüm — Skor Grafiği
- Son 14 oturumun overall skoru → çizgi grafik
- Grafiğin üzerinde "You're improving!" gibi dinamik mesaj
- Grammar / Vocabulary / Fluency için ayrı görüntülenebilir sekmeler

### Alt Bölüm — Kategori Ortalamaları
- Grammar / Vocabulary / Fluency için bar veya sayısal özet
- Hangi alanda en güçlü, hangisinde gelişim var

---

## 6. Seviye Motoru (arka planda)

- Onboarding kelime testinden başlangıç skoru atanır (DB'ye kaydedilir, kullanıcıya gösterilmez)
- Her oturumdan sonra Gemini'den gelen level_estimate ile seviye güncellenir
- Seviye, /api/prompt endpoint'inde prompt zorluğunu belirler:
  - A2 → "Describe your morning routine"
  - B1 → "Talk about a travel experience"
  - B2 → "What's your opinion on remote work?"
  - C1 → "What are the ethical implications of AI in society?"
- Kullanıcıya seviye etiketi gösterilmez, sadece motivasyonel mesajlar
