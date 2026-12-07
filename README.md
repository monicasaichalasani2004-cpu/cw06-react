# CW-06 React: Fresh Produce Inventory
Monica Sai Chalasani | Web Programming | Fall 2026

## Run locally
Use Node.js 20 or 22 and npm.

```sh
npm install
npm test
npm run dev
```
Open the local URL printed by Vite. To check the production build, run `npm run build` and `npm run preview`.

## Components
- HelloWorld.jsx: class component displaying JSX.
- Counter.jsx: state and button events with setState.
- List.jsx: receives items through props and renders them with map and stable keys.
- FilteredList.jsx: controlled search and dropdown; both conditions must match.
- App.js: supplies inventory data and integrates all four components.
- App.css: custom responsive styling.

## Manual checks before submission
- Hello World appears.
- Increase twice, decrease once, then reset: expected 2, 1, 0.
- All shows eight products; Fruit and Vegetables each show four.
- Search `app` with Fruit shows Apple and Pineapple.
- Search `app` with Vegetables shows no matches.
- Search `CAR` with All shows Carrot.
- Clear search and select All to restore eight products.
- Resize browser to mobile width and check layout.

Five automated filter logic tests are included. Run the browser checks yourself before submission.

## GitHub Pages
Create an empty public repository named `cw06-react` on GitHub (no initial README). From the extracted project folder:

```sh
git init
git add .
git commit -m "Complete CW-06 React components and styling"
git branch -M main
git remote add origin https://github.com/monicasaichalasani2004-cpu/cw06-react.git
git push -u origin main
```
In the repository, open Settings > Pages > Build and deployment > Source > GitHub Actions. Under Actions, select Deploy React to GitHub Pages and use Run workflow if necessary. Wait for both jobs to succeed, then open the deployment URL shown by GitHub. Verify it works in a private browser window. Fill in submission.txt with the verified URL.

## Submission
Review the actual rubric and reflection prompts in the learning hub; only the assignment overview was available when this package was prepared. Adapt the reflection notes to your own experience and answer the exact prompts. Download any required workshop responses before leaving the learning hub. Submit source files and verified live URL to iCollege as instructed. Do not include node_modules. Follow your course's policy on assistance and attribution.
