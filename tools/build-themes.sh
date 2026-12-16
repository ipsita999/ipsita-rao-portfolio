#!/bin/bash
# Regenerate the light and dark themes from the Claude Design artboards.
# Usage: tools/build-themes.sh /path/to/design/project
set -e
P=${1:-../../portfolio/project}
cd "$(dirname "$0")/.."
python3 tools/dc2tsx.py "$P/BentoLight.dc.html" LightSite BentoNeon.dc.html light src/components/themes/LightSite.tsx src/lib/logic/light.ts
python3 tools/dc2tsx.py "$P/BentoNeon.dc.html" DarkSite BentoLight.dc.html dark src/components/themes/DarkSite.tsx src/lib/logic/dark.ts
python3 tools/postprocess.py src/components/themes/LightSite.tsx src/components/themes/DarkSite.tsx src/lib/logic/light.ts src/lib/logic/dark.ts
