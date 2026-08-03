const sharp = require('sharp');
async function check() {
  const meta = await sharp('/Users/sps/.gemini/antigravity/brain/b7a0a318-71b0-4f7b-8a1e-d6299e048992/media__1785215223080.png').stats();
  console.log('Alpha min:', meta.channels[3].min, 'max:', meta.channels[3].max, 'mean:', meta.channels[3].mean);
}
check();
