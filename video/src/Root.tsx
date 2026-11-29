import { Composition } from "remotion";
import { AtlasRings } from "./compositions/AtlasRings";

/**
 * Compositions share geometry with the site (../lib/atlas), so a figure in a
 * video and on the page come from the same seed and the same rules.
 */
export function Root() {
  return (
    <>
      <Composition id="AtlasRings-16x9" component={AtlasRings} durationInFrames={240} fps={30} width={1920} height={1080} />
      <Composition id="AtlasRings-4x5" component={AtlasRings} durationInFrames={240} fps={30} width={1080} height={1350} />
    </>
  );
}
