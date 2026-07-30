# CountryPickin V2

## Start locally

```powershell
npm.cmd install
npm.cmd run dev
```

Open http://localhost:3000

## The important customization file

Edit:

`data/site.ts`

This controls:
- phone / WhatsApp
- hero text
- hero image
- products
- prices
- product image paths
- WhatsApp messages
- gallery images
- delivery areas
- trust points
- FAQs

## How to replace images

Put your files inside:

`public/images/`

Expected filenames:

- logo.png (already included)
- hero.jpg
- naatukodi.jpg
- eggs.jpg
- farm-1.jpg
- farm-2.jpg
- farm-3.jpg
- preparation.jpg

If an image is missing, the website intentionally shows a placeholder with the exact file path you need.

### Easiest method

If you get a new Naatukodi photo:
1. Rename it `naatukodi.jpg`
2. Replace `public/images/naatukodi.jpg`
3. Refresh the site

No JSX changes required.

### Different filename

If you want `chicken-july.jpg`, copy it into `public/images/`, then change in `data/site.ts`:

`image: "/images/naatukodi.jpg"`

to:

`image: "/images/chicken-july.jpg"`

## Before production

Run:

```powershell
npm.cmd run build
```

Then deploy to Vercel and connect countrypickin.com.


## Images are already included
Every image path currently used by the website has a real image file in `public/images/`.

To change any image later, replace that file with your new image using the same filename.
Example: replace `public/images/hero.jpg` and redeploy. No page code needs to change.

Main files: `hero.jpg`, `naatukodi.jpg`, `eggs.jpg`, `farm-1.jpg`, `farm-2.jpg`,
`farm-3.jpg`, `preparation.jpg`, and `logo.png`.

Image paths, products, prices, WhatsApp messages, delivery areas and other editable
content remain centralised in `data/site.ts`.
