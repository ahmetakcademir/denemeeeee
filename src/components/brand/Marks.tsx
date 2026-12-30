import identity from "@/data/identity.json";

export function Monogram() {
  return <svg viewBox="0 0 96 108" width="40" height="45" fill="currentColor" aria-hidden="true">
    <path d={identity.monogram}/>
  </svg>;
}

export function Wordmark() {
  return <svg viewBox="0 0 476 106" width="110" height="25" fill="currentColor" aria-hidden="true">
    <path fillRule="evenodd" d={identity.wordmark}/>
  </svg>;
}

export function Arrow({rotate=0}: {rotate?:number}) {
  return <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" style={{transform:"rotate("+rotate+"deg)"}}>
    <path d="M1 12h21m-7-5.5c1.6 2.6 4 4.4 7 5.5-3 1.1-5.4 2.9-7 5.5" stroke="currentColor" strokeWidth="1.35"/>
  </svg>;
}

export function DetailIcon({type}:{type:"perfume"|"polo"}) {
  return <svg aria-hidden="true" width="22" height="22" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round">
    {type==="perfume" ?
      <path d="M10 3h8l-1 4h-6zM12 7v3l-5 4v10h14V14l-5-4V7M7 15h14M14 16.8l2 2.7-2 2.7-2-2.7z"/> :
      <path d="m14 2 11 6-11 6L3 8zM3 13l11 6 11-6M3 18l11 6 11-6M9 5l11 6M9 11l11-6"/>}
  </svg>;
}
