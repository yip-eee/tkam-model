# Maycomb 3D Board (To Kill a Mockingbird)

An interactive 3D model of Maycomb laid out on a 30 × 40 inch board, built from our group's 92 quotes.

- **Quotes tab:** click any quote to fly to and highlight the place on the model it describes.
- **Click the model:** see which quotes point at any building, tree, fence or route.
- **Pageant night:** step-by-step walk to the pageant and back, including the big oak and the attack.
- **Lift-off roofs:** click an important building (courthouse, church, Finch house, Radley house, jail, Tribune, Maudie's, Dubose's, Rachel's, both schools, Ewell cabin, bank) to see inside, or use "Roofs off". Each inside piece is tagged as from a quote, from the book, or a layout guess.
- **Build sheet:** every piece's size and position in inches for building the physical board.
- **Full quote text:** paste the quote document to show each whole quote in the cards (stays in your browser).

## Files

- `index.html` — the page (loads three.js r146 from jsDelivr).
- `data.js` — every piece on the board (inches from the west and north edges) and the 92 quotes mapped to them.

## Run it

Open `index.html` in a browser, or turn on GitHub Pages for this repo (Settings → Pages → deploy from `main`, root) and open the Pages link.

## Layout notes

- North is at the top. The Finch side of the street is the west side, because the moon rises in the east behind Miss Maudie's pecan trees (p. 56).
- Places off the board are finger-posts pointing toward them: Meridian, Maycomb Junction, Abbottsville and Finch's Landing point west where the Meridian highway crosses the river (q1, q23, q56); Mobile and the county hounds point south (q42, q81); Clark's Ferry stands by the river (q39).
- The Meridian highway, Barker's Eddy, the dump, the Ewells, the settlement and Link Deas are on the west side because Meridian lies across the river (q23, q56, q70, q75, q76).
- Every piece has a "why it's here" note (quotes, the book, or a stated layout choice) in its card and in the build sheet.
- Calpurnia's house is assumed to be in the Quarters; long distances are squeezed to fit the board.
