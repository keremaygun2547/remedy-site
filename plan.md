# Remedy Grup Web Sitesi — Proje Planı (v2)

## Konsept Özeti
Tek sayfalık, scroll-driven kurumsal web sitesi. Anlatım dili Mittel Co. (mittelco.com.tr) referans alınarak sadeleştirildi: minimal, zarif, scroll ile açılan bölümler. Bina/karakter illüstrasyon konsepti korunuyor ama **3 fazlı bir "sahne"** olarak sadeleştirildi (kat kat değil).

## Scroll Sahnesi — 3 Faz

### Faz 1 — Dışarıdan Bakış (Hero)
- Bina dış cephe illüstrasyonu, full-screen
- Kısa slogan + "Aşağı Kaydır" prompt'u (Mittel'deki "Aşağı Kaydır" gibi sade bir CTA)
- Bu fazda gösterilen hizmetler (dışarıda yapılan işler):
  - **Güvenlik** (giriş/kapı kontrolü karakteri)
  - **Yüksekte çalışma / cam silme** (cephede halat/platformla asılı karakter)
- Hover/tap ile karakter üzerinde glow + kısa hizmet açıklaması

### Faz 2 — İçeri Giriş
- Scroll devam edince bina dış cepheden iç kesit görünümüne geçiyor (transform/opacity ile, kat kat değil tek geçiş)
- Bina iç kesit: ön cephe açık, katlar ayrık (referans görsel notu korunuyor)
- Bu fazda gösterilen hizmetler:
  - **Temizlik**
  - **Teknik personel / mühendis**
  - **Danışmanlık** (ofis/toplantı odası hissi veren bir kat)
- Aynı hover/glow etkileşimi

### Faz 3 — Dışarı Çıkış
- Kamera/illüstrasyon tekrar dış cepheye dönüyor — "tur bitti" hissi veren kapanış anı
- Bina illüstrasyon sahnesi burada sona eriyor, sayfa normal scroll'a geçiyor

## Statik Bölümler (Faz 3'ten Sonra — Mittel Tarzı Sade Layout)
Bina/illüstrasyon bittikten sonrası klasik, düz bir kurumsal site akışı:

1. **Hakkımızda / Neden Remedy Grup** — kısa metin, öne çıkan rakamlar (kaç yıldır, kaç personel, kaç proje vb.)
2. **Hizmetler Özeti** — 5 hizmetin (güvenlik, temizlik, yüksekte çalışma, teknik personel, danışmanlık) kart halinde tekrar özeti (illüstrasyon sahnesini kaçıranlar için)
3. **İletişim** — form (Mittel'deki gibi sade: isim, e-posta, mesaj + Gönder)
4. **Footer** — Adres, telefon, sosyal medya (Instagram/LinkedIn), Remedy Grup logosu

## Tech Stack (değişmedi)
- Next.js 16.2 (App Router, Turbopack)
- TypeScript
- Tailwind CSS v4 (`@theme` bloğu, `globals.css`)
- `motion` paketi (`useScroll` / `useTransform`)
- Fontlar: Montserrat (başlık) + Inter (gövde), `next/font`
- Deploy: Vercel

## Design Tokens (değişmedi)
```
Renkler: primary #1e3a5f, primary-dark #022448, secondary #f97316,
secondary-dark #9d4300, surface, surface-container-low, on-surface,
on-surface-variant
Radius: rounded-btn (0.5rem), rounded-card (1.5rem)
Gölge: shadow-card (navy tonlu soft)
Spacing: py-section (80px), gutter 24px, container-max 1280px
Tipografi: .text-h1/h2/h3 responsive ölçek (48→32px mobil)
```

## Component Breakdown
- `BuildingScrollScene` — Faz 1-2-3'ü kapsayan ana interaktif component (dış → iç → dış geçişi + karakter hover'ları)
  - Alt component'ler: `BuildingExterior`, `BuildingInteriorCutaway`, `CharacterHotspot` (hover/tap glow + tooltip)
