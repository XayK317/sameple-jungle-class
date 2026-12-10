# Jungle Cook

A responsive recipe app built with Vite, vanilla JavaScript, Sass, and Firebase Authentication.

## Run locally

```bash
npm install
npm run dev
```

Open the address printed by Vite. Run `npm run build` for a production build, or `npm run preview` to preview it locally.

To deploy, upload the contents of `dist` (including `recipes.json`, `assets`, `images`, and `fonts`) to the app's web directory. The production build supports hosting in a subdirectory.

## Firebase login

The project contains Firebase configuration in `src/model/firebase.js`. In the corresponding Firebase Console project:

1. Enable **Authentication > Sign-in method > Email/Password**.
2. Under **Authentication > Settings > User actions**, enable **Create (sign-up)** to allow users to create their own accounts.
3. Add the deployed hostname to **Authentication > Settings > Authorized domains**. For local development, check that `localhost` is authorized.
4. Sign up or log in using the combined Login / Sign Up page. Firebase requires passwords of at least six characters by default; project-specific password policies may be stricter.

If authentication fails, check the message displayed in the app, the browser console, and the Firebase project configuration and provider settings. The Firebase project must be accessible from the browser.

## Recipes and pages

Browse and search the starter recipes, or log in to create, edit, and delete recipes using **Create Recipe** and **Your Recipes**. The design includes four reference cards alongside the existing sample recipes; some reference cards do not have recipe details in the supplied design.

Created recipes are saved in the current browser's `localStorage`, not Firebase. They are shared between accounts using that browser and are not synchronized across devices. Clearing browser storage removes them.

Routes use URL hashes: `#home`, `#recipes`, `#login` (also `#signup`), `#your-recipes`, `#recipe-create`, `#recipe/:id`, `#recipe-edit/:id`, `#about`, and `#contact`.

The layouts use the supplied desktop, tablet, and mobile design exports and assets. Existing search, category, and contact controls are retained in addition to the reference layouts.

[View the live site](https://in-info-web4.luddy.indianapolis.iu.edu/~xkyser/jungle/#home)
