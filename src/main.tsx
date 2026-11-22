import { getUiMode } from "./uiMode";

// Each UI is a separate chunk so its global stylesheets never collide.
if (getUiMode() === "classic") {
  import("./legacy/main");
} else {
  import("./mainModern");
}
