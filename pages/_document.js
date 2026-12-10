import Document, { Html, Head, Main, NextScript } from "next/document";
import createEmotionServer from "@emotion/server/create-instance";
import theme from "../styles/theme";
import createEmotionCache from "../styles/createEmotionCache";

export default class MyDocument extends Document {
  render() {
    const assetPrefix = (this.props.__NEXT_DATA__.assetPrefix || "").replace(
      /\/$/,
      "",
    );
    return (
      <Html lang="en">
        <Head>
          <meta name="theme-color" content={theme.palette.background.default} />
          <link
            rel="icon"
            type="image/svg+xml"
            href={`${assetPrefix}/favicon.svg`}
          />
          <link
            rel="apple-touch-icon"
            sizes="180x180"
            href={`${assetPrefix}/apple-touch-icon.png`}
          />
          <link rel="manifest" href={`${assetPrefix}/site.webmanifest`} />
          <meta
            name="msapplication-TileColor"
            content={theme.palette.background.default}
          />
          {this.props.emotionStyleTags}
        </Head>
        <body>
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}

MyDocument.getInitialProps = async (ctx) => {
  const originalRenderPage = ctx.renderPage;

  const cache = createEmotionCache();
  const { extractCriticalToChunks } = createEmotionServer(cache);

  ctx.renderPage = () =>
    originalRenderPage({
      enhanceApp: (App) =>
        function EnhanceApp(props) {
          return <App emotionCache={cache} {...props} />;
        },
    });

  const initialProps = await Document.getInitialProps(ctx);
  const emotionStyles = extractCriticalToChunks(initialProps.html);
  const emotionStyleTags = emotionStyles.styles.map((style) => (
    <style
      data-emotion={`${style.key} ${style.ids.join(" ")}`}
      key={style.key}
      dangerouslySetInnerHTML={{ __html: style.css }}
    />
  ));

  return {
    ...initialProps,
    emotionStyleTags,
  };
};
