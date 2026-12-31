# App Aenglish và app ADSAT

Hai app riêng, chung một thư mục mã `mobile/android`: **Aenglish** mở `/start`, **ADSAT** mở thẳng `/andsat/app`. Trang cài: `/get-app` và `/andsat/cai-app`.

App và website là một: app mở `https://aenglish.online` toàn màn hình, nên sửa website là app có ngay, không phải làm lại app.

| Máy | Cách cài |
| --- | --- |
| Android | Tải file `public/android/aenglish-<version>.apk` ở trang `/get-app` |
| iPhone, iPad | Safari, Add to Home Screen |
| MacBook | Safari, File, Add to Dock (macOS 14 trở lên) |
| Windows | Chrome hoặc Edge, Install |

- App mở vào `/start`: đã đăng nhập thì vào dashboard, chưa thì vào trang chủ.
- Hỏi cập nhật: mỗi lần build có một tên (`NEXT_PUBLIC_BUILD`, `next.config.ts`). `src/components/app/AppShell.tsx` hỏi `/api/version` khi app đang mở; khác tên thì hiện nút Update. Không hiện ở trang làm bài (`isBusyPage`).

## Khi nào phải build lại file Android
Chỉ khi đổi thư mục `mobile/android` (tên, icon, địa chỉ web). Tăng `versionCode` và `versionName` của đúng app đó trong `app/build.gradle`, rồi:

```
export ANDROID_HOME=... APP_KEYSTORE=.../adsat-release.jks APP_KEYSTORE_PASSWORD=...
mobile/android/build.sh adsat      # hoặc: aenglish, với khoá của Aenglish
```

Script ký app, chép file vào `public/android`, và ghi lại `src/lib/mobile-app.json` (ADSAT: `mobile-app-adsat.json`) cùng `public/.well-known/assetlinks.json`.

**Khoá ký** không nằm trong repo, mỗi app một khoá. Aenglish: `/mnt/project-files/aenglish-app-signing/` của dự án English Teacher. ADSAT: `/mnt/project-files/adsat/app-signing/` của dự án AnDSAT. Phải dùng đúng khoá này cho mọi bản sau; mất khoá thì người dùng phải gỡ app và cài lại.
