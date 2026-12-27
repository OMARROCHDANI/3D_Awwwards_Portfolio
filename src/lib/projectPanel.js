// Opens the slide-in project panel from anywhere, optionally with a package selected.
export const openProjectPanel = (project) => {
  if (project) {
    window.dispatchEvent(
      new CustomEvent("choose-project", { detail: project }),
    );
  }
  window.dispatchEvent(new CustomEvent("open-project-panel"));
};
