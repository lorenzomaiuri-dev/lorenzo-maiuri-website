[![License][license-shield]][license-url]
[![LinkedIn][linkedin-shield]][linkedin-url]

# lorenzomaiuri.dev

Source code of [lorenzomaiuri.dev](https://lorenzomaiuri.dev), the website of Lorenzo Maiuri, AI & Platform Engineer.

## Stack

- [Next.js](https://nextjs.org/) (App Router) and TypeScript
- [Tailwind CSS](https://tailwindcss.com/)
- Cloudflare Workers through [OpenNext](https://opennext.js.org/), with infrastructure in Terraform (`infra/`)
- Chat backend: [lorenzo-maiuri-chatbot](https://github.com/lorenzomaiuri-dev/lorenzo-maiuri-chatbot)

## Development

```bash
npm install
npm run dev
```

Pre-commit hooks (Biome, type check, gitleaks, OSV-Scanner) are installed by `npm install` and need [uv](https://docs.astral.sh/uv/).

The chat needs `BACKEND_API_URL` and `BACKEND_API_KEY`.

## Content

Texts live in `lib/data/`: `profile.ts` (bio, experience, contacts) and `projects.ts` (projects and case studies). To add a portrait, put it in `public/` and set `meta.photo` in `profile.ts`.

## 🙏 Acknowledgements

Thanks to the open-source community and all contributors to the libraries and tools that power this project.

## 📄 License

This project is licensed under the GNU AGPL v3.0.  
See [LICENSE](LICENSE) for details.

<!-- LINKS & IMAGES -->

[license-shield]: https://img.shields.io/badge/license-AGPL%20V3-blue
[license-url]: https://opensource.org/license/agpl-v3
[linkedin-shield]: https://img.shields.io/badge/LinkedIn-Profile-blue?logo=linkedin&logoColor=white
[linkedin-url]: https://www.linkedin.com/in/maiurilorenzo
