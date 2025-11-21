// src/data/covers.js
// Images are in /public/covers folder
// Vite automatically copies public folder to dist during build
// Public folder files are served from root, but we need to handle base path for deployment

const BASE_URL = import.meta.env.BASE_URL || '/';

const getImagePath = (filename) => {
    // For subfolder deployments (like GitHub Pages), public files still need base path
    // Remove trailing slash from BASE_URL if present, then add covers path
    const base = BASE_URL.endsWith('/') ? BASE_URL.slice(0, -1) : BASE_URL;
    // If base is just '/', use absolute path from root
    // Otherwise, prepend base path
    if (base === '') {
        return `/covers/${filename}`;
    }
    return `${base}/covers/${filename}`;
};

export const covers = [
    {
        id: "before-the-storm",
        title: "Before the Storm",
        author: "Jacob Marlowe",
        genre: "Drama / Psychologischer Roman",
        role: "Cover · Mood & Farbkonzept",
        vibe:
            "Eine einsame Figur vor einem aufziehenden Sturm, kurz bevor alles kippt. Still, kühl und voller gespannter Luft.",
        image: getImagePath("Flux_Dev_book_cover_before_the_storm.jpg")
    },
    {
        id: "broken-hearts",
        title: "Broken Hearts",
        author: "Concept Piece",
        genre: "Romance / Drama",
        role: "Cover · Symbolik · Typografie",
        vibe:
            "Ein leuchtend rotes Herz, tief gebrochen und blutend vor schwarzem Hintergrund – laut, direkt und emotional.",
        image: getImagePath("Flux_Dev_book_cover_Deep_black_grunge_backg_0.jpg")
    },
    {
        id: "harvest-of-shadows",
        title: "Harvest of Shadows",
        author: "Nathan Long",
        genre: "Mystery / Dark Fiction",
        role: "Cover · Silhouette · Lichtstimmung",
        vibe:
            "Ein einsamer Schatten unter einem kahlen Baum im Nebel – wie eine Szene aus einem alten, unruhigen Traum.",
        image: getImagePath("Flux_Dev_book_cover_misty_field_at_nig_0.jpg")
    },
    {
        id: "the-night-flower",
        title: "The Night Flower",
        author: "Emily Stone",
        genre: "Literarischer Roman",
        role: "Cover · Minimalismus · Symbol",
        vibe:
            "Eine einzelne, zarte Blüte auf tiefschwarzem Grund – ruhig, reduziert und fast schon wie ein geheimes Emblem.",
        image: getImagePath("Flux_Dev_book_cover_the_night_flower.jpg")
    },
    {
        id: "whisper-of-ashes",
        title: "Whisper of Ashes",
        author: "Lena Grey",
        genre: "Dark Fantasy",
        role: "Cover · Wald · Magie",
        vibe:
            "Ein einsamer Umriss in einem nebligen Wald, eine leuchtende Sphäre in der Hand – stille Bedrohung, flüsternde Magie und Geheimnis in tiefem Smaragdgrün.",
        image: getImagePath("whisper-of-ashes.jpg")
    },
    {
        id: "the-sky-garden",
        title: "The Sky Garden",
        author: "Mira Loran",
        genre: "Fantasy",
        role: "Cover · Fantasywelt · Lichte Farben",
        vibe:
            "Eine schwebende Insel im Himmel, ein einzelner weißer Baum mit goldenen Blättern, Wasserfälle, die in den Nebel fallen – hell, träumerisch und hoffnungsvoll statt düster.",
        image: getImagePath("the-sky-garden.jpg")
    },
    {
        id: "dunkelfeuer-band-3",
        title: "Dunkelfeuer – Band 3 (Teaser)",
        author: "Silvia Vanda",
        genre: "New Adult · Rockstar Romance",
        role: "Cover · Serien-Teaser · Symbolik",
        vibe:
            "Ein leuchtendes, violettes Fragezeichen als Kristall kündigt den dritten Dunkelfeuer-Band an – wilde Rockstar-Nächte, Ponyhof, Geheimnisse und eine Liebe, die mehr aushält, als sie sollte.",
        image: getImagePath("Lucid_Origin_dunkelfeuer-band3-teaser.jpg"),
        isNew: true  // Mark this as the new/pinned cover
    }
];
