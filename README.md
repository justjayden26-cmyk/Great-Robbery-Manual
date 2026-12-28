# Great Robbery Manual

The whole game, plus a small server that puts it online.

## Try it on your computer

1. Install Node.js 18 or newer from https://nodejs.org
2. In this folder run:

       npm start

3. Open http://localhost:8080

Other people on your Wi-Fi can open it with your computer's address in place of `localhost`.

## Put it on the internet with Railway

Works from a phone or a computer. You need a free GitHub account and a Railway account.

1. On github.com make a new repository, choose "uploading an existing file", and upload every file from this folder. Commit.
2. On railway.com choose New Project, then GitHub repo, and pick that repository.
3. In the service's Settings, under Networking, generate a domain. That address is your game.
4. For your own domain, buy one from any registrar and add it as a custom domain in the same place.

Other hosts that run Node.js or a Dockerfile work too. File-only hosts such as GitHub Pages won't work with these packed files.

## Good to know

- The game itself is packed into `site-1.bin`, `site-2.bin` and `site-3.bin`. All three are needed. They are split because GitHub's website takes files up to 25 MB.
- There are no accounts, so no volume is needed. Each player's progress is saved in their own browser.
- Everything loads from this server, including the 3D library and the fonts.
- If the server won't start, its log names the file that is missing or damaged.

## Credits

People and motion from Microsoft Rocketbox (MIT). Trees from EZ-Tree (MIT). 3D by three.js (MIT). Surface textures from ambientCG (CC0) and Babylon.js Assets (CC BY 4.0, changed). Voices are synthetic, made with Kokoro (Apache 2.0). Lettering: Figtree and Saira Extra Condensed (OFL 1.1). The full list is in the game at `/a/LICENSES.txt`.

Great Robbery Manual is an original game and is not connected to any other game or studio.
