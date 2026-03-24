# デプロイ設計書 — nobeson-geo.com

Date: 2026-03-24
Topic: 自社HP Netlifyデプロイ + カスタムドメイン設定

---

## 概要

自社HPコンサルティングサイト（静的HTML/CSS/JS、4ページ構成）を
GitHub → Netlify 自動連携でデプロイし、カスタムドメイン `nobeson-geo.com` で公開する。
GEO/LLMO対策は公開後に実施する。

---

## 対象ファイル

```
06_自社HP/
├── index.html
├── service.html
├── about.html
├── contact.html
├── style.css
└── transition.js
```

---

## インフラ構成

| 項目 | 内容 |
|------|------|
| GitHubリポジトリ | `nobesan-hp` |
| ホスティング | Netlify（無料プラン） |
| 暫定URL | `nobesan-hp.netlify.app`（Netlifyが自動割当） |
| 本番ドメイン | `nobeson-geo.com` |
| ドメイン取得先 | お名前.com |
| HTTPS | Netlify Let's Encrypt（自動） |

---

## デプロイフロー

```
ローカル (06_自社HP/)
    ↓ git push
GitHub (nobesan-hp)
    ↓ Webhook（自動）
Netlify ビルド & デプロイ
    ↓ DNS
nobeson-geo.com
```

---

## 作業ステップ

### STEP 1: GitHubへpush

```bash
cd "G:/マイドライブ/Claude Code Work Place/07_AIホームページコンサルティング/06_自社HP"
git init
git add .
git commit -m "initial commit: 自社HP"
git branch -M main
git remote add origin https://github.com/<GitHubユーザー名>/nobesan-hp.git
git push -u origin main
```

### STEP 2: Netlifyアカウント作成・リポジトリ接続

1. https://www.netlify.com にアクセス → 「Sign up」→ GitHubでログイン
2. 「Add new site」→「Import an existing project」→ GitHub を選択
3. `nobesan-hp` リポジトリを選択
4. Build settings はすべてデフォルト（静的サイトのためビルド不要）
5. 「Deploy site」をクリック → 暫定URLで公開完了

### STEP 3: ドメイン購入（お名前.com）

1. https://www.onamae.com にアクセス
2. `nobeson-geo.com` を検索 → カートに追加 → 購入（年約1,500円）
3. アカウント登録・支払い完了後、ネームサーバー設定画面に進む

### STEP 4: Netlifyにカスタムドメインを設定

1. Netlifyのサイト設定 →「Domain management」→「Add custom domain」
2. `nobeson-geo.com` を入力
3. Netlifyが表示するDNSレコード（Aレコード / CNAMEレコード）をメモする

### STEP 5: お名前.comのDNS設定

1. お名前.com管理画面 → 「DNS設定」→ `nobeson-geo.com` を選択
2. Netlifyから指定されたレコードを入力:
   - Aレコード: `@` → `75.2.60.5`
   - CNAMEレコード: `www` → `[サイト名].netlify.app`
3. 保存 → DNS反映まで最大24時間（通常1〜2時間）

### STEP 6: HTTPS確認・Google Search Console登録

1. `https://nobeson-geo.com` にアクセスしてHTTPSを確認
2. Google Search Console に `nobeson-geo.com` を登録（GEO準備）

---

## 完了条件

- [ ] `https://nobeson-geo.com` でサイトが表示される
- [ ] HTTPS（鍵マーク）が有効になっている
- [ ] GitHubにpushすると自動でNetlifyに反映される
- [ ] Google Search Consoleに登録済み

---

## 後工程（GEO/LLMO対策）

- Schema.org 追加実装（FAQPage、BreadcrumbList）
- OGP / Twitter Card設定
- サイトマップ（sitemap.xml）作成・Search Console送信
- robots.txt 最適化
- ページ速度改善（画像最適化、フォント最適化）
- Bing Webmaster Tools登録
