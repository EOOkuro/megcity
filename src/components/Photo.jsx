import { PHOTO_SRC } from "../data/images.js";

// A captioned photo from /public/photos.
export default function Photo({ photo, className = "" }) {
  return (
    <figure className={"photo " + className}>
      <img src={PHOTO_SRC[photo.src]} style={photo.pos ? { objectPosition: photo.pos } : undefined} alt={photo.alt} loading="lazy" />
      {photo.caption && <figcaption>{photo.caption}</figcaption>}
    </figure>
  );
}
