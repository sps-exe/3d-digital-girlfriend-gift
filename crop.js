const sharp = require('sharp');
const path = require('path');

const inputImage = '/Users/sps/.gemini/antigravity/brain/b7a0a318-71b0-4f7b-8a1e-d6299e048992/media__1785211624012.jpg';
const outputImage = path.join(__dirname, 'main-bg.jpg');

async function cropImage() {
    try {
        await sharp(inputImage)
            .extract({ left: 0, top: 0, width: 1024, height: 420 })
            .toFile(outputImage);
        console.log('Image cropped successfully with sharp!');
    } catch (err) {
        console.error(err);
    }
}

cropImage();
