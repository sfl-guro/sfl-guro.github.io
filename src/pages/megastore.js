import { mountMegastore, unmountMegastore } from "../megastore.js";

export function mount(root) {
  mountMegastore(root);
}

export function unmount() {
  unmountMegastore();
}
