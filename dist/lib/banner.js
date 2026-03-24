/**
 * ASCII banner for val-x seal CLI with optional rainbow animation
 */
const BANNER_LINES = [
    " ██▒   █▓ ▄▄▄       ██▓    ▒██   ██▒  ██████ ▓█████ ▄▄▄       ██▓    ",
    "▓██░   █▒▒████▄    ▓██▒    ▒▒ █ █ ▒░▒██    ▒ ▓█   ▀▒████▄    ▓██▒    ",
    " ▓██  █▒░▒██  ▀█▄  ▒██░    ░░  █   ░░ ▓██▄   ▒███  ▒██  ▀█▄  ▒██░    ",
    "  ▒██ █░░░██▄▄▄▄██ ▒██░     ░ █ █ ▒   ▒   ██▒▒▓█  ▄░██▄▄▄▄██ ▒██░    ",
    "   ▒▀█░   ▓█   ▓██▒░██████▒▒██▒ ▒██▒▒██████▒▒░▒████▒▓█   ▓██▒░██████▒",
    "   ░ ▐░   ▒▒   ▓▒█░░ ▒░▓  ░▒▒ ░ ░▓ ░▒ ▒▓▒ ▒ ░░░ ▒░ ░▒▒   ▓▒█░░ ▒░▓  ░",
    "   ░ ░░    ▒   ▒▒ ░░ ░ ▒  ░░░   ░▒ ░░ ░▒  ░ ░ ░ ░  ░ ▒   ▒▒ ░░ ░ ▒  ░",
    "     ░░    ░   ▒     ░ ░    ░    ░  ░  ░  ░     ░    ░   ▒     ░ ░   ",
    "      ░        ░  ░    ░  ░ ░    ░        ░     ░  ░     ░  ░    ░  ░",
    "     ░                                                               ",
];
const BANNER = "\n" + BANNER_LINES.join("\n") + "\n";
/** ANSI color codes for rainbow cycle (bright) */
const RAINBOW = [31, 33, 32, 36, 34, 35]; // red, yellow, green, cyan, blue, magenta
let bannerAlreadyShown = false;
export function getBanner() {
    if (bannerAlreadyShown)
        return "";
    bannerAlreadyShown = true;
    return BANNER;
}
export function setBannerAlreadyShown(value) {
    bannerAlreadyShown = value;
}
export function printBanner() {
    console.log(BANNER);
}
/** Run a short rainbow-cycle animation on the banner, then leave it visible */
export function runBannerAnimation(durationMs = 1800, frameMs = 120) {
    return new Promise((resolve) => {
        const stream = process.stdout;
        if (!stream.isTTY) {
            resolve();
            return;
        }
        const cursorUp = "\u001b[A";
        const clearLine = "\u001b[2K";
        const hideCursor = "\u001b[?25l";
        const showCursor = "\u001b[?25h";
        function colorize(line, colorCode) {
            return `\u001b[1;${colorCode}m${line}\u001b[0m`;
        }
        let frame = 0;
        const start = Date.now();
        function draw() {
            const colorIndex = frame % RAINBOW.length;
            const code = RAINBOW[colorIndex];
            const colored = BANNER_LINES.map((line) => colorize(line, code)).join("\n");
            stream.write(hideCursor + "\n" + colored + "\n");
            frame++;
        }
        function tick() {
            if (Date.now() - start >= durationMs) {
                const finalCode = RAINBOW[0];
                const final = BANNER_LINES.map((line) => colorize(line, finalCode)).join("\n");
                stream.write("\n" + final + "\n");
                stream.write(showCursor);
                bannerAlreadyShown = true;
                resolve();
                return;
            }
            const linesWritten = BANNER_LINES.length + 2;
            for (let i = 0; i < linesWritten; i++) {
                stream.write(cursorUp + clearLine);
            }
            draw();
            setTimeout(tick, frameMs);
        }
        stream.write("\n");
        tick();
    });
}
//# sourceMappingURL=banner.js.map