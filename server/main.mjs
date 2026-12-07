import { createApp } from './app.mjs';

// Cloud Foundry tells the app which port to listen on.
const port = Number(process.env.PORT ?? 8080);

createApp().listen(port, () => {
  console.log(`Santa's Workshop is listening on port ${port}`);
});
