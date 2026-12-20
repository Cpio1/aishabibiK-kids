# «АйшабибіК» балабақшасы

Двуязычный лендинг детского сада (қазақша по умолчанию, русский по кнопке) в стиле «Апельсиновое детство».
Next.js 16, TypeScript, Tailwind CSS 4, Framer Motion, статический экспорт для GitHub Pages.

## Команды

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # статический сайт в папке out/
npm run preview    # просмотр out/: http://localhost:4173
npm run lint && npm run typecheck
BASE_PATH=/repo npm run build && BASE_PATH=/repo npm run preview   # как в подпапке GitHub Pages
```

## Где что менять

| Что | Где |
|---|---|
| Телефон, адрес, часы, группы, питание, правила приёма, режим дня, ссылки на документы | `src/config/kindergarten.ts` |
| Тексты разделов и кнопок (KZ/RU) | `src/i18n/ui.ts` |
| Памятки для родителей (KZ/RU) | `src/i18n/parents.ts` |
| Цвета и шрифты | `src/app/globals.css` |
| Формы фигурных рамок | `src/lib/shapes.ts` |

Пустые поля в конфиге (`time`, `menu`, `admissionSteps`, `admissionDocuments`, `schedule`, `documents`) не выводятся на сайт. Заполните их, и информация появится сама.

## Фото, видео, документы

Положите файлы в папки и запустите сборку. Список и сжатые WebP-копии создаёт `scripts/media-manifest.mjs`.

| Что | Куда | Имя |
|---|---|---|
| Главное фото | `public/images/hero/` или `public/images/gallery/` | `main-page.*` (любое расширение: jpg, jpeg, png, webp) |
| Фото «Біз туралы» | `public/images/about/` или `public/images/gallery/` | `about-main.*` или `main-page2.*`; `about-small.*` (необязательно) |
| Фото кружков | `public/images/clubs/` | `speech.*`, `dance.*` |
| Галерея | `public/images/gallery/` | `image1.*` … `image10.*`, порядок по номеру |
| Галерея по категориям | `public/images/gallery/rooms`, `lessons`, `events` | любые, порядок по имени |
| Видео галереи | `public/videos/` | любые `.mp4` / `.webm` |
| Видео в «Біз туралы» с кнопкой звука | `public/videos/` | `main-page2.mp4` |
| Документы | `public/documents/` | `.pdf`, `.doc`, `.docx`; имя файла станет названием |

Сейчас стоят временные фото со свободной лицензией. Как только в категории появляется своё фото, временные из неё пропадают. Авторы перечислены в `public/credits.txt`; когда временных фото не останется, уберите оттуда их строки. Фото с iPhone в формате HEIC сначала сохраните как JPG.

## Публикация на GitHub Pages

1. Создайте репозиторий и отправьте код в ветку `main`.
2. Settings → Pages → Source: **GitHub Actions**.
3. Каждый push в `main` собирает и публикует сайт (`.github/workflows/deploy.yml`). Путь `/имя-репозитория` подставляется сам.

**Свой домен:** Settings → Pages → Custom domain, затем перезапустите workflow. Пути пересчитаются сами.
