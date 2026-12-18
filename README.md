# Sri Pranavi English Medium High School — public website

This is a standalone, static Vite site intentionally kept separate from the existing SchoolERP frontend and API. It can be deployed to any static host without shipping the ERP or its server configuration.

## Local preview

From this folder, run `npm run dev`. The parent SchoolERP workspace already contains Vite, so no second dependency install is needed locally.

## Before public launch

1. Add only school-verified address, phone number, email, transport details, notices, calendar entries, and approved photographs.
2. Connect the enquiry form to a secure, approved admissions endpoint. It currently validates input locally and does not send or retain personal data.
3. Use a static host project that points to this folder and publishes `dist` after `npm run build`.

## GitHub Pages workflow

The repository includes `.github/workflows/deploy-school-site.yml`. After the website files are committed and pushed to `main`, enable **GitHub Actions** as the Pages source in the repository’s Pages settings. The workflow builds only `public-site` and publishes `public-site/dist`; it never deploys the ERP server or its environment files.
