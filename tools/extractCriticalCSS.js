import penthouse from "penthouse";
import { writeFile } from "fs/promises";

const extractCriticalCSS = async () => {
    const criticalCss = await penthouse({
        url: "http://localhost:5173", // URL صفحه
        css: "./tdist/css/main.css", // مسیر فایل CSS کامل
        width: 1300, // عرض viewport
        height: 900, // ارتفاع viewport
        // width: 1300, // عرض viewport
        // height: 1300, // ارتفاع viewport
    });

    await writeFile("critical.css", criticalCss);
    console.log("Critical CSS has been extracted successfully!");
};

extractCriticalCSS().catch(console.error);
