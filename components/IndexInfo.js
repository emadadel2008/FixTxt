import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Image from "next/image";
import instagramUseCaseImage from "../public/images/FixTxt_Instagram.png";
import notionUseCaseImage from "../public/images/FixTxt_Notion.png";
import FormatTextdirectionRToLIcon from "@mui/icons-material/FormatTextdirectionRToL";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import CreateIcon from "@mui/icons-material/Create";
import { brand, neonGradient } from "../styles/theme";

const STEPS = [
  { Icon: CreateIcon, label: "Paste or type your text" },
  {
    Icon: FormatTextdirectionRToLIcon,
    label: "Click the RTL or Auto-detect button",
  },
  { Icon: ContentCopyIcon, label: "Copy the result and use it anywhere" },
];

export default function IndexInfo() {
  return (
    <Box component="section" aria-label="About FixTxt">
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
          gap: 2.5,
          mb: 4,
        }}
      >
        <Paper
          elevation={0}
          sx={{
            border: "1px solid",
            borderColor: "divider",
            borderRadius: 2,
            p: 3,
          }}
        >
          <Typography variant="overline" color="primary.main">
            THE WHY
          </Typography>
          <Typography variant="h2" gutterBottom>
            Two languages. One flow.
          </Typography>
          <Typography
            variant="body1"
            color="text.secondary"
            sx={{ lineHeight: 1.8 }}
          >
            FixTxt is a web tool that corrects the text alignment in the proper
            flow of the language. Some apps do not support RTL languages like
            Arabic — when you mix LTR characters into Arabic text, words get
            misaligned and hard to read. FixTxt wraps each line with the correct
            Unicode directional markers to fix the display instantly, without
            adding them to blank lines.
          </Typography>
        </Paper>

        <Paper
          elevation={0}
          sx={{
            border: "1px solid",
            borderColor: "divider",
            borderRadius: 2,
            p: 3,
          }}
        >
          <Typography variant="overline" color="primary.main">
            THE HOW
          </Typography>
          <Typography variant="h2" gutterBottom>
            Three steps. That&apos;s it.
          </Typography>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 2 }}>
            {STEPS.map(({ Icon, label }, i) => (
              <Box
                key={i}
                sx={{ display: "flex", alignItems: "center", gap: 2 }}
              >
                <Box
                  sx={{
                    width: 36,
                    height: 36,
                    borderRadius: 1,
                    background: neonGradient,
                    p: "1px",
                    flexShrink: 0,
                  }}
                >
                  <Box
                    sx={{
                      height: "100%",
                      borderRadius: "11px",
                      bgcolor: "background.paper",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: brand.yellow,
                    }}
                  >
                    <Icon sx={{ fontSize: 18 }} />
                  </Box>
                </Box>
                <Typography variant="body1">{label}</Typography>
              </Box>
            ))}
          </Box>
        </Paper>
      </Box>

      <Box>
        <Typography variant="overline" color="primary.main">
          READY TO GO
        </Typography>
        <Typography variant="h2" gutterBottom>
          Make yourself understood.
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
          Works anywhere you need to paste correctly-aligned RTL text.
        </Typography>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
            alignItems: "start",
            gap: 2.5,
          }}
        >
          {[
            { label: "Instagram", img: instagramUseCaseImage },
            { label: "Notion", img: notionUseCaseImage },
          ].map(({ label, img }) => (
            <Paper
              key={label}
              elevation={0}
              sx={{
                border: "1px solid",
                borderColor: "divider",
                borderRadius: 2,
                overflow: "hidden",
              }}
            >
              <Typography
                variant="h5"
                component="h3"
                sx={{ p: 2, fontSize: "1rem" }}
              >
                {label}
              </Typography>
              <Box
                sx={{
                  overflow: "hidden",
                  borderTop: "1px solid",
                  borderColor: "divider",
                }}
              >
                <Image
                  src={img}
                  alt={`FixTxt ${label} example`}
                  sizes="(max-width: 900px) 100vw, 420px"
                  style={{ width: "100%", height: "auto", display: "block" }}
                />
              </Box>
            </Paper>
          ))}
        </Box>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
          Plus much more — Twitter/X, WhatsApp, Google Docs, and any app that
          does not natively support RTL.
        </Typography>
      </Box>
    </Box>
  );
}
