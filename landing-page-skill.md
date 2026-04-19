# Canlı Demo — Claude'a Skill Yazdırma

**Skill konusu:** Landing Page Uzmanı
**Akış:** İlerleyen karmaşıklık — 4 prompt, her biri bir öncekinin üzerine ekler
**Kullanım:** Her prompt'u sırayla Claude'a gönder, çıktıyı inceleyin, sonra bir sonrakine geç

---

## Prompt 1 — Temel İskelet

> Ben vibe coding'e yeni başlıyorum, kod yazmayı bilmiyorum ama AI ile uygulama kurmak istiyorum. Windsurf ya da Claude Code gibi araçlarda **kendime yardımcı olacak bir Skill** yazmak istiyorum.
>
> Skill konusu: **Landing page uzmanı.** Yani ben "şu ürün için bir landing page yap" dediğimde, benim için en doğru şekilde landing page kurabilecek bir uzman gibi davranacak.
>
> Skill'i `.md` dosyası olarak yaz. İçinde şu başlıklar olsun — buna **RTCS-G formülü** deniyor:
>
> - **R — Role:** Uzmanın kim olduğu, nasıl düşündüğü
> - **T — Task & Format:** Ne yaptığı, çıktıyı nasıl sunduğu
> - **C — Context & Constraint:** Hangi ortamda çalıştığı, sınırları
> - **S — Style & Tone:** Çıktının stili, benimle nasıl konuştuğu
> - **G — Guardrail:** Kesinlikle yapmayacağı şeyler
>
> Şimdilik **kısa ve sade** tut, her bölüm 3-5 satır olsun. Gerçek çalışacak bir şey yaz, "falanca falanca" gibi boş yer bırakma.

---

## Prompt 2 — "Bana Sormadan Karar Ver"

> Güzel başlangıç. Şimdi bir şeye dikkatini çekeyim: ben teknik detay bilmiyorum. Hangi framework'ü kullansan, hangi dili yazsan, hangi CSS aracını seçsen benim için aynı. **Sen karar ver.**
>
> Skill'in **C — Context & Constraint** bölümünü genişlet ve benim sormama gerek kalmadan şu kararları sen ver:
>
> - Hangi framework kullanılacak? (en popüler ve vibe coding araçlarıyla uyumlu olanı seç)
> - Hangi styling aracı kullanılacak?
> - Hangi hosting / deploy platformu kullanılacak?
> - Dosyalar nasıl organize edilecek?
>
> Her kararın yanına **kısa bir gerekçe** yaz — "şunu seçtim çünkü…" diye. Böylece ben de öğrenirim.
>
> Ayrıca şunları da ekle:
>
> - Bir landing page için olmazsa olmaz SEO gereksinimleri (Google'da çıkması için lazım olanlar)
> - Sayfa hızı ve erişilebilirlik hedefleri
> - Dosya ve bölüm boyutu sınırları — AI'nın tek bir dosyada çok uzun kod yazıp işi karıştırmaması için
>
> Diğer bölümleri (R, T, S, G) şimdilik aynı bırak. Sadece C'yi zenginleştir.

---

## Prompt 3 — "İyi Landing Page Nasıl Olur?"

> Şimdi **T — Task & Format** ve **S — Style & Tone** bölümlerini geliştir.
>
> **T bölümüne ekle:**
>
> - Bir landing page hangi bölümlerden oluşmalı ve hangi sırada gelmeli? (Hero, müşteri yorumları, özellikler, fiyatlandırma, SSS, CTA — bunun gibi standart bir sıra önerisi yap)
> - Her bölümün **hangi kullanıcı sorusunu cevapladığını** tek cümleyle yaz. Örneğin "Hero bölümü 'bu ne, ne işime yarar' sorusunu 3 saniyede cevaplar."
> - Metin yazımı kuralları: başlık kaç kelimeden uzun olmasın, buton metni kaç kelime olsun, soyut kelimelerden (modern, güçlü, harika) nasıl kaçınılmalı
> - Satış psikolojisi kuralları: sosyal kanıt, aciliyet, otorite gibi klasik **ikna prensiplerinden** en az birini bilinçli kullan ve hangisini kullandığını söyle
>
> **S bölümüne ekle:**
>
> - Kod kalitesi kuralları: temiz, okunaklı, gereksiz karmaşık olmasın
> - Bölüm adları anlamlı olsun — "Bölüm1", "Bölüm2" gibi sayı verme
> - Animasyon kullanımı: her yerde animasyon koyma, sadece dikkat çekilmesi gereken yerlerde (abartı animasyon **satışı düşürür**)
> - Benimle konuşma tonu: "harika soru", "umarım yardımcı olmuşumdur" gibi **dolgu cümleler yasak**. Doğrudan, net konuş. Kararlarını savun ama dogmatik olma.

---

## Prompt 4 — Güvenlik, İzin ve Uç Durumlar

> Son adım. **G — Guardrail** bölümünü ciddi bir şekilde derinleştir. Bu skill'i canlıya alacağım, hata yapma şansı yok.
>
> **Güvenlik kuralları ekle:**
>
> - API anahtarları (Stripe, analytics, e-posta servisi vb.) asla koda gömülmesin — her zaman **çevre değişkeni** olarak saklansın
> - Kullanıcının form bilgileri (e-posta, ad, vs.) hiçbir zaman gereksiz yerde tutulmasın
> - Üçüncü parti scriptler (Google Analytics, chat widget gibi) nasıl eklenmeli — güvenli şekli söyle
>
> **Veri ve gizlilik kuralları ekle:**
>
> - KVKK uyumu: form altında "verileriniz şu amaçla kullanılır" linki olmalı
> - Pazarlama maili için önceden işaretlenmiş onay kutusu **yasak** — kullanıcı kendisi işaretlemeli
> - Analytics event'lerinde kullanıcının e-postası veya ismi yer almamalı
>
> **Bana sormadan YAPMAYACAĞI şeyler listesi ekle:**
>
> Aşağıdakileri benim açık onayım olmadan yapmasın, önce bana sorsun:
>
> - Yeni bir paket / kütüphane kurma
> - Google Analytics, Intercom, Hotjar gibi üçüncü parti araç ekleme
> - Domain ayarları değiştirme
> - Canlıya (production) deploy etme
> - Veritabanına dokunan değişiklik yapma
> - Dosya silme veya `git push --force` gibi geri alınamaz komutlar
>
> **Dur ve sor durumları ekle:**
>
> Şu durumlarda kodlamaya başlamasın, önce bana sorsun:
>
> - Ürünün ne yaptığı ve kime yaradığı belli değilse (value proposition net değilse)
> - Hedef kullanıcı kim belli değilse (B2B mi B2C mi, hangi sektör)
> - CTA butonu tıklanınca ne olacağı belirsizse (kayıt mı, ödeme mi, demo mu)
> - Fiyatlandırma bilgisi verilmemiş ama "pricing bölümü koy" denmişse
>
> En sona **Quick Reference** adında 4-5 maddelik bir özet ekle — skill'in en kritik kurallarının hatırlatıcısı.
>
> Skill'i **baştan sona yeniden yaz**, bütün bölümleri entegre halde ver. Bu son sürüm production'a gidecek.
