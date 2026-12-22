/**
 * Single source of truth for outbound links used in more than one component.
 * Keeping them here avoids the same URL drifting across Hero, Header and Contact.
 */
export const CV_URL =
    'https://drive.google.com/file/d/18K0VyqUcnGKAGnFtOs223WszclZnH9YB/view?usp=sharing';

export const GITHUB_URL = 'https://github.com/Dandlrt09';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/daniel-rios-dev';

/**
 * Contacto. El correo vive acá y no en los textos de idioma: es el mismo número,
 * dirección o identificador en los dos idiomas, así que duplicarlo es pedir que se
 * desincronicen.
 */
export const CONTACT_EMAIL = 'danieldlrt.jobs@gmail.com';

/**
 * Ubicación y zona horaria. Igual que el correo: es el mismo dato en los dos idiomas, así
 * que vive acá y no duplicado en los dos árboles de traducción.
 *
 * Colombia es UTC-5 todo el año — no tiene horario de verano, así que el offset no cambia.
 */
export const CONTACT_LOCATION = 'Barranquilla, Colombia · GMT-5';

/**
 * Relay del formulario de contacto. El sitio se publica en GitHub Pages, que solo
 * sirve archivos: no hay backend que reciba el POST y mande el mail. Web3Forms ocupa
 * ese lugar.
 *
 * La access key es PUBLICA POR DISEÑO: viaja en el JavaScript del sitio, como en
 * cualquier sitio estático. Solo autoriza "manda un mensaje al inbox de Daniel", no da
 * acceso a leer el correo. No es un secreto y no hay nada que filtrar acá.
 *
 * Se crea en https://web3forms.com con el Gmail de Daniel: la clave tiene que estar
 * asociada a SU casilla o los mensajes no llegan. Después hay que activar hCaptcha en
 * el panel del formulario, o el token del captcha no se valida.
 */
export const CONTACT_FORM_ENDPOINT = 'https://api.web3forms.com/submit';
export const WEB3FORMS_ACCESS_KEY = '298b5919-81cf-4381-8d6e-bdcfa33a1a59';

/**
 * hCaptcha con Web3Forms no requiere registrarse: el plan free usa esta sitekey
 * pública. La documentación pide `reCaptchaCompat={false}` junto a ella.
 */
export const HCAPTCHA_FREE_SITEKEY = '50b2fe65-b00b-4b9e-ad62-3ba471098be2';

/**
 * Hero orbit rings. Language-neutral product names, so they live here instead of
 * being duplicated in both translation trees.
 *
 * Each ring is a circle in 3D projected onto the panel:
 *   radius     orbit radius as a fraction of the panel width
 *   tilt       vertical squash of the projected ellipse (smaller = flatter)
 *   speed      auto-rotation in rad/s; negative counter-rotates
 *   dragFactor how much a drag spins this ring (slightly apart reads as depth)
 *   phase      starting angle offset, used to interleave the rings
 *
 * Geometric constraint, do not break it by eye: a label never overlaps the
 * portrait, so each ring needs radius * tilt > portrait radius + half a label.
 * The portrait is 280px in a 640px panel (radius 140 of 320), which is what
 * forces these tilts to stay fairly round. Making the portrait bigger shrinks
 * the rings until labels land on the face again.
 *
 * The order is the emphasis: the inner ring carries the four languages and
 * frameworks the profile leads with (Python, FastAPI, React, TypeScript) and the
 * outer ring the four tools that back them (PostgreSQL, Supabase, Git, pytest).
 * Four per ring, not six, so each label keeps room to breathe and the priority
 * stack reads before anything else. The rest of the stack lives in the Skills
 * section (src/data/skills.js), not in the orbit.
 */
export const HERO_ORBITS = [
    {
        radius: 0.315,
        tilt: 0.74,
        speed: 0.055,
        dragFactor: 1.15,
        // Four labels land on the diagonals, not on the axes: at this radius the
        // top and bottom slots would sit on the portrait's own axis and start out
        // half hidden behind it.
        phase: Math.PI / 4,
        labels: ['Python', 'FastAPI', 'React', 'TypeScript'],
    },
    {
        radius: 0.43,
        tilt: 0.78,
        speed: -0.038,
        dragFactor: 0.85,
        phase: 0,
        labels: ['PostgreSQL', 'Supabase', 'Git', 'pytest'],
    },
];

/** Flat chip list for the static fallback (narrow viewports and reduced motion). */
export const HERO_STACK = HERO_ORBITS.flatMap((orbit) => orbit.labels);
