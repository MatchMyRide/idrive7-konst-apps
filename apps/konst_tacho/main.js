'use strict';
/**
 * Konst Tacho - eine eigene digitale Drehzahl-/Tachoanzeige.
 *
 * Dies ist deine Starter-App: bewusst einfach gehalten und kommentiert, damit du
 * sie Schritt fuer Schritt erweitern kannst. Gezeichnet wird mit der echten
 * Grafik-Engine des Autos (ctx.canvas + ui.image), genau wie bei den anderen Apps.
 *
 * Datenquelle: der 'Car'-Helfer liefert Drehzahl, Geschwindigkeit und Gang -
 * im Emulator aus der Demo-Fahrt, im Auto aus den echten Fahrzeugsignalen.
 *
 * Hinweis zu Koordinaten: bei cv.text(str, x, y, size, farbe, opts) ist (x, y)
 * die OBERE Kante des Textes; opts.align 'center'/'right' richtet horizontal aus.
 */
const mgu = require('./kit/mgu');
const Car = require('./kit/car');
const G = require('./kit/gauges');
const { withAlpha, Canvas } = require('./kit/canvas');

const W = 1600, H = 520;         // Zeichenflaeche (wird auf den App-Bereich skaliert)
const MPH = 1.609344;

mgu.run({
    async start(ctx) {
        const { ui, settings, log } = ctx;

        // Welche Signale wir wollen: Drehzahl, Geschwindigkeit, Gang.
        const car = new Car(ctx, ['rpm', 'speed', 'gear']);

        // Redline aus den Einstellungen; die Demo-Fahrt dreht bis dorthin.
        const redline = () => Number(settings.get('redline')) || 7000;
        car.setRedline(redline());
        settings.onChange((k) => { if (k === 'redline') car.setRedline(redline()); });

        const mph = () => settings.get('speedUnit') === 'mph';

        function draw() {
            const t = ctx.theme();                       // Farben des gewaehlten Themas
            const d = car.data();                        // aktuelle Fahrzeugdaten
            const cv = ctx.canvas(W, H) || new Canvas(W, H);
            const RED = t.crit || t.warn || '#e2362f';   // Farbe fuer den Redline-Bereich

            cv.fillRect(0, 0, W, H, t.bg);               // Hintergrund

            const rl = redline();
            const rpm = G.isNum(d.rpm) ? d.rpm : 0;
            const frac = G.clamp(rpm / rl, 0, 1);         // 0..1 Anteil der Redline
            const redZone = 0.82;                         // ab hier rot

            // ---- Grosse Drehzahlzahl ----
            cv.text('DREHZAHL', W / 2, 26, 22, t.dim, { align: 'center', font: 'bold', spacing: 3 });
            cv.text(String(Math.round(rpm)), W / 2, 74, 140, frac >= redZone ? RED : t.text, { align: 'center', font: 'bold' });
            cv.text('rpm', W / 2, 230, 24, t.dim, { align: 'center' });

            // ---- Das Drehzahlband (waagerechter Balken) ----
            const bx = 160, bw = W - 320, by = 300, bh = 46, r = bh / 2;
            cv.roundRect(bx, by, bw, bh, r, withAlpha(t.tick, 0.25));         // Spur
            const fillW = Math.max(bh, frac * bw);
            cv.roundRect(bx, by, fillW, bh, r, frac >= redZone ? RED : t.accent);  // Fuellung
            for (let f = 0.25; f < 1; f += 0.25) {                            // Teilstriche
                const x = bx + f * bw;
                cv.line(x, by - 8, x, by + bh + 8, 2, withAlpha(t.tick, 0.5));
            }
            const rx = bx + redZone * bw;                                     // Redline-Marke
            cv.line(rx, by - 12, rx, by + bh + 12, 3, RED);

            // ---- Untere Reihe: Geschwindigkeit | Gang | Redline ----
            // Gang (Mitte, am groessten)
            const gearStr = d.stage === 'P' ? 'P' : d.stage === 'R' ? 'R' : d.stage === 'N' ? 'N'
                : (G.isNum(d.gear) && d.gear > 0 ? String(d.gear) : (d.stage === 'D' ? 'D' : '–'));
            cv.text(gearStr, W / 2, 372, 130, t.accent, { align: 'center', font: 'bold' });
            cv.text('GANG', W / 2, 502, 22, t.dim, { align: 'center', spacing: 3 });

            // Geschwindigkeit (links)
            const speed = G.isNum(d.speed) ? (mph() ? d.speed / MPH : d.speed) : 0;
            cv.text(String(Math.round(speed)), 260, 388, 100, t.text, { align: 'center', font: 'bold' });
            cv.text(mph() ? 'mph' : 'km/h', 260, 502, 24, t.dim, { align: 'center' });

            // Redline (rechts)
            cv.text(String(rl), W - 260, 400, 70, t.dim, { align: 'center', font: 'bold' });
            cv.text('REDLINE', W - 260, 502, 22, t.dim, { align: 'center', spacing: 3 });

            if (d.demo) cv.text('DEMO', W - 60, 30, 22, withAlpha(t.text, 0.5), { align: 'right' });

            return ui.image('MAIN_GFX', cv);
        }

        // 30 Bilder pro Sekunde zeichnen (im Auto laeuft es ueber den GPU-Renderer).
        ctx.loop('MAIN', 30, draw);
        log.info('konst_tacho bereit (redline=' + redline() + ')');
    },
});
