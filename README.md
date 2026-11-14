# idrive7-konst-apps

Eigene Apps für BMW iDrive 7 (MGU), installierbar über den
[MGU Store](https://github.com/robertnisipeanu/mgu-store).

## Apps

| App | Beschreibung |
|---|---|
| `konst_tacho` | Digitale Drehzahl- und Geschwindigkeitsanzeige mit einstellbarer Redline |

## Installation im Auto

Store → Einstellungen → **Add source** → URL dieses Repos.
Benötigt die Quelle `cauliflowermossgrape/idrive7-apps` (GPU-Renderer `idrive7-renderd`).
Die Headunit baut die Apps selbst mit ihrem eigenen SDK.

## Entwickeln

```bash
node kit/tools/emu.js konst_tacho      # Emulator: http://localhost:8077
python3 kit/tools/build.py konst_tacho # Paket bauen (braucht ./oap-sdk)
node kit/tools/make_icon.js rpm apps/<id>/icon.png
```

Eine App = `apps/<id>/app.json` + `main.js` + `icon.png`. IDs mit Präfix `konst_`.

**Niemals** `oap-sdk/` oder gebaute Pakete (`dist/`) committen – sie enthalten BMWs SDK.

## Lizenz

Das App-Kit unter `kit/` stammt aus
[cauliflowermossgrape/idrive7-apps](https://github.com/cauliflowermossgrape/idrive7-apps)
(MIT, siehe `LICENSE-kit-MIT`). Inoffizielles Hobbyprojekt, nicht mit BMW verbunden.
Nutzung auf eigenes Risiko.
