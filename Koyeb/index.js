const { addonBuilder, serveHTTP } = require("stremio-addon-sdk");
const axios = require("axios");

// 1. Import Manifest
const manifest = require("./manifest.json");
const builder = new addonBuilder(manifest);

// 2. Stealth Scraper Helper (To unblock requests)
async function getHTML(url) {
    try {
        const response = await axios.get(url, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/121.0.0.0 Safari/537.36',
                'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8',
                'Accept-Language': 'en-US,en;q=0.9',
                'Referer': 'https://google.com'
            },
            timeout: 5000
        });
        return response.data;
    } catch (error) {
        console.error("Scraper Error:", error.message);
        return null;
    }
}

// 3. Catalog Handler (The list of movies)
builder.defineCatalogHandler(async ({ type, id }) => {
    if (type === "movie" && id === "tamil_latest") {
        // PRO TIP: You can use 'getHTML' here to scrape a site like TamilYogi
        // For now, here is a sample movie entry:
        return {
            metas: [
                {
                    id: "tt1234567", 
                    type: "movie",
                    name: "Sample Tamil Movie (AI)",
                    poster: "https://metahub.space",
                    description: "This is a placeholder for your scraped Tamil content."
                }
            ]
        };
    }
    return { metas: [] };
});

// 4. Stream Handler (The video link)
builder.defineStreamHandler(async ({ type, id }) => {
    if (type === "movie" && id === "tt1234567") {
        return {
            streams: [
                {
                    title: "HD Server 1 (Tamil)",
                    url: "https://mux.dev" // Replace with scraped URL
                }
            ]
        };
    }
    return { streams: [] };
});

// 5. Start Server (Koyeb uses process.env.PORT)
const port = process.env.PORT || 7000;
serveHTTP(builder.getInterface(), { port });
console.log(`Addon active on port ${port}`);
