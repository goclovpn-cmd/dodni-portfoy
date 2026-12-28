<h1 align="center">DODNI // Portföy Yönetimi</h1>

<p align="center">
  <b>Borsa İstanbul (BIST) personal portfolio tracker for Windows, Android (APK / TWA) and Web (PWA) —<br>
  with offline-first local storage, cloud sync via Supabase, price alerts, colorblind-friendly interactive charts and Excel reports.</b>
</p>

<p align="center">
  <sub>Version 1.4 · Windows 10 / 11 (64-bit) · Android 8+ (TWA APK) · Web / PWA</sub>
</p>

| Platform | Download / Access |
|---|---|
| Windows 10 / 11 (64-bit) | [**DODNI_Portfoy_Yonetimi_Kurulum_v1.4.exe**](https://github.com/goclovpn-cmd/dodni-portfoy/releases/download/v1.4/DODNI_Portfoy_Yonetimi_Kurulum_v1.4.exe) |
| Android (APK — TWA) | [**DODNI_Portfoy.apk**](https://github.com/goclovpn-cmd/dodni-portfoy/releases/download/v1.4/DODNI_Portfoy.apk) |
| Web / PWA (Desktop & Mobile) | [**bist-pro-theta.vercel.app**](https://bist-pro-theta.vercel.app/) |

All releases and older versions: [Releases](https://github.com/goclovpn-cmd/dodni-portfoy/releases). The Windows installer is not code-signed yet, so Windows Defender SmartScreen may show a warning on first launch — see *Install* below. · *Windows kurulum dosyası henüz kod imzalı değildir; ilk açılışta Windows uyarı gösterebilir, aşağıdaki* Kurulum *bölümüne bakın.*

<p align="center"><b><a href="#english">English</a> · <a href="#türkçe">Türkçe</a></b></p>

<p align="center">
  <img src="docs/screenshots/desktop-dark.png" width="100%" alt="DODNI Portföy desktop app in dark mode with full 7-column portfolio table and clickable Okabe-Ito donut chart">
  <br><sub>Dark mode: all 7 portfolio columns fit without horizontal scrolling; clickable chart on the bottom right · Koyu mod: 7 sütun tek ekranda, tıklanabilir grafik alt sağda</sub>
</p>

| | |
|---|---|
| ![Selected slice highlighted on the chart with center stock details](docs/screenshots/chart-selected.png) | ![DODNI Portföy desktop app in light mode](docs/screenshots/desktop-light.png) |
| *Colorblind-friendly interactive chart: click a slice or legend item to highlight the stock · Renk körlüğü dostu etkileşimli grafik* | *Light mode with the same high-contrast palette · Yüksek kontrastlı aydınlık mod* |

*Screenshots come from a made-up sample portfolio; no real personal or financial data is shown. · Ekran görüntüleri uydurma bir örnek portföydendir; gerçek kişisel veya finansal veri içermez.*

---

## English

### Highlights
- **Accurate chronological accounting:** Weighted average cost and realized P/L are calculated strictly in date order. Backdated sales are validated against historical lot balances, and deleting a record warns if it would break later sales.
- **Full portfolio table & clickable chart (`v1.4`):** The portfolio distribution chart sits on the bottom-right so all 7 columns (`Hisse`, `Adet`, `Ort. Maliyet`, `Güncel Fiyat`, `Güncel Değer`, `Anlık K/Z`, `Getiri (%)`) fit without horizontal scrolling.
- **Colorblind-friendly Okabe–Ito palette:** High-contrast colors in both dark and light themes. Click or hover any slice — or any name in the legend — to pop it out, dim the others, and display the stock code, share percentage, and TL value right in the center.
- **Live BIST prices:** Desktop fetches via `yfinance`; Web/PWA uses the built-in Vercel endpoint (`/api/fiyat`) with timeout, `query2` fallback, and sequential CORS proxy fallback.
- **Corporate actions, alerts & reports:** Cash dividends (`TEMETTÜ`), bonus shares (`BEDELSİZ`), persistent target/stop-loss alerts, date-range reports (commissions, realized P/L, withdrawals), and Excel export with embedded bar and pie charts.
- **Safe backups & cloud sync:** Atomic writes, validated `.zip` and mobile-compatible `.json` backup/restore with rollback, and optional Supabase sync with conflict prompts (comparing content signatures so changing prices, themes, or device IDs never triggers false conflicts).
- **Security:** Supabase session tokens are encrypted with Windows DPAPI on desktop (`sb_session.json`); server-side RLS and invite-code triggers protect user rows.

### What's New in v1.4
- Moved the portfolio distribution chart next to **Transaction & Cash History** so all 7 portfolio table columns fit cleanly.
- Switched to the colorblind-friendly **Okabe–Ito** high-contrast palette on both desktop and PWA.
- Added clickable/tappable slices, clickable legend rows with `▶` indicator, hover tooltips, and center-click reset.
- Updated Service Worker cache to `dodni-portfoy-v3` and shipped Android TWA APK alongside the Windows installer.

### Install

**Windows (10 / 11, 64-bit)**
1. Download [**DODNI_Portfoy_Yonetimi_Kurulum_v1.4.exe**](https://github.com/goclovpn-cmd/dodni-portfoy/releases/download/v1.4/DODNI_Portfoy_Yonetimi_Kurulum_v1.4.exe) from [Releases](https://github.com/goclovpn-cmd/dodni-portfoy/releases).
2. Run the installer. Because the app is open-source and **not code-signed**, Microsoft Defender SmartScreen may display **"Windows protected your PC"**:
   - Click **More info** (*Ek bilgi*).
   - Click **Run anyway** (*Yine de çalıştır*).
3. Follow the Turkish setup wizard (installs per-user under `%LOCALAPPDATA%\Programs\DODNI Portfoy Yonetimi`; no administrator privileges required).
4. Upgrading from an older version preserves your existing `data\` folder automatically.

<details><summary><b>Windows security notes (SmartScreen, Smart App Control, Antivirus)</b></summary>

- **Why does SmartScreen warn?** Code-signing certificates require paid annual validation from a certificate authority. Unverified personal/open-source builds trigger SmartScreen until they build download reputation. You can inspect the full source code (`dodni.py`) right here in this repository or build the installer yourself below.
- **Smart App Control (Windows 11):** If **Windows Security › App & browser control › Smart App Control** is turned **On**, Windows 11 blocks unsigned executables and does not allow per-app exceptions. In that case, you can use the **Web / PWA** version at [bist-pro-theta.vercel.app](https://bist-pro-theta.vercel.app/) without installing anything, or decide whether to adjust that system-wide Windows setting.
- **Antivirus false positives:** Single-file/frozen Python apps built with PyInstaller occasionally trigger heuristic warnings in third-party antivirus tools. Keep the source repository or run from Python directly if you prefer.
- **Corporate / managed PCs:** Group policies may disable **Run anyway** completely. Use the Web/PWA version in that case.

</details>

**Android (APK — Trusted Web Activity)**
1. Download [**DODNI_Portfoy.apk**](https://github.com/goclovpn-cmd/dodni-portfoy/releases/download/v1.4/DODNI_Portfoy.apk) on your Android phone.
2. Open the downloaded `.apk`. If Android asks, allow **Install unknown apps** for your browser/file manager.
3. Complete installation and launch **DODNI Portföy** (`app.vercel.bist_pro_theta.twa`).
4. Because `.well-known/assetlinks.json` is verified on the live domain, the app opens **fullscreen without the browser address bar**. Updates deployed to the web version apply automatically.

**Web / PWA (No installation needed)**
1. Open [**bist-pro-theta.vercel.app**](https://bist-pro-theta.vercel.app/) in Chrome, Edge, or Safari.
2. Choose **Install app** or **Add to Home Screen** from the browser menu to use it like a native app with offline shell support.

### Data Storage & Privacy
- **Desktop local data:** Stored under `%LOCALAPPDATA%\Programs\DODNI Portfoy Yonetimi\data\` (`kasa.txt`, `datac.txt`, `sntlst.txt`, `alarmlar.txt`, `alarm_durum.json`, `komisyon.txt`, `tema.txt`, `hata_log.log`).
- **Cloud session:** Stored in `data\sb_session.json` encrypted with Windows **DPAPI** (bound to your Windows user account).
- **Web/PWA data:** Stored in your browser's `localStorage` (`dodni_portfoy_pwa_v1`).
- **Cloud sync (optional):** Uses Supabase only if you sign in. Without an account, the app works 100% locally.

<details><summary><b>Build from source (Developers)</b></summary>

Requirements: Windows 10/11, Python 3.11+, Inno Setup 6 (for the `.exe` installer).

```powershell
# 1. Install dependencies
pip install -r requirements.txt
pip install pyinstaller

# 2. Run directly
python dodni.py

# 3. Package executable (PyInstaller)
py -m PyInstaller --noconfirm --clean dodni.spec

# 4. Build Windows installer (Inno Setup 6)
& "$env:LOCALAPPDATA\Programs\Inno Setup 6\ISCC.exe" dodni_kurulum.iss
```

The installer script excludes `data\*` so personal data and session files are never bundled into the setup executable.

</details>

### Disclaimer
This project is developed solely for educational and personal portfolio tracking purposes. It has no official affiliation with Borsa İstanbul A.Ş. or Yahoo Finance. Displayed prices come from Yahoo Finance, may be delayed or inaccurate, and do **not** constitute investment advice.

---

## Türkçe

### Öne Çıkan Özellikler
- **Tarih sıralı doğru muhasebe:** Ağırlıklı ortalama maliyet ve gerçekleşen kâr/zarar her zaman işlem tarihine göre hesaplanır. Geçmiş tarihli satışlarda o tarihteki lot yeterliliği kontrol edilir; kayıt silerken tutarsızlık oluşacaksa uyarı verilir.
- **Geniş portföy tablosu ve tıklanabilir grafik (`v1.4`):** Portföy dağılım grafiği alt satırda **İşlem & Kasa Geçmişi**'nin sağına taşındığı için `MEVCUT PORTFÖY` tablosundaki **7 sütunun tamamı** (`Hisse`, `Adet`, `Ort. Maliyet`, `Güncel Fiyat`, `Güncel Değer`, `Anlık K/Z`, `Getiri (%)`) yana kaydırmadan tek ekranda görünür.
- **Renk körlüğü dostu Okabe–Ito paleti:** Hem koyu hem aydınlık temada yüksek kontrastlı renkler kullanılır. Herhangi bir dilime veya sağdaki listeden bir hisse adına tıkladığınızda (dokunduğunuzda) ilgili dilim dışa doğru öne çıkar, diğerleri soluklaşır ve halkanın ortasında **hisse adı, % payı ve TL tutarı** net olarak yazar.
- **Canlı BIST fiyatları:** Masaüstü `yfinance` ile, Web/PWA ise kendi Vercel servisimiz (`/api/fiyat`: zaman aşımı, `query2` yedeği ve yalnızca başarısız hisseler için sıralı CORS proxy yedeği) ile fiyat çeker.
- **Kurumsal işlemler, alarmlar ve raporlar:** Nakit temettü (`TEMETTÜ`), bedelsiz bölünme (`BEDELSİZ`), kalıcı hedef/stop-loss alarmları, tarih aralıklı raporlar (komisyon, realize K/Z, nakit çekiş) ve gömülü pasta/sütun grafikli Excel raporu.
- **Güvenli yedekleme ve bulut eşitleme:** Atomik dosya yazımı, bozulmaya karşı doğrulamalı ve geri almalı `.zip` / `.json` yedek geri yükleme; isteğe bağlı Supabase senkronizasyonunda çakışma uyarısı (`fiyatlar`, `id` ve `tema` farklarından dolayı gereksiz uyarı çıkmaz).
- **Güvenlik:** Masaüstü oturum anahtarları (`sb_session.json`) Windows **DPAPI** ile şifreli saklanır; sunucuda RLS politikaları ve davet kodu doğrulama trigger'ı aktiftir.

### v1.4 Yenilikleri
- Portföy dağılım grafiği **İşlem & Kasa Geçmişi** satırının sağına taşındı; portföy tablosu 7 sütun tam sığıyor.
- Masaüstü ve PWA tarafında renk körlüğü dostu yüksek kontrastlı **Okabe–Ito** renk paletine geçildi.
- Dilimler ve sağdaki hisse listesi tıklanabilir/dokunulabilir yapıldı (`▶` vurgusu, tooltip ve merkeze tıklayarak sıfırlama).
- Service Worker önbelleği `dodni-portfoy-v3` sürümüne yükseltildi ve Android TWA APK dosyası Releases'e eklendi.

### Kurulum

**Windows (10 / 11, 64-bit)**
1. [Releases](https://github.com/goclovpn-cmd/dodni-portfoy/releases) sayfasından [**DODNI_Portfoy_Yonetimi_Kurulum_v1.4.exe**](https://github.com/goclovpn-cmd/dodni-portfoy/releases/download/v1.4/DODNI_Portfoy_Yonetimi_Kurulum_v1.4.exe) dosyasını indirin.
2. Kurulum dosyasını çalıştırın. Uygulama açık kaynaklı ve **kod imzasız** olduğu için Microsoft Defender SmartScreen **"Windows bilgisayarınızı korudu"** uyarısını gösterebilir:
   - **Ek bilgi** bağlantısına tıklayın.
   - **Yine de çalıştır** butonuna tıklayın.
3. Kurulum sihirbazını tamamlayın (yönetici izni gerekmez; `%LOCALAPPDATA%\Programs\DODNI Portfoy Yonetimi` altına kurulur).
4. Eski bir sürümden güncelliyorsanız mevcut `data\` klasörünüzdeki verileriniz otomatik olarak korunur.

<details><summary><b>Windows güvenlik uyarıları (SmartScreen, Akıllı Uygulama Denetimi, Antivirüs)</b></summary>

- **SmartScreen neden uyarı veriyor?** Kod imzalama sertifikaları yıllık ücretli kurumsal doğrulama gerektirir. İmzasız açık kaynaklı ve kişisel projelerde SmartScreen, yeterli indirme itibarı oluşana kadar ilk açılışta bu uyarıyı gösterir. Uygulamanın tüm kaynak kodu (`dodni.py`) bu depoda açıktır; dilerseniz aşağıdaki adımlarla kendiniz de derleyebilirsiniz.
- **Akıllı Uygulama Denetimi (Windows 11 Smart App Control):** **Windows Güvenliği › Uygulama ve tarayıcı denetimi › Akıllı Uygulama Denetimi** ayarı **Açık** ise, Windows 11 imzasız `.exe` dosyalarını engeller ve tek uygulama için istisna tanımaya izin vermez. Bu durumda kurulum yapmadan [**bist-pro-theta.vercel.app**](https://bist-pro-theta.vercel.app/) Web/PWA sürümünü kullanabilirsiniz. (Özelliği kapatmak tüm bilgisayarı etkileyen kişisel bir tercihtir.)
- **Antivirüs yanlış alarmları:** PyInstaller ile paketlenmiş Python uygulamaları bazı antivirüslerde zaman zaman sezgisel (false-positive) uyarı üretebilir. Şüphe duyarsanız doğrudan `python dodni.py` ile kaynak koddan çalıştırabilirsiniz.
- **Kurumsal / yönetilen bilgisayarlar:** Şirket politikaları **Yine de çalıştır** seçeneğini tamamen kapatabilir; bu durumda tarayıcı üzerinden Web/PWA sürümünü kullanın.

</details>

**Android (APK — Trusted Web Activity)**
1. Telefonunuza [**DODNI_Portfoy.apk**](https://github.com/goclovpn-cmd/dodni-portfoy/releases/download/v1.4/DODNI_Portfoy.apk) dosyasını indirin.
2. İndirilen `.apk` dosyasına dokunun. Android izin isterse tarayıcınız veya dosya yöneticiniz için **Bilinmeyen uygulamaları yükle** iznini açın.
3. Kurulumu tamamlayıp **DODNI Portföy** uygulamasını açın (`app.vercel.bist_pro_theta.twa`).
4. `.well-known/assetlinks.json` doğrulaması aktif olduğu için uygulama **tarayıcı adres çubuğu olmadan tam ekran** açılır. Web sürümüne gelen güncellemeler uygulamaya otomatik yansır.

**Web / PWA (Kurulum gerektirmez)**
1. Chrome, Edge veya Safari ile [**bist-pro-theta.vercel.app**](https://bist-pro-theta.vercel.app/) adresini açın.
2. Tarayıcı menüsünden **Uygulamayı yükle** veya **Ana Ekrana Ekle** seçeneğini kullanarak çevrimdışı kabuk desteğiyle tam ekran çalıştırın.

### Veri Konumu ve Gizlilik
- **Masaüstü yerel veriler:** `%LOCALAPPDATA%\Programs\DODNI Portfoy Yonetimi\data\` klasöründe tutulur (`kasa.txt`, `datac.txt`, `sntlst.txt`, `alarmlar.txt`, `alarm_durum.json`, `komisyon.txt`, `tema.txt`, `hata_log.log`).
- **Bulut oturumu:** `data\sb_session.json` dosyası Windows **DPAPI** ile mevcut Windows kullanıcınıza bağlı olarak şifreli saklanır.
- **Web/PWA verileri:** Tarayıcının `localStorage` alanında (`dodni_portfoy_pwa_v1`) tutulur.
- **Bulut eşitleme (isteğe bağlı):** Yalnızca giriş yaparsanız Supabase ile eşitlenir; giriş yapmadan %100 yerel çalışır.

<details><summary><b>Kaynaktan derleme (Geliştiriciler için)</b></summary>

Gereksinimler: Windows 10/11, Python 3.11+, Inno Setup 6 (`.exe` kurulum paketi için).

```powershell
# 1. Bağımlılıkları yükleyin
pip install -r requirements.txt
pip install pyinstaller

# 2. Doğrudan çalıştırın
python dodni.py

# 3. PyInstaller ile paketleyin
py -m PyInstaller --noconfirm --clean dodni.spec

# 4. Inno Setup 6 ile kurulum dosyasını oluşturun
& "$env:LOCALAPPDATA\Programs\Inno Setup 6\ISCC.exe" dodni_kurulum.iss
```

Kurulum betiği `data\*` klasörünü hariç tutar; kişisel veriler ve oturum dosyaları pakete dahil edilmez.

</details>

### Yasal Uyarı (Disclaimer)
Bu proje yalnızca eğitim ve kişisel portföy takibi amacıyla açık kaynak olarak geliştirilmiştir. Borsa İstanbul A.Ş. veya Yahoo Finance ile hiçbir resmi bağlantısı bulunmamaktadır. Uygulamada gösterilen fiyat verileri Yahoo Finance üzerinden sağlanmakta olup gecikmeli veya hatalı olabilir; kesinlikle **yatırım tavsiyesi niteliği taşımaz**.
