# Santa's Workshop (Angular)

A small Angular app for the elves: the children on Santa's list, their wishlists, and the toy catalog. It is the
all-Angular counterpart of [santas-workshop](https://github.com/cpage-pivotal/santas-workshop): the same pages
and the same seed data, with no Spring and no database. Everything lives in the page, in services holding
signals, and starts from the seed on every load.

```shell
npm install
npm run dev     # ng serve: http://localhost:4200
npm test        # Angular tests (Vitest), then the server's (node:test)
npm run build   # dist/santas-workshop-ng/browser
npm start       # serves that build with Express: http://localhost:8080 (PORT)
```

Angular 22, Angular Material 3, zoneless, standalone components, signals. Node 22.22.3, 24.15 or 26.

`cf push` deploys it: see [manifest.yml](manifest.yml). It needs no bound services.

See [AGENTS.md](AGENTS.md) for the layout and conventions.
