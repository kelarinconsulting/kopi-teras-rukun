declare module "vanta/dist/vanta.waves.min" {
  import type { Object3D } from "three";
  const WAVES: (
    options: Record<string, unknown> & {
      el: HTMLElement;
      THREE: typeof import("three");
    },
  ) => { destroy: () => void } & Object3D;
  export default WAVES;
}
