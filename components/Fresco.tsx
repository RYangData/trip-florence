// Drifting Renaissance fresco backdrop — two public-domain Botticelli
// paintings breathe slowly at low opacity behind the whole app, over a
// parchment wash + vignette (see .fresco-* rules in globals.css).
// Public-domain images from Wikimedia Commons (Uffizi originals).

const VENUS =
  "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0b/Sandro_Botticelli_-_La_nascita_di_Venere_-_Google_Art_Project_-_edited.jpg/1280px-Sandro_Botticelli_-_La_nascita_di_Venere_-_Google_Art_Project_-_edited.jpg";
const PRIMAVERA =
  "https://upload.wikimedia.org/wikipedia/commons/thumb/2/25/Sandro_Botticelli_-_La_Primavera_-_Google_Art_Project.jpg/1280px-Sandro_Botticelli_-_La_Primavera_-_Google_Art_Project.jpg";

export function Fresco() {
  return (
    <>
      <div className="fresco-stage" aria-hidden="true">
        <div
          className="fresco-layer fresco-a"
          style={{ backgroundImage: `url(${VENUS})` }}
        />
        <div
          className="fresco-layer fresco-b"
          style={{ backgroundImage: `url(${PRIMAVERA})` }}
        />
      </div>
      <div className="fresco-wash" aria-hidden="true" />
    </>
  );
}
