# Jeeva Gifts: how to put your site live

This guide takes about 1 hour the first time. Everything here is **free** except your domain renewal.

**What you'll set up**
1. **GitHub** stores your website files and hosts the site for free (GitHub Pages).
2. **GoDaddy** points jeevagifts.in at GitHub.
3. **Amazon Associates** gives you a tracking ID so you earn on sales.
4. **Google Analytics** shows visitors and which products get clicked (your "leads").

> ⏰ **Renew jeevagifts.in first.** It expires in about a month. In GoDaddy go to **My Products**, find jeevagifts.in and click **Renew** (or turn on **Auto-renew**). If it lapses, the site goes down and someone else could buy the name.

---

## Step 1: Create a GitHub account and upload the site (15 min)

1. Go to **https://github.com/signup** and create a free account. Pick a username you like, for example `jeevagifts`. Write it down; below we call it **YOUR-USERNAME**.
2. Once signed in, click the **+** at the top right, then **New repository**.
   - Repository name: `jeevagifts-site`
   - Choose **Public** (free hosting needs a public repository; nothing private is in these files)
   - Click **Create repository**.
3. On the next page click the link **uploading an existing file**.
4. Unzip `jeevagifts-site.zip` on your computer. Open the folder, select **everything inside it** (index.html, style.css, products.js, CNAME, and the rest) and drag it into the GitHub page. Drag the files, not the folder itself.
5. Click the green **Commit changes** button.

## Step 2: Turn on free hosting (5 min)

1. In your repository click **Settings** (top bar), then **Pages** (left menu).
2. Under **Build and deployment → Source** choose **Deploy from a branch**.
3. Under **Branch** choose **main** and **/ (root)**, then **Save**.
4. Under **Custom domain** type `jeevagifts.in` and click **Save**. (It will show a warning until Step 3 is done. That's normal.)
5. After a minute your site also works at `https://YOUR-USERNAME.github.io/jeevagifts-site/`.

## Step 3: Point jeevagifts.in to GitHub in GoDaddy (10 min, then wait)

1. Sign in at **godaddy.com → My Products**. Next to jeevagifts.in click **DNS** (or **Manage DNS**).
2. If there is a **Forwarding** set up for the domain, delete it.
3. Find the record of **Type A** with **Name @** (often says "Parked"). **Delete it** or edit it.
4. Add these **4 A records** (click **Add New Record** each time):

   | Type | Name | Value | TTL |
   |------|------|-------|-----|
   | A | @ | 185.199.108.153 | 1 hour |
   | A | @ | 185.199.109.153 | 1 hour |
   | A | @ | 185.199.110.153 | 1 hour |
   | A | @ | 185.199.111.153 | 1 hour |

5. Find the **CNAME** record with **Name www**. Edit it (or add one) so the **Value** is `YOUR-USERNAME.github.io` and save.
6. Wait. It usually works within 1 hour, sometimes up to 24 hours.
7. Go back to GitHub **Settings → Pages**. When it says your DNS check succeeded, tick **Enforce HTTPS** (this can take a little while to become clickable). Now `https://jeevagifts.in` is live with the padlock.

## Step 4: Join Amazon Associates and add your tracking ID (20 min)

Do this **after** your site is live, because Amazon asks for your website address.

1. Go to **https://affiliate-program.amazon.in** and sign up with your Amazon account.
2. Enter `https://jeevagifts.in` as your website. Describe it as a gift recommendation site.
3. When finished you get a **Tracking ID / Store ID** that looks like `jeevagifts-21`.
4. In GitHub, open **config.js**, click the **pencil ✏️ icon**, and replace `yourtag-21` with your ID. Click **Commit changes**. The site updates in about a minute.

Good to know about Amazon's rules:
- Amazon usually reviews new accounts after your **first 3 sales**, and may close accounts with no qualifying sales in the first 180 days. Share the site with friends and on social media early.
- The disclosure **"As an Amazon Associate I earn from qualifying purchases"** must stay on the site. It's already on every page and in the footer. Don't remove it.
- **Don't type prices by hand.** Amazon doesn't allow manually entered prices. The buttons say "Check price on Amazon" for this reason.
- **Product photos:** don't download and re-upload Amazon's photos. Use your own photos, or image links that Amazon gives you through its tools (SiteStripe at the top of Amazon pages when signed in, or the Product Advertising API once you qualify). Until then, the cute emoji placeholders are fine.
- Don't use your own links to buy things for yourself, and don't put the links in emails or e-books.

## Step 5: Turn on click tracking with Google Analytics (15 min)

1. Go to **https://analytics.google.com** and sign in with a Google account. Click **Start measuring**.
2. Account name: `Jeeva Gifts`. Property name: `jeevagifts.in`. Time zone: India. Currency: INR.
3. Choose **Web**, enter `https://jeevagifts.in`, stream name `Jeeva Gifts`, and click **Create stream**.
4. Copy the **Measurement ID** (looks like `G-AB12CD34EF`).
5. In GitHub open **config.js**, click ✏️, replace `G-XXXXXXXXXX` with your ID, and **Commit changes**.

What gets tracked automatically:
- **page_view**: every visit.
- **view_item**: someone opened a product's details (interest / lead).
- **affiliate_click**: someone clicked **Check price on Amazon** (your main lead). It records the product name, Amazon code and category.

To see it: in Google Analytics go to **Reports → Engagement → Events**. Data shows within a day (live clicks show under **Reports → Realtime**). Tip: in **Admin → Events**, switch on **Mark as key event** for `affiliate_click` once it appears.

**Sales and commission** are shown in your Amazon Associates dashboard (Reports), not in Google Analytics. Compare the two: clicks in Google, orders in Amazon.

---

## Everyday: adding or changing products

1. In GitHub open **products.js** and click ✏️.
2. Copy a whole `{ ... },` block and paste it as a new item. Change:
   - `asin`: the 10-character code in the Amazon link after `/dp/`. Example: `amazon.in/dp/B0C1234567` → `"B0C1234567"`.
   - `name`, `category`, `description`, `emoji`, `badge` (or `""` for no badge).
   - `image` (optional): a picture link, or upload a photo into the **images** folder and write `"images/photo-name.jpg"`.
   - Or, instead of `asin`, add `link: "https://amzn.to/xxxx"` using the short link from Amazon's SiteStripe bar.
3. Keep the quotes `" "` and the comma between blocks. Click **Commit changes**. The site updates in about a minute.

New categories appear as filter buttons automatically.

If something breaks after an edit, the page will show no products. Open products.js and look for a missing quote or comma near what you changed, or click **History** in GitHub to see and undo the last change.

## Also change
- **privacy.html**: replace `your-email@example.com` with your contact email.
