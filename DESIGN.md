# Fit-ro homepage design

## Authority
User-selected Equinox photographic composition, translated into Persian RTL. Black/orange identity, glass for every interface box and shape, repeated black-to-orange background fades, original walking character. These explicit requirements override taste-skill bans on glass, gradients, surface borders and depth.

## Direction
Athletic glass: cinematic real gym photography, large right-aligned Persian type, smoky transparent panels and warm orange light moving slowly behind them. One motif is Fit-ro's member pass and original walking silhouette. The taste draw selected one-motif, seed 802400536; its incompatible giant-flat-shape hero and two-plan composition are superseded by the user's Equinox hero and real three-package content. Impeccable seed 49ff3738 was run; the user's pinned photographic/glass direction takes precedence over its unrelated challengers.

## Tokens
Canvas #08090A. Orange #FF641F. Bright orange #FF8C42. Foreground #FFF8F2. Secondary #E0D4CC. Glass rgba(18,18,19,.58). Glass edges rgba(255,237,219,.20). Estedad, self-hosted from the existing Fit-ro site, weights 400–800. Logical RTL properties; Latin fragments isolated with dir=ltr. Tight 24px desktop margins inside a max-width 1440 canvas; 18px mobile margins. Headings 72/48/34px with comfortable Persian leading, body 17px.

## Homepage argument and layout
Hero: find the next gym, supported by real fitness photography and a direct search action.
Discovery: choose Tehran neighborhood and sport, then open the real existing gym/map route.
Sports: three large photographic backgrounds carry strength, boxing and yoga choices, with glass captions.
Membership/how: explain choosing a gym, buying credits and confirming admission; the original walking figure advances with scroll.
Packages: reflect the three real fixed packages, point counts, prices and 30-day validity; all purchase actions lead to the real shop.
Coaches/partners: preserve these paths without inventing coach or venue data.
FAQ and footer: answer the existing card/credit questions and keep real support details.

## Motion
One photo entrance, slow orange-black ambient crossfade, short control responses, and the original Fit-ro Smooth Stride geometry/gait as a scroll companion. Pause control freezes ambient and decorative motion. Reduced-motion keeps all content visible and presents the runner still. Hover only for fine pointers; pressed scale .98; 160–220ms custom ease-out transitions. No blocking scroll effects.

## Honesty
External photography illustrates fitness and is not represented as a specific partner venue. No invented gyms, ratings, testimonials, statistics or logged-in balances. Member pass is public branding and links to account; it is not an admission QR. Links/search go to existing WordPress routes. The optional PHP adapter is additive and does not modify the live site.

## Revision: repeating bands and athletic photography

The background repeats a black/orange/black cycle every 2200 CSS px on desktop and 1600 px on mobile, with smooth interpolated ramps and short stable stops. Orange peak #C7470F keeps off-white text readable. The walker samples that same field at its actual center position. Its original gait is retained; its tied headband and dumbbell are charcoal on an orange body over dark stops, then orange on a black body over orange stops. Palette interpolation is continuous. Four new Pexels athletic photographs replace the previous hero/coaching photography and add a dedicated training gallery. These illustrate training; no professional status or Fit-ro affiliation is asserted.


## Revision 3: photographic chapters and walking motion

All fitness photographs now act as wide scene backgrounds. Sports become three full-width panels; the training gallery becomes one distinct wide functional-training image rather than repeated thumbnails. Coaching copy overlays a large athlete background. Six distinct photographs use local responsive WebP files; sources and license credits remain in the footer and README.

Motion thesis: the mascot accompanies gym discovery with a grounded, relaxed walk, then acknowledges reaching the end by raising both hands. Foot contact lasts 60 percent of each cycle, swing lift is reduced, arms oppose the legs, and acceleration/deceleration use exponential damping. The original silhouette and held dumbbell remain. A global SVG alpha mask mixes two palettes at each height using the exact repeating background field, allowing the change to reach the feet before the head. At the final 12 px of scroll the stride settles into an upright stance and hands lift smoothly; moving away reverses this state. Reduced motion keeps a static pose and switches the end state without travel. No motion library or build step added.


## Revision 4: user-selected section backgrounds and posed portraits

Revision 3 was rejected. The user selected large photos behind existing sections and requested every photo have a modeling / campaign character. Six posed athletic portraits replace all workout snapshots. Photos blend into the continuous black/orange field; glass remains on controls and membership content. The standalone gallery and repeated large sport-photo panels are removed. Strength, boxing and flow links preview their corresponding portrait on focus or hover, preserving their destinations. This returns the desktop page to about eight viewports.

The walking rig is rebuilt around one pelvis with fixed limb roots, upright head/torso, a consistent body size, a grounded heel-to-toe stance, a low swing arc, and opposite arm movement. The original variable muscle growth is removed. All body parts share the same vertical displacement; foot targets compensate for it to preserve contact with the ground. GSAP runs the continuous 1.18-second cycle and controls settling / end celebration. The existing screen-space vertical color mask remains, and the character is moved into the clear page gutter so its palette is evaluated against the visible gradient rather than the photographs. Reduced motion presents static states. Skills installed and applied are recorded in research/INSTALLED-MOTION-SKILLS.md.
