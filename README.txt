Baby Kobamelo Gift Registry - Netlify Backend Version

This version includes:
- The registry website
- Netlify Functions
- Netlify Blobs storage for shared reservations
- Required guest name before reserving
- One gift cannot be reserved twice globally
- One guest can reserve multiple gifts

How to deploy:
1. Unzip this folder.
2. Upload the whole folder to a GitHub repository.
3. In Netlify, choose "Add new site" > "Import an existing project".
4. Connect the GitHub repository.
5. Netlify should detect:
   - Publish directory: .
   - Functions directory: netlify/functions
6. Deploy the site.

Important:
For backend functions to work properly, deploy through GitHub/import project rather than Netlify Drop.
Netlify Drop is best for static files only.

After deploy:
- Open the live Netlify URL.
- Test reserving one gift.
- Refresh the page.
- Open the page on another device/browser to confirm the reservation is locked.


Guest name requirement:
Guests must enter their name before a reservation can be saved. The helper text disappears once the item is successfully reserved.
