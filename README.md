# IsaKiel Energy Website

A professional business website for IsaKiel Energy — Nigeria's premium solar equipment distributor.

## Tech Stack
- **Framework**: Next.js 14
- **Styling**: Tailwind CSS
- **Contact Form**: Formspree
- **Deployment**: AWS EC2 via GitHub Actions CI/CD

---

## 📝 How to Edit Content

All editable content is marked with `// EDIT` comments in the source files.

### Key files to edit:

| File | What to edit |
|------|-------------|
| `src/app/page.tsx` | Homepage — stats, products, benefits, CTAs |
| `src/app/about/page.tsx` | Company story, founder info, values |
| `src/app/products/page.tsx` | Product catalogue, specs, prices |
| `src/app/why-us/page.tsx` | Differentiators, comparison table |
| `src/app/contact/page.tsx` | Contact info, Formspree ID |
| `src/components/layout/Header.tsx` | Logo, navigation |
| `src/components/layout/Footer.tsx` | Footer info, social links |
| `src/app/layout.tsx` | SEO metadata, page title |

---

## 🔧 Formspree Setup

1. Go to [formspree.io](https://formspree.io) and create a free account
2. Create a new form
3. Copy your Form ID (looks like: `xpwzgkdo`)
4. Open `src/app/contact/page.tsx`
5. Replace `YOUR_FORMSPREE_ID` with your actual Form ID

---

## 🚀 Deployment

### First-time setup on EC2:
```bash
# SSH into your server
ssh -i "your-key.pem" ubuntu@YOUR_EC2_IP

# Install Node.js if not already installed
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs

# Clone the repo
git clone https://github.com/YOUR_USERNAME/isakiel-energy.git
cd isakiel-energy

# Install dependencies and build
npm install
npm run build

# Start with PM2
pm2 start npm --name "isakiel" -- start
pm2 save
pm2 startup
```

### Nginx config:
```nginx
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

### After setup, every deployment is automatic:
1. Edit content locally
2. `git add . && git commit -m "update content" && git push`
3. GitHub Actions deploys automatically ✅

---

## 📁 Project Structure

```
isakiel-energy/
├── .github/workflows/deploy.yml   ← CI/CD pipeline
├── src/
│   ├── app/
│   │   ├── page.tsx               ← Homepage
│   │   ├── about/page.tsx         ← About Us
│   │   ├── products/page.tsx      ← Products
│   │   ├── why-us/page.tsx        ← Why IsaKiel
│   │   ├── contact/page.tsx       ← Contact
│   │   ├── layout.tsx             ← Root layout + SEO
│   │   └── globals.css            ← Global styles
│   └── components/
│       └── layout/
│           ├── Header.tsx         ← Navigation
│           └── Footer.tsx         ← Footer
├── public/images/                 ← Add images here
├── package.json
├── tailwind.config.js
└── next.config.js
```
