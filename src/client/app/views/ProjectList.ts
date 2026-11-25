import { fragment, h, vbox, div } from "solid-vanilla";
import { fetchJson } from "../../../common/interface";
import { ClickLink, Header } from "./components";
import { router } from "../routes";
import { projectFileNames } from "../project-modules";

export const ProjectList = () =>
  vbox()
    .css("border-right", "1px solid gray")
    .css("min-height", "100vh")
    .inner(
      div()
        .css("border-bottom", "1px solid gray")
        .inner(Header().css("text-align", "center").inner("Projects")),
      vbox()
        .css("padding", ".25rem")
        .do(async (node) => {
          const files: string[] = __STATIC_DEMO__
            ? projectFileNames
            : await fetchJson("listProjects");
          node.inner(
            ...files.map((file) =>
              ClickLink()
                .on("click", () => router.navigate(`/raymarch/${file}`))
                .inner(file),
            ),
          );
        }),
    );
