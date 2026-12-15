# Shyngys Baizhan · portfolio

This is the [English and Russian version](https://soyelshyngys-portfolio.vercel.app/)
of my portfolio. For the interactive room, see the [3D site](https://soyelshyngys.github.io/)
or its [source](https://github.com/soyelshyngys/soyelshyngys.github.io).

## Run it locally

Use Node.js and npm from the repository root.

```sh
npm ci
npm run dev
```

Open [localhost:8080](http://localhost:8080). Run `npm run lint` and
`npm run build` before publishing. Vite writes the production site to
`dist/`. Use `npm run preview` to check that build.

## Make a change

- [Index.tsx](src/pages/Index.tsx) sets the order of the sections.
- [projects.ts](src/data/projects.ts) holds the descriptions, links and images for both languages.
- [Experience.tsx](src/components/Experience.tsx) contains the roles and their expandable details.
- [Contact.tsx](src/components/Contact.tsx) submits to Web3Forms. Submitting a valid form sends a real message. To test locally, intercept the request in the browser or use a separate form key.

Try the language and theme switches at the bottom of the page. Follow a
section link and expand an experience entry using the keyboard.

[MIT license](LICENSE)
