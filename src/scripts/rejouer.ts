/** Au survol (souris uniquement), rejoue les animations contenues dans `scene`. */
export function rejouerAuSurvol(zone: Element, scene: Element | null, pret: () => boolean = () => true) {
  zone.addEventListener('pointerenter', (e) => {
    if ((e as PointerEvent).pointerType !== 'mouse' || !scene || !pret()) return;
    scene.getAnimations({ subtree: true }).forEach((a) => {
      a.cancel();
      a.play();
    });
  });
}
