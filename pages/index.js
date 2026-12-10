import Head from "next/head";
import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import { alpha } from "@mui/material/styles";
import Editor from "../components/Editor";
import IndexInfo from "../components/IndexInfo";
import { brand, neonGradient } from "../styles/theme";
import "../utils/string";

export default function Home() {
  return (
    <Box sx={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Head>
        <title>FixTxt — Clean text, correct direction | Emad Cloud</title>
        <meta
          name="title"
          content="FixTxt — Clean text, correct direction | Emad Cloud"
        />
        <meta
          name="description"
          content="Clean up formatting and asterisks, and fix mixed Arabic and English text with FixTxt by Emad Cloud."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://fixtxt.co/" />
        <meta
          property="og:title"
          content="FixTxt — Clean text, correct direction | Emad Cloud"
        />
        <meta
          property="og:description"
          content="Fix your Right-to-Left (RTL) text when you mix it with Left-to-Right (LTR) text."
        />
        <meta
          property="og:image"
          content="https://fixtxt.co/og_image.png?v=12072022_2217"
        />
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content="https://fixtxt.co/" />
        <meta
          property="twitter:title"
          content="FixTxt — Clean text, correct direction | Emad Cloud"
        />
        <meta
          property="twitter:description"
          content="Fix your Right-to-Left (RTL) text when you mix it with Left-to-Right (LTR) text."
        />
        <meta
          property="twitter:image"
          content="https://fixtxt.co/og_image.png?v=12072022_2217"
        />
      </Head>

      <Box
        component="header"
        sx={{ borderBottom: "1px solid", borderColor: "divider" }}
      >
        <Container
          maxWidth="md"
          sx={{
            py: 2,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 2,
          }}
        >
          <Typography
            variant="overline"
            sx={{ color: "primary.main", lineHeight: 1.5 }}
          >
            EMAD CLOUD
            <Box
              component="span"
              sx={{ color: "text.secondary", ml: 1.5, fontWeight: 400 }}
            >
              / FIXTXT
            </Box>
          </Typography>
          <Box
            component="a"
            href="#editor"
            sx={{
              color: "text.secondary",
              fontSize: "0.875rem",
              textDecoration: "none",
              "&:hover": { color: "primary.main" },
            }}
          >
            Open editor &rarr;
          </Box>
        </Container>
      </Box>

      <Box
        sx={{
          background: `radial-gradient(ellipse at 0% 0%, ${alpha(brand.red, 0.14)}, transparent 55%), radial-gradient(ellipse at 100% 80%, ${alpha(brand.purple, 0.16)}, transparent 55%)`,
          pt: { xs: 4, md: 6 },
          pb: { xs: 4, md: 5 },
          position: "relative",
          overflow: "hidden",
          "&::before": {
            content: '""',
            position: "absolute",
            inset: 0,
            backgroundImage: `radial-gradient(${alpha(brand.muted, 0.14)} 1px, transparent 1px)`,
            backgroundSize: "24px 24px",
            maskImage: "linear-gradient(to left, black, transparent 65%)",
          },
        }}
      >
        <Container maxWidth="md" sx={{ position: "relative" }}>
          <Box
            sx={{
              display: "inline-block",
              px: 1.5,
              py: 0.4,
              mb: 2,
              bgcolor: "primary.main",
              color: "primary.contrastText",
              borderRadius: 1,
            }}
          >
            <Typography
              variant="overline"
              sx={{ fontSize: "0.65rem", lineHeight: 1.8 }}
            >
              CLEAN TEXT. CLEAR IDEAS.
            </Typography>
          </Box>
          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: "4rem", md: "5.5rem" },
              mb: 2,
            }}
          >
            Fix
            <Box component="span" sx={{ color: "primary.main" }}>
              Txt
            </Box>
          </Typography>
          <Typography
            sx={{
              fontSize: { xs: "1.2rem", md: "1.5rem" },
              fontWeight: 500,
              mb: 1,
            }}
          >
            Your words. The right direction.
          </Typography>
          <Typography
            variant="subtitle1"
            sx={{
              color: "text.secondary",
              fontSize: "1rem",
              maxWidth: 570,
            }}
          >
            Give mixed Arabic and English text a clean start. Fix its direction,
            remove formatting and asterisks, then copy it anywhere.
          </Typography>
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mt: 2.5 }}>
            {["RTL + LTR", "No sign-up", "Right in your browser"].map(
              (label) => (
                <Chip
                  key={label}
                  size="small"
                  label={label}
                  variant="outlined"
                  sx={{ color: "text.secondary", borderColor: "divider" }}
                />
              ),
            )}
          </Box>
        </Container>
      </Box>

      <Container maxWidth="md" component="main" sx={{ pb: 6, flex: 1 }}>
        <Box
          id="editor"
          component="section"
          aria-label="Text editor"
          sx={{
            background: neonGradient,
            borderRadius: "24px",
            p: "1px",
            boxShadow: `-10px 0 40px ${alpha(brand.red, 0.08)}, 10px 10px 40px ${alpha(brand.blue, 0.1)}`,
            overflow: "hidden",
            mb: 6,
            scrollMarginTop: 24,
          }}
        >
          <Box
            sx={{
              bgcolor: "background.paper",
              borderRadius: "23px",
              overflow: "hidden",
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1.5,
                px: { xs: 2, sm: 3 },
                py: 1.5,
                borderBottom: "1px solid",
                borderColor: "divider",
              }}
            >
              <Box aria-hidden="true" sx={{ display: "flex", gap: 0.75 }}>
                {[brand.red, brand.purple, brand.blue].map((color) => (
                  <Box
                    key={color}
                    sx={{
                      width: 7,
                      height: 7,
                      borderRadius: "50%",
                      bgcolor: color,
                    }}
                  />
                ))}
              </Box>
              <Typography
                variant="overline"
                sx={{ color: "text.secondary", fontSize: "0.65rem" }}
              >
                YOUR TEXT, IN FOCUS
              </Typography>
            </Box>
            <Editor />
          </Box>
        </Box>

        <IndexInfo />
      </Container>

      <Box
        component="footer"
        sx={{
          borderTop: "1px solid",
          borderColor: "divider",
          bgcolor: "background.default",
          py: 3,
          textAlign: "center",
        }}
      >
        <Container maxWidth="md">
          <Typography variant="body2" color="text.secondary">
            An Emad Cloud tool by{" "}
            <Box
              component="a"
              href="https://github.com/emadadel2008"
              target="_blank"
              rel="noopener noreferrer"
              sx={{
                color: "primary.main",
                textDecoration: "none",
                fontWeight: 600,
                "&:hover": { textDecoration: "underline" },
              }}
            >
              emadadel2008
            </Box>
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            Based on{" "}
            <Box
              component="a"
              href="https://github.com/alotaiba/FixTxt"
              target="_blank"
              rel="noopener noreferrer"
              sx={{
                color: "primary.main",
                textDecoration: "none",
                "&:hover": { textDecoration: "underline" },
              }}
            >
              FixTxt
            </Box>{" "}
            by Abdulrahman Saleh Khamis
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            &copy; {new Date().getFullYear()}
          </Typography>
        </Container>
      </Box>
    </Box>
  );
}
