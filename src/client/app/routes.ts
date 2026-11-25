import { div, HashRouter, Router } from "solid-vanilla";
import { RayMarcher } from "./views/RayMarcher";

const router = __STATIC_DEMO__ ? new HashRouter(div()) : new Router(div());
router.addRoute("/", () => div().css("margin", "1rem").inner("select project"));
router.addRoute("/raymarch/:file", (params) => RayMarcher(params.file));

export { router };
