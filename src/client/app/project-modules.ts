/// <reference types="vite/client" />

type ProjectModule = { main?: Shape3 };
type ProjectLoader = () => Promise<ProjectModule>;

const projectModules = import.meta.glob("../../../projects/*") as Record<
  string,
  ProjectLoader
>;

const fileName = (modulePath: string) =>
  modulePath.slice(modulePath.lastIndexOf("/") + 1);

const modulesByName = new Map<string, ProjectLoader>(
  Object.entries(projectModules).map(
    ([modulePath, load]) => [fileName(modulePath), load] as const,
  ),
);

export const projectFileNames = [...modulesByName.keys()].sort();

export const loadProject = (file: string) => modulesByName.get(file);
