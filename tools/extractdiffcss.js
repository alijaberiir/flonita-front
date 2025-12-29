import fs from "fs/promises";
// import postcss from "postcss";

const diffCSS = async () => {
    const criticalCss = await fs.readFile("critical.css", "utf8");
    const fullCss = await fs.readFile("./tdist/css/main.css", "utf8");

    const nonCriticalCss = fullCss.replace(criticalCss, "");

    await fs.writeFile("all-styles.css", nonCriticalCss);
    console.log("all-styles CSS extracted successfully!");
};

diffCSS().catch(console.error);
