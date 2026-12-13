# Exam Project 1 — Online Shop

Front-end for an e-commerce web application, built for Noroff Exam Project 1 (FED1).

**Live site:** https://soreng95.github.io/exam-project-1/
**Design:** https://www.figma.com/design/87HCXBjMpy6Fxr662rNFpv/Aurora
**Planning board:** https://github.com/users/Soreng95/projects/8
**Video of myself explaining some code:** https://drive.google.com/file/d/1vBGzr6_mXIgopltyXeNByyDK96kGENrE/view?usp=sharing

## About

A responsive online shop that lets a user browse products, view product details, register,
log in, add items to a cart and complete a purchase. Product and account data comes from the
Noroff API v2.

## Built with

- HTML
- CSS (custom properties for design tokens, no framework)
- JavaScript (native ES modules, no framework and no build step)
- [Noroff API v2](https://docs.noroff.dev/docs/v2)

## Pages

| Page | Path |
|---|---|
| Product feed | `/index.html` |
| Product details | `/product/index.html?id=<id>` |
| Register | `/account/register.html` |
| Log in | `/account/login.html` |
| Cart | `/cart/index.html` |
| Checkout | `/checkout/index.html` |
| Order confirmation | `/success/index.html` |

## Running locally

The project is static, but it uses ES modules, so it needs to be served over HTTP rather
than opened from the file system:

```bash
npx serve .
```

Then open the address printed in the terminal.

## Notes

- All internal links are relative, because GitHub Pages serves the site from a sub-path.
- The cart is stored in the browser's `localStorage`. The Noroff API has no cart or order
  endpoint, so there is nowhere on the server to persist it.
- Checkout shows a step-by-step walkthrough of how the app would talk to a payment backend.
  It is labelled in the interface as a demonstration — no real payment is processed.
