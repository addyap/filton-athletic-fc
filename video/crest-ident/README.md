# Crest ident — "Concorde flypast"

A 7-second club ident shown in the homepage's *Club at a glance* section
(`src/components/CrestIdent.tsx`).

1. **Blender** (`blender/build_crest.py`) traces the crest's outline from its
   transparency, extrudes it into a 3D enamel badge with a gold bevelled rim and
   navy back, and renders a 120-frame 360° turntable with a transparent background.
2. **Remotion** (`remotion/`) uses those frames to spin the crest in on a
   contrail under floodlights, land it front-on with a gold glint, then type up
   the club name and `#FATS #UTF`.

## Re-render

```bash
# 1. Turntable frames (about 2 minutes)
cd video/crest-ident
dwebp ../../src/assets/img/filton-athletic-crest-trimmed.webp -o /tmp/crest.png   # or any PNG export of the crest
/Applications/Blender.app/Contents/MacOS/Blender -b -P blender/build_crest.py -- /tmp/crest.png /tmp/crest-3d 120 900
mkdir -p remotion/public/turntable && cp /tmp/crest-3d/frames/*.png remotion/public/turntable/

# 2. Video
cd remotion && npm i
npx remotion studio                         # preview
npx remotion render CrestIdent out/crest-ident.mp4 --codec=h264 --crf=24
npx remotion render CrestIdent out/crest-ident.webm --codec=vp9 --crf=34
npx remotion render CrestIdentSquare out/crest-ident-square.mp4 --codec=h264 --crf=20   # 1:1 for socials

# 3. Site
cp out/crest-ident.mp4 out/crest-ident.webm ../../../public/video/
```

The turntable frames and `out/` are git-ignored; they are regenerated from the script.
