#!/bin/bash
# ──────────────────────────────────────────────────────────────────────────────
# ADXPS Frontend — One-Time Server Setup Script
# ──────────────────────────────────────────────────────────────────────────────
# Run this ONCE on your VPS to set up the frontend deployment infrastructure.
# Usage: ssh sooraj@<your-vps-ip> 'bash -s' < scripts/setup-server.sh
# ──────────────────────────────────────────────────────────────────────────────

set -e

REPO_DIR="/root/adxps-frontend"
GITHUB_REPO="https://github.com/adxps/adxps-frontend"  # ← UPDATE THIS

echo "═══════════════════════════════════════════════════════"
echo "  🚀 ADXPS Frontend — Server Setup"
echo "═══════════════════════════════════════════════════════"
echo ""

# ── 1. Install pnpm (if not installed) ───────────────────────────────────────
if ! command -v pnpm &> /dev/null; then
    echo "📦 Installing pnpm..."
    npm install -g pnpm
    echo "  ✅ pnpm installed: $(pnpm --version)"
else
    echo "✅ pnpm already installed: $(pnpm --version)"
fi

# ── 2. Install PM2 globally (if not installed) ──────────────────────────────
if ! command -v pm2 &> /dev/null; then
    echo "📦 Installing PM2..."
    npm install -g pm2
    echo "  ✅ PM2 installed: $(pm2 --version)"
else
    echo "✅ PM2 already installed: $(pm2 --version)"
fi

# ── 3. Clone repo (if not already cloned) ────────────────────────────────────
if [ ! -d "$REPO_DIR" ]; then
    echo "📥 Cloning repository..."
    git clone "$GITHUB_REPO" "$REPO_DIR"
    echo "  ✅ Cloned to $REPO_DIR"
else
    echo "✅ Repository already exists at $REPO_DIR"
fi

# ── 4. Copy Nginx configs ────────────────────────────────────────────────────
echo "🌐 Setting up Nginx..."

# Copy proxy snippet
sudo cp "$REPO_DIR/nginx/adxps-proxy.conf" /etc/nginx/snippets/adxps-proxy.conf
echo "  ✅ Proxy snippet copied to /etc/nginx/snippets/"

# Copy main config
sudo cp "$REPO_DIR/nginx/adxps-frontend.conf" /etc/nginx/sites-available/adxps-frontend.conf
echo "  ✅ Site config copied to /etc/nginx/sites-available/"

# Enable site (symlink)
sudo ln -sf /etc/nginx/sites-available/adxps-frontend.conf /etc/nginx/sites-enabled/adxps-frontend.conf
echo "  ✅ Site enabled via symlink"

# Test & reload
sudo nginx -t
sudo systemctl reload nginx
echo "  ✅ Nginx reloaded"

# ── 5. SSL with Certbot ──────────────────────────────────────────────────────
echo ""
echo "🔒 Setting up SSL certificates..."

if ! command -v certbot &> /dev/null; then
    echo "  📦 Installing certbot..."
    sudo apt-get update
    sudo apt-get install -y certbot python3-certbot-nginx
fi

echo ""
echo "  Run this command to obtain SSL certificates:"
echo ""
echo "  sudo certbot --nginx \\"
echo "    -d www.adxps.com.au -d adxps.com.au \\"
echo "    -d auth.adxps.com.au \\"
echo "    -d account.adxps.com.au \\"
echo "    -d admin.adxps.com.au \\"
echo "    -d tax.adxps.com.au \\"
echo "    -d travel.adxps.com.au \\"
echo "    -d consult.adxps.com.au \\"
echo "    -d event.adxps.com.au \\"
echo "    -d kirtan.adxps.com.au"
echo ""

# ── 6. PM2 startup (auto-start on reboot) ────────────────────────────────────
echo "🔄 Configuring PM2 startup..."
pm2 startup systemd -u sooraj --hp /home/sooraj 2>/dev/null || true
echo "  ✅ PM2 startup configured"

# ── 7. Initial deploy ────────────────────────────────────────────────────────
echo ""
echo "═══════════════════════════════════════════════════════"
echo "  ✅ Server setup complete!"
echo "═══════════════════════════════════════════════════════"
echo ""
echo "  Next steps:"
echo "  1. cd $REPO_DIR"
echo "  2. Create .env.local with production values"
echo "  3. pnpm install"
echo "  4. pnpm turbo build"
echo "  5. pm2 start ecosystem.config.json"
echo "  6. pm2 save"
echo "  7. Run the certbot command above for SSL"
echo ""
echo "  After that, every push to 'main' will auto-deploy! 🎉"