- `AboutSection` — Hakkımızda / rakamlar
- `ServicesGrid` — Hizmetler özet kartları
- `ContactSection` — İletişim formu
- `Footer` — Adres, telefon, sosyal medya
- `Header` / `Navbar` — sabit üst menü (mevcut, doğrulanması bekleniyor)

## Görsel Asset Listesi
| Dosya | Açıklama | Faz |
|---|---|---|
| `building-exterior.png` | Bina dış cephe (hero) | 1 & 3 |
| `building-interior-cutaway.png` | Bina isometric kesit, ön cephe açık, katlar ayrık | 2 |
| `character-security.png` | Güvenlik görevlisi | 1 |
| `character-window-cleaner.png` | Cam silme ekibi (halat/platform) | 1 |
| `character-cleaner.png` | Temizlik görevlisi | 2 |
| `character-engineer.png` | Mühendis/teknik personel | 2 |
| `character-reception.png` | Danışma / danışmanlık görevlisi | 2 |

Stil bloğu (her prompta ekle):
`flat vector illustration, minimal flat design, clean geometric shapes, simple facial features, navy blue (#1e3a5f) and orange (#f97316) color palette, corporate professional style, transparent background, no shadow, vector art`

## Bağlı Araçlar
- **21st.dev Magic MCP** — UI component üretimi (kota sınırlı, ~100 kredi/ay — dikkatli kullan)
- **media-pipeline MCP** (Gemini Nano Banana / gemini-3-pro-image-preview) — `create_asset` ile görsel üretimi
- **UI/UX skill** — aktif tutulmalı

## Bilinen Riskler
1. **21st.dev Magic MCP** context kaybedip alakasız içerik üretebiliyor — her çıktıyı kontrol et, gerekirse "Remedy Grup bir inşaat firması değil, tesis yönetimi/işgücü firması" diye hatırlat
2. **Görsel stil tutarlılığı**: bina ve tüm karakterler aynı stilde olmalı (flat vector, navy/orange, transparan arka plan)
3. **Faz 1→2→3 geçişi** hâlâ projenin en kritik parçası, ama artık "N kat" yerine 3 sabit state arasında geçiş olduğu için eskisinden daha az riskli. Yine de önce placeholder renkli kutularla (dış = mavi kutu, iç = turuncu kutu, dışarı çıkış = mavi kutuya dönüş) test edilmeli
4. **Beklenti kalibrasyonu**: Nike/Apple tarzı 3D/WebGL deneyimi hedeflenmiyor; hedef, sektördeki (tesis yönetimi) rakiplere göre belirgin şekilde daha yaratıcı bir site — Mittel Co. seviyesinde zarif ve sade

## Sıradaki Adımlar
1. Header component'in düzeltilmiş halini doğrula
2. `BuildingScrollScene`'i placeholder kutularla kur — 3 faz geçişini (dış → iç → dış) test et
3. Statik bölümleri (`AboutSection`, `ServicesGrid`, `ContactSection`, `Footer`) placeholder içerikle kur
4. media-pipeline MCP ile asset listesini sırayla üret (önce bina dış + iç kesit, sonra karakterler)
5. Placeholder'ları gerçek assetlerle değiştir, hover/tap etkileşimlerini ekle
6. GitHub'a push + Vercel deploy

## Kerem Hakkında Bağlam
- Yeditepe Üniversitesi öğrencisi, aynı zamanda ticari yazılım geliştiriyor (Kanyon Akademi — ISG SaaS, AGNops/Co-ops — Remedy Grup için workforce management)
- Diğer projeler de Next.js + Supabase + TypeScript + Tailwind + Vercel stack'inde, Cursor (özellik/UI) + Claude Code (test/review) iş akışını kullanıyor
- Pratik, iteratif çalışma stilini seviyor; büyük adımları küçük onay noktalarına bölmeyi tercih ediyor
