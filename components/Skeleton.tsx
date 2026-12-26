/** Squelette affiché le temps que le contenu d'une route dynamique arrive : même tirage que PageHero. */
export function PageSkeleton() {
  return (
    <div aria-busy="true" aria-label="Chargement" className="print sous-entete">
      <div className="wrap flex min-h-[min(74vh,42rem)] animate-pulse flex-col justify-end gap-5 pb-16">
        <div className="h-14 w-3/5 max-w-[34rem] bg-white/10" />
        <div className="h-14 w-2/5 max-w-[24rem] bg-white/10" />
        <div className="mt-4 h-5 w-1/2 max-w-[28rem] bg-white/10" />
      </div>
    </div>
  );
}
