import { renderToString } from "react-dom/server";
import { ServerStyleSheet } from "styled-components";
import App from "./App";
import { AssetBase } from "./shared/assetBase";

export function render(base: string) {
  const sheet = new ServerStyleSheet();
  try {
    const markup = renderToString(sheet.collectStyles(
      <AssetBase.Provider value={base}><App /></AssetBase.Provider>,
    ));
    return { markup, styles: sheet.getStyleTags() };
  } finally {
    sheet.seal();
  }
}
