# Saru-J Signature Salon website

Static website (HTML, CSS, JavaScript). No build step and nothing to install.
Open `index.html` in a browser, or upload this whole folder to any web host.

## Pages
| File | Contents |
|---|---|
| `index.html` | Home |
| `services.html` | Price list, bridal packages, FAQ |
| `gallery.html` | Filterable photo gallery |
| `contact.html` | WhatsApp booking form, hours, map |

## Before launch
The salon name and the F-10 location are set. All other details are still sample data.

1. **`js/config.js`**: phone, WhatsApp number, email, full address, map location, social links, opening hours, prices, bridal packages and gallery photos.
2. **Photos**: the current ones are Unsplash stock images, loaded from the internet. Replace them with real photos of the salon and its work (get clients' permission). Put files in `images/`, then update the gallery list in `js/config.js` and the `<img>` tags in `index.html`.
3. **Name or area changes**: update `js/config.js`, then search and replace in the four HTML files (page titles, descriptions and the home page label). Update the letter in `images/favicon.svg` if needed.
4. **Wording**: check that the claims match the salon, such as ladies-only, hygiene practices, walk-ins, patch tests, bridal advance and what each package includes.

## Booking
The form has no server. It opens WhatsApp with the details filled in, and the customer presses send.
The salon confirms by replying, so time slots are requests and are not checked for clashes.
