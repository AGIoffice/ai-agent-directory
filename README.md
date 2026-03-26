# AI Agent Directory

A comprehensive, open-source directory of AI agent hosting providers, services, and platforms. Browse and compare 30+ providers across 6 categories.

**Live site**: [View Directory](https://agioffice.github.io/ai-agent-directory/)

## Categories

- **Managed Cloud SaaS** - Turnkey solutions with zero setup (GetOpenClaw.ai, OpenClaw Cloud, SafeClaw, Agent37, etc.)
- **VPS Hosting** - Self-hosted on cloud VPS (Hostinger, Hetzner, DigitalOcean, Oracle Cloud, etc.)
- **Cloud Marketplace** - 1-click deploy on AWS, Alibaba, Tencent
- **Hardware + Agent** - Pre-configured devices (Perplexity Personal Computer, DIY Mac Mini)
- **Edge / Serverless** - Cloudflare Moltworker, Vercel
- **Installation Services** - Professional setup and deployment

## Features

- Search and filter across all providers
- Filter by category
- Price range comparison
- Feature tags for quick scanning
- Fully static - no backend required
- Dark theme, responsive design

## Running Locally

Simply open `index.html` in a browser, or serve with any static server:

```bash
npx serve .
# or
python3 -m http.server 8000
```

## Contributing

We welcome contributions! To add or update a provider:

1. Edit `data/providers.json`
2. Follow the existing schema for provider entries
3. Submit a pull request

### Provider Schema

```json
{
  "name": "Provider Name",
  "category": "managed-saas",
  "website": "https://example.com",
  "priceRange": "$X - $Y/mo",
  "pricingModel": "subscription",
  "location": "US",
  "features": ["Feature 1", "Feature 2"],
  "highlights": "Brief description of what makes this provider notable.",
  "launchChannel": "Direct"
}
```

### Categories

| ID | Name |
|----|------|
| `managed-saas` | Managed Cloud SaaS |
| `vps-hosting` | VPS Hosting |
| `cloud-marketplace` | Cloud Marketplace |
| `hardware-agent` | Hardware + Agent |
| `edge-serverless` | Edge / Serverless |
| `installation-services` | Installation Services |

## License

This project is licensed under the [MIT License](LICENSE).

## Acknowledgements

Built by [AGIoffice](https://github.com/AGIoffice). Data compiled from public sources, community forums, and provider websites.
