import { createApp } from './app.js';
import { loadConfig } from './config.js';

const config = loadConfig();
const app = createApp({ webOrigin: config.WEB_ORIGIN });

app.listen(config.API_PORT, () => {
  console.log(`ONL Fundora API listening on http://localhost:${config.API_PORT}`);
});
