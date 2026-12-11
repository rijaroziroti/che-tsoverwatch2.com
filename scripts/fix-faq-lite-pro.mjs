/**
 * FAQ answers: live catalog is Lite + Pro (Elite product retired).
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const file = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'src/data/faq.ts');
let text = fs.readFileSync(file, 'utf8');

text = text
  .replace(/productPath\("elite"\)/g, 'productPath("pro")')
  .replace(/blogPostPath\("elite"\)/g, 'blogPostPath("lite-vs-pro")')
  .replace(/const elite =\s*\n\s*"Elite";\n/, '')
  .replace(/const elitePage = link\("[^"]+", productPath\("elite"\)\);\n/, '')
  .replace(/const guideElite = link\("[^"]+", blogPostPath\("elite"\)\);\n/, '')
  .replace(/link\("Skin unlock in Elite", productPath\("elite"\)\)/, 'link("Overwatch 2 skin changer", "/go/skin-changer/")')
  .replace(
    /link\(\s*\n\s*"Elite suite \(includes skin unlock\)",\s*\n\s*productPath\("elite"\),\s*\n\s*\)/,
    'link("Pro tier (combat modules)", productPath("pro"))',
  )
  .replace(/\$\{elite\}/g, '${pro}')
  .replace(/\$\{elitePage\}/g, '${proPage}')
  .replace(/\$\{guideElite\}/g, '${guideLiteVsPro}')
  .replace(/scopes: \["elite"\]/g, 'scopes: ["pro"]')
  .replace(/scopes: \["pro", "elite"\]/g, 'scopes: ["pro"]')
  .replace(/scopes: \["lite", "pro", "elite"\]/g, 'scopes: ["lite", "pro"]')
  .replace(/q: "How do you rank Lite vs Pro vs Elite\?"/, 'q: "How do you rank Lite vs Pro?"')
  .replace(/q: "Why is Elite limited slots\?"/, 'q: "When are Pro checkout slots limited?"')
  .replace(/q: "Who should buy Elite\?"/, 'q: "Who should buy Pro?"')
  .replace(/Lite, Pro, Elite/g, 'Lite and Pro')
  .replace(/Lite, Pro and Elite/g, 'Lite or Pro')
  .replace(/,?\s*\n\s*elite: (?:true|false),/g, ',');

// Tier ranking answer (after ${elite} -> ${pro})
text = text.replace(
  /a: `Lite and Pro are legacy labels\. The live catalog is \$\{pro\} \(ESP, soft aim, farm helpers, skin unlock, priority patches\)\. Read historical module notes in the \$\{guideLiteVsPro\}, then buy on the \$\{proPage\}\.`/,
  "a: `${lite} is ESP and map overlay. ${pro} adds soft aim, timing helpers, farm helpers, and cosmetic previews. Compare in ${guideLiteVsPro}, then checkout on ${litePage} or ${proPage}.`",
);

text = text.replace(
  /a: `Elite is a private build with direct dev support and priority patch delivery\. Slot caps keep patch cycles fast, especially on Overwatch 2 update and Overwatch 2 patch days\. Check the status banner before checkout, or read the \$\{guideLiteVsPro\}\.`/,
  "a: `Slot caps keep patch delivery fast after Overwatch 2 or Blizzard anti-cheat updates. Check live status at /status/ before checkout, or read ${guideLiteVsPro}.`",
);

text = text.replace(
  /a: `Anyone who wants the live catalog cheat suite, objective helpers, Skin unlock, soft aim, ESP and priority patch delivery when slots are open\. Start on the \$\{proPage\}\.`/,
  "a: `Buyers who want soft aim, timing helpers, farm modules, and skin previews in one license. Start on ${proPage} after ${guideLiteVsPro}.`",
);

text = text.replace(
  /a: `Lite is a legacy awareness-only label \(ESP and map overlay without aim assist\)\. The live catalog ships \$\{pro\} as the full suite, read the \$\{guideLiteVsPro\} for historical module notes, then buy on the \$\{proPage\}\.`/,
  "a: `Players who only want ESP, map overlay, and stream-proof options without aim assist. Use ${litePage} and stay on ${lite}.`",
);

text = text.replace(
  /a: `Pro was the older soft-aim tier\. Today \$\{pro\} covers soft aim, ESP, map overlay and skin unlock in one product, see the \$\{guideLiteVsPro\} for history and the \$\{proPage\} to purchase\./,
  "a: `Players who want aim assist and advanced combat modules on top of Lite ESP. See ${guideLiteVsPro} and checkout on ${proPage}.`",
);

text = text.replace(
  /a: `Loot farm helpers for cash and loot grind routes are \$\{pro\} only\. \$\{pro\} covers aim assist without farm automation\./,
  "a: `Loot farm helpers ship on ${pro}. ${lite} stays ESP-only without farm automation.`",
);

text = text.replace(
  /a: `Elite gets priority delivery; Lite and Pro follow once the build is verified\./,
  "a: `Pro builds get priority delivery when slots are open; Lite follows once the build is verified.",
);

fs.writeFileSync(file, text);
console.log('Updated src/data/faq.ts for Lite + Pro catalog.');