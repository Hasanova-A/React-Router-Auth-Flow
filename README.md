# React Router & Authentication Flow 🔐

Salam! Bu repository mənim **React.js** istifadə edərək hazırladığım çox səhifəli (Multi-page) veb tətbiq simulyasiyasıdır. Layihənin əsas məqsədi `react-router-dom` vasitəsilə səhifələr arası naviqasiyanı təmin etmək və istifadəçi girişi (Authentication) məntiqini koda tökməkdir.

## 🛠 Nələri öyrəndim və tətbiq etdim?

- **React Router DOM İnteqrasiyası:** Tətbiqi tək səhifədən (Single Page Application) çıxararaq çox səhifəli formata gətirdim. `BrowserRouter`, `Routes` və `Route` istifadə edərək `/` (Login) və `/home` (Əsas səhifə) ünvanlarını (endpoint) konfiqurasiya etdim.
- **Simulyasiya Edilmiş Giriş (Auth) Məntiqi:** Login səhifəsində istifadəçi adı və şifrəni state-də saxlayıb xüsusi şərtlərlə (`if/else`) yoxlanışdan keçirdim. Uğurlu giriş zamanı `useNavigate` hook-u ilə istifadəçini avtomatik "Home" səhifəsinə yönləndirdim.
- **Parolu Göstər/Gizlət Funksiyası:** İstifadəçi təcrübəsini (UX) artırmaq üçün `lucide-react` ikonlarından istifadə edərək "göz" ikonuna toxunduqda şifrənin görünməsi/gizlənməsi məntiqini (input tiplərini dəyişərək) yazdım.
- **Toast Bildirişləri (React Hot Toast):** Giriş uğurlu olduqda və ya yanlış məlumat daxil edildikdə istifadəçiyə anında, estetik pop-up mesajlar (success/error alerts) vermək üçün `react-hot-toast` kitabxanasından istifadə etdim.
- **Müasir UI Dizaynı (Glassmorphism):** Login panelində arxaplanı bulanıq (blur) edən və şəffaflıq qatan `backdrop-filter` CSS xüsusiyyəti ilə "Glassmorphism" effekti yaratdım. Əsas səhifəni (Home) isə cəlbedici rəng keçidləri ilə "SpongeBob" mövzusunda əyləncəli bir landing page kimi dizayn etdim.

## 📂 Layihənin Arxitekturası
- `src/App.jsx` - Routing (Naviqasiya) sisteminin qurulduğu mərkəzi komponent.
- `src/pages/Login.jsx` - İstifadəçi formlarının, state-lərin və yönləndirmə (auth) məntiqinin olduğu səhifə.
- `src/pages/Home.jsx` - Təsdiqlənmiş istifadəçinin daxil olduğu əsas və interaktiv interfeys.

