# 📸 Düğün Foto Paylaşım

Misafirlerin masadaki **QR kodu** okutup açtığı, telefonundan fotoğraf seçip yüklediği bir etkinlik sitesi. Yüklenen fotoğraflar bir **Telegram botu** üzerinden yalnızca düğün sahiplerinin bulunduğu özel bir gruba **orijinal kalitede** düşer. Böylece çift, misafirlerin çektiği fotoğrafları anında alır ve HD olarak saklayabilir. Misafirler birbirlerinin fotoğraflarını görmez.

Gerçek bir düğünde kullanıldı. Bu repo, kişisel bilgileri çıkarılmış ve ayarlanabilir hale getirilmiş sürümüdür.

<p align="center"><img src="docs/ekran.png" width="300" alt="Ekran görüntüsü" /></p>

## Özellikler

- Kurulum gerektirmez: QR kod → tarayıcı → fotoğraf seç → yükle
- Çoklu seçim, sürükle-bırak, önizleme ve tek tek kaldırma
- Fotoğraflar sıkıştırılmadan `sendDocument` ile gönderilir (HD)
- Başarılı / başarısız yükleme sayısını gösteren bilgi penceresi
- Çift isimleri ve karşılama mesajı `.env` ile değiştirilebilir

## Teknolojiler

React 19 · Vite · Telegram Bot API · Firebase Hosting · Oxlint

## Kurulum

```bash
npm install
cp .env.example .env    # değerleri doldurun
npm run dev
```

| Değişken | Açıklama |
| --- | --- |
| `VITE_EVENT_TITLE` | Başlık (ör. `Ayşe & Mehmet`) |
| `VITE_EVENT_MESSAGE` | Karşılama metni |
| `VITE_TELEGRAM_BOT_TOKEN` | BotFather'dan alınan bot anahtarı |
| `VITE_TELEGRAM_CHAT_ID` | Fotoğrafların gideceği özel grubun kimliği |

Yayınlamak için: `npm run build && firebase deploy`

## Güvenlik notu ve sonraki adım

`VITE_` ile başlayan değerler derlenen JavaScript'e gömülür, yani bot anahtarı siteyi açan herkes tarafından görülebilir. Tek gecelik bir etkinlik için kabul edilebilir bir risk, ama etkinlikten sonra anahtar BotFather'dan `/revoke` ile iptal edilmelidir.

Planlanan iyileştirme: anahtarı tarayıcıdan tamamen çıkarıp yüklemeleri küçük bir sunucusuz fonksiyon (Cloudflare Worker / Firebase Functions) üzerinden iletmek, dosya boyutu ve tür kontrolünü de orada yapmak.

---

## 🇬🇧 English

**Wedding Photo Drop** — guests scan a **QR code** on the table, pick photos on their phone and upload them. A **Telegram bot** sends each photo **in original quality** to a private group that only the couple can see, so they receive guests' photos in real time and keep them in HD. Guests don't see each other's uploads.

Used at a real wedding; this repo is the cleaned-up, configurable version with personal details removed.

**Features:** no app install (QR → browser → upload) · multi-select, drag & drop, previews · uncompressed uploads via `sendDocument` · success/failure summary · event title and message configurable via `.env`.

**Stack:** React 19 · Vite · Telegram Bot API · Firebase Hosting · Oxlint

**Run locally:** `npm install`, copy `.env.example` to `.env` and fill it in, then `npm run dev`. Deploy with `npm run build && firebase deploy`.

**Security note:** `VITE_` variables are embedded in the built JavaScript, so the bot token is visible to anyone who opens the site. That is an acceptable trade-off for a one-night event as long as the token is revoked afterwards (`/revoke` in BotFather). Next step: move the token behind a small serverless proxy (Cloudflare Worker / Firebase Functions) that also validates file type and size.
