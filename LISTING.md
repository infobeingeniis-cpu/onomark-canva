# Canva Apps Marketplace — ficha lista para pegar + paso exacto de publicación

Todo el contenido de la ficha está redactado. Lo único que falta es la cuenta
de Canva de Xavier (crear la app en el Developer Portal y enviarla a
revisión). **No se ha enviado nada a revisión.**

## Paso exacto (único, con la cuenta de Xavier)

1. Entrar en el **Developer Portal** (canva.com/developers → Your apps) con
   la cuenta de Canva de Xavier y aceptar los Canva Developer Terms.
2. **Create an app**: nombre `ONOMARK Check` (≤18 caracteres), audiencia
   **Anyone on Canva** (app pública; esta elección no se puede cambiar
   después).
3. En el repo: `npm install && npm run build` → se genera `dist/app.js`.
   En el portal: **Inside Canva → Code upload → App source → Upload** y
   subir `dist/app.js` (máx. 5 MB). Quitar cualquier Development URL antes
   de enviar (con URL de desarrollo el envío se bloquea).
4. **Inside Canva → Intents**: confirmar el intent **Design Editor**
   enrolado. **Inside Canva → Permissions**: confirmar el único permiso,
   `canva:design:content:read`. (Ambos coinciden con `canva-app.json`.)
5. **Localización**: subir `translations/en.json` con las cadenas de la
   interfaz cuando el portal lo pida en el checklist de envío (Canva no
   acepta el envío sin este archivo).
6. **Release → App listing details** → rellenar las tres páginas con la
   ficha de abajo: **Text** (nombre, descripción corta y larga), **Media**
   (icono y imagen destacada de `assets/`), **Links** (web y soporte).
7. **Testing instructions**: pegar el texto de abajo. Importante: el
   chequeo de marcas cuesta 100 créditos y la probada gratuita trae 25,
   así que el revisor necesita una **clave de revisión con créditos** —
   pedirla antes a support@onomark.com.
8. **Release → App status → Submit for review** (máx. 5 envíos al día).
   Una app enviada no se puede editar: para cambiar algo hay que cancelar
   el envío y reenviar.

## Ficha (copiar y pegar)

- **Nombre (≤18 caracteres):** ONOMARK Check
- **Descripción corta (≤50 caracteres):** Check a brand name against US & CA trademarks
- **Descripción larga:**

> You are designing the logo. Is the name already taken?
>
> ONOMARK Check searches live trademark registers in the United States and
> Canada from inside the Canva editor and answers in plain language: a
> verdict (conflict, high risk, review, or clear), up to 10 matching
> trademarks with their owner, classes, status and similarity, and an
> explanation of the risk.
>
> How it works:
> 1. Get a free ONOMARK API key at onomark.com/developers (25 free trial credits, no card).
> 2. Paste the key in the app — it is stored only in your browser.
> 3. Type the name, or select the text in your design, and press Check.
>
> Each trademark check costs 100 credits on your own ONOMARK account (50 at
> higher monthly volume); if a check cannot be completed, the charge is fully
> refunded. The app can also export your design as a PNG. It requests a
> single permission — reading the design's content — and talks only to the
> ONOMARK API. Support: support@onomark.com
>
> This is an automated check, not legal advice.

- **Categoría sugerida:** la más cercana a Business / Productivity que
  ofrezca el portal.
- **Web:** https://onomark.com/developers/
- **Soporte:** support@onomark.com
- **Términos:** https://onomark.com/terms/ · **Privacidad:** https://onomark.com/privacy/

## Activos (en `assets/`)

- **Icono 512×512 PNG:** `assets/icon-512.png` — cuadrado, sin transparencia
  ni esquinas redondeadas (Canva rechaza iconos con alfa).
- **Imagen destacada 2400×1800 (4:3):** `assets/featured-2400x1800.png`
  (admite 2 imágenes más: reutilizar capturas de
  `onomark-web-2026-12-23/lanzamiento/imagenes/`).

## Testing instructions (pegar tal cual en el portal)

> This app checks brand names against the ONOMARK API with the user's own
> API key.
> 1. Open the app in any design and paste this reviewer key in the
>    "Your ONOMARK API key" field: <REVIEWER_KEY — request one with test
>    credits from support@onomark.com before submitting>
> 2. Type NIKE, keep "United States + Canada", and press "Check this name".
>    Expected: a red "Conflict" verdict with matching trademarks, owner
>    Nike, Inc., and the credits charged / balance after the call.
> 3. Type an invented name (e.g. ZQXWVANTIA). Expected: a green
>    "No matches found" verdict.
> 4. Select any text element in the design and press "Use selected text as
>    the name": the field fills with the selected text (the app's only
>    permission is reading design content).
> 5. "Export this design as PNG" asks Canva to export the design and offers
>    a button to open the exported file.
> The app makes a single network call per check, to the ONOMARK API
> gateway, with the key sent as the x-api-key header. No analytics, no
> tracking, no other endpoints.
