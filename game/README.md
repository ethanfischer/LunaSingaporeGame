# Luna at Home

Open [index.html](../index.html) in a browser with WebGL 2. The single file contains the game, models, lettering and sound synthesis. It needs no internet connection or source photos.

## Play on a phone

Run `npm start` in this directory and open the printed LAN address on a phone connected to the same Wi-Fi. Keep the server running while loading the page. The included QR code points to the address used during development and only works while that address is current. The server only serves the built HTML file.

Hold the phone upright. Drag the left joystick to walk, tap Jump to hop onto furniture, and tap Bark for an arrow to the nearest biscuit. Swipe anywhere else to turn the view. Find nine biscuits, then keep exploring or start again.

With a keyboard, move with WASD or the arrow keys, jump with Space, bark with B, and pause with P or Escape. Drag the room with the mouse to turn.

## Getting around

[See the floor plan](floor-plan.png) with arrows showing the direction of entry.

Tap the folded map in the top right or press M to see the biscuit count for each room. Tap any room to visit it without losing progress. The red dot marks Luna’s current room.

You can also walk the entire route. From the living room, pass through the doorway beside the round mirror into the bedroom and study. The gaming desk and headboard sit on opposite sides of a partition. Walk past the desk on the right to reach the bed. To enter the bathroom, follow the curved wall to the right and turn to face the same direction you entered the bedroom. The window cove is at the opposite end of the living room, between the lit shelves and the cabinet with the blue pot. For the stairs, head past the TV and plant, then turn onto the descending flight. Luna walks up and down automatically. The lower landing is the end of the playable stairway.

## Development

Use Node.js and run `npm ci` in this directory on a fresh checkout. Run `npm run build` after editing the source, then reload the browser. This regenerates the standalone index.html in the parent directory. To share the game, copy only that HTML file. The JPEGs are private references.

The apartment is a stylized interpretation of the photos. Room dimensions, walkways, furniture spacing and the number of steps were estimated to fit the camera and jumps.
