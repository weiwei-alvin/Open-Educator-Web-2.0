declare module "h5p-standalone" {
  type H5POptions = {
    h5pJsonPath: string;
    frameJs?: string;
    frameCss?: string;
    embedType?: "iframe" | "div";
  };
  const standalone: { H5P: new (element: HTMLElement, options: H5POptions) => unknown };
  export default standalone;
}
