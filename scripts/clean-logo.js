const sharp = require('sharp');

async function processLogo() {
  try {
    const metadata = await sharp('public/mrv-logo.png').metadata();
    const width = metadata.width;
    const height = metadata.height;
    const r = Math.min(width, height) / 2;

    const circleSvg = Buffer.from(
      `<svg width="${width}" height="${height}"><circle cx="${width / 2}" cy="${height / 2}" r="${r - 4}" fill="#fff" /></svg>`
    );

    await sharp('public/mrv-logo.png')
      .composite([
        {
          input: circleSvg,
          blend: 'dest-in',
        },
      ])
      .toFile('public/mrv-logo-clean.png');

    console.log('Clean logo generated successfully at public/mrv-logo-clean.png');
  } catch (err) {
    console.error('Error processing logo:', err);
  }
}

processLogo();
