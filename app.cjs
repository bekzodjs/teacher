process.env.NODE_ENV ??= 'production';
process.env.TRUST_PROXY ??= '1';
import('./backend/dist/main.js').catch((error) => {
  console.error(error);
  process.exit(1);
});
