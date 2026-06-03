# Studio Bartex

Nový web pro Studio Bartex postavený na Next.js, TypeScriptu a Tailwind CSS.

## Lokální vývoj

```bash
bun install
bun run dev
```

Web běží na `http://localhost:3000`.

## Kontroly

```bash
bun run typecheck
bun run lint
bun run build
```

## Obrázky

Vybrané projektové obrázky jsou uložené lokálně v `public/images/projects`.

Import lze zopakovat:

```bash
bun run import:assets
```

## Kontaktní formulář

Formulář odesílá zprávy přes `POST /api/contact` a Nodemailer SMTP. Pro produkční odesílání nastavte proměnné podle `.env.example`:

```bash
SMTP_HOST=
SMTP_PORT=587
SMTP_USER=
SMTP_PASS=
CONTACT_TO=info@studiobartex.cz
CONTACT_FROM=
```

Bez SMTP konfigurace formulář vrátí uživatelskou hlášku a nespadne.
