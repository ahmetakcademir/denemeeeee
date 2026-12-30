// Original single-frame photography has a larger master than the campaign sheets.
const master = /^\/(?:polo|perfume|atelier\/(?:kum|kum-weave|sedir|sedir-stone|sedir-close|polo-weave|spikenard-close|spikenard-dawn|sovereign|yamac|mert))$/;
export function candidates(src:string) {
  if (!master.test(src)) {
    const width=/-v2-/.test(src)?614:/-(model|side|move|front|back)$/.test(src)?555:/^\/atelier\/(incir|koz|meltem|susen|gul|kemer|kav|ilmek|hilal|avlu)(-|$)/.test(src)?614:621;
    return src + "-480.webp 480w, " + src + ".webp " + width + "w";
  }
  return src+"-480.webp 480w, "+src+"-768.webp 768w, "+src+".webp "+(src.startsWith("/atelier/")?1100:1024)+"w";
}
