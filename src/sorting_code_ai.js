import fs from "fs";
import { fileURLToPath } from 'url';
import path, { dirname } from 'path';
import Vocabulary from "./english-uzbek.js"

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);


const outputDir = path.join(__dirname, "vocabularies");
if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });

}
for (let i = 97; i <= 122; i++) {
    const letter = String.fromCharCode(i);

    const filtered = Vocabulary.filter(word =>
        word.eng.toLowerCase().startsWith(letter)
    );

    if (filtered.length > 0) {
        const fileContent = `export default ${JSON.stringify(filtered, null, 2)}`;

        const fileName = `${letter}.js`;
        const filePath = path.join(outputDir, fileName);

        try {
            fs.writeFileSync(filePath, fileContent, "utf-8");
            console.log(`Create: ${fileName}`);
        } catch (err) {
            console.error(`Could not write file for ${letter}:`, err.message);
        }

    }
}
console.log("Ali words are sorted by their letters!");