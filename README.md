# VYORA Portfolio Website

A responsive, colorful and artistic portfolio website for VYORA — Creativity with Character.

## Files
- `index.html` — page structure and editable website content
- `style.css` — layout, colors, typography and responsive styling
- `script.js` — mobile menu, reveal animations and automatic year

## Publish with GitHub Pages
1. Open your existing `vyora` repository.
2. Back up or download your current website files.
3. Upload `index.html`, `style.css`, and `script.js` to the repository root.
4. If GitHub asks whether to replace existing files, review your backup before confirming.
5. Open **Settings → Pages**.
6. Under **Build and deployment**, select **Deploy from a branch**.
7. Choose branch `main` and folder `/ (root)`, then Save.
8. Wait for the deployment to finish. Refresh your existing Pages URL.

## Important edits before launch
1. In `index.html`, replace `YOUR-EMAIL@example.com` with your real email address in both the `mailto:` link and contact text.
2. Replace `@YOUR-HANDLE` with your real Instagram handle.
3. Replace the three sample project cards with your own original work, images and project descriptions. The current visual tiles are clearly labelled placeholders.
4. Update the page title and description if needed.

## Add project images
You can create an `images` folder in the repository and add your image files there. In a project card, replace a placeholder art block with an image, for example:

```html
<div class="work-art">
  <img src="images/my-project.jpg" alt="Description of my project">
</div>
```

Then add this to `style.css`:

```css
.work-art img {
  width: 100%;
  height: 100%;
  min-height: 310px;
  object-fit: cover;
  display: block;
}
```

Use relative paths such as `images/my-project.jpg` so they work on a GitHub Pages project site.
