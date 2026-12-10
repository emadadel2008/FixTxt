import { useState, useMemo } from "react";
import Tooltip from "@mui/material/Tooltip";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import Snackbar from "@mui/material/Snackbar";
import Switch from "@mui/material/Switch";
import FormControlLabel from "@mui/material/FormControlLabel";
import Checkbox from "@mui/material/Checkbox";
import Typography from "@mui/material/Typography";
import Chip from "@mui/material/Chip";
import Grid from "@mui/material/Grid";
import {
  FormatTextdirectionRToL as RTLIcon,
  FormatTextdirectionLToR as LTRIcon,
  FormatClear as FormatClearIcon,
  ContentCopy as ContentCopyIcon,
  DeleteForever as ClearAllIcon,
  AutoFixHigh as AutoDetectIcon,
  ViewColumn as SplitViewIcon,
  TableRows as LineModeIcon,
} from "@mui/icons-material";
import { alpha, styled } from "@mui/material/styles";
import { clearFormatting, detectDirection, wrapLine } from "../utils/string";

const TextArea = styled("textarea")(({ theme }) => ({
  width: "100%",
  border: 0,
  padding: theme.spacing(2),
  resize: "none",
  fontSize: "16px",
  lineHeight: 1.9,
  fontFamily: "inherit",
  color: theme.palette.text.primary,
  backgroundColor: "transparent",
  boxSizing: "border-box",
  "&::placeholder": { color: theme.palette.text.secondary, opacity: 0.7 },
  "&:focus-visible": {
    outline: `2px solid ${alpha(theme.palette.primary.main, 0.65)}`,
    outlineOffset: -2,
    borderRadius: theme.shape.borderRadius,
  },
}));

const EditorButton = styled(IconButton)(({ theme }) => ({
  width: 40,
  height: 40,
  border: `1px solid ${theme.palette.divider}`,
  borderRadius: 10,
  color: theme.palette.text.secondary,
  "&:hover": {
    backgroundColor: alpha(theme.palette.primary.main, 0.1),
    borderColor: theme.palette.primary.main,
    color: theme.palette.primary.main,
  },
  "&.Mui-focusVisible": {
    outline: `2px solid ${theme.palette.primary.main}`,
    outlineOffset: 3,
  },
}));

function applyFix(text, direction, lineSet) {
  return text
    .split("\n")
    .map((line, i) => {
      if (lineSet !== null && !lineSet.has(i)) return line;
      const clean = clearFormatting(line);
      if (direction === "rtl" || direction === "ltr")
        return wrapLine(clean, direction);
      return clean;
    })
    .join("\n");
}

function LineList({
  lines,
  selectedLines,
  onToggle,
  highlightChanged,
  referenceLines,
}) {
  return (
    <Box sx={{ p: 1, minHeight: 220, maxHeight: 320, overflowY: "auto" }}>
      {lines.map((line, i) => {
        const selected = selectedLines ? selectedLines.has(i) : false;
        const changed =
          highlightChanged && referenceLines && line !== referenceLines[i];
        return (
          <Box
            key={i}
            onClick={() => onToggle && onToggle(i)}
            sx={{
              display: "flex",
              alignItems: "flex-start",
              gap: 0.5,
              px: 0.5,
              py: 0.1,
              borderRadius: 0.5,
              cursor: onToggle ? "pointer" : "default",
              bgcolor: (theme) =>
                changed
                  ? alpha(theme.palette.success.main, 0.12)
                  : selected
                    ? alpha(theme.palette.primary.main, 0.12)
                    : "transparent",
              "&:hover": onToggle ? { bgcolor: "action.hover" } : {},
            }}
          >
            {onToggle && (
              <Checkbox
                size="small"
                checked={selected}
                slotProps={{ input: { "aria-label": `Select line ${i + 1}` } }}
                onChange={() => onToggle(i)}
                onClick={(e) => e.stopPropagation()}
                sx={{ p: 0.25, flexShrink: 0 }}
              />
            )}
            <Typography
              variant="body2"
              component="div"
              sx={{
                fontFamily: "monospace",
                whiteSpace: "pre-wrap",
                flex: 1,
                py: 0.3,
                lineHeight: 1.7,
              }}
            >
              {line || "\u00A0"}
            </Typography>
          </Box>
        );
      })}
    </Box>
  );
}

export default function Editor() {
  const [text, setText] = useState("");
  const [splitView, setSplitView] = useState(false);
  const [lineMode, setLineMode] = useState(false);
  const [autoFixOnPaste, setAutoFixOnPaste] = useState(false);
  const [selectedLines, setSelectedLines] = useState(new Set());
  const [activeTransform, setActiveTransform] = useState(null);
  const [notification, setNotification] = useState({
    open: false,
    message: "",
  });

  const notify = (msg) => setNotification({ open: true, message: msg });
  const inputLines = text.split("\n");

  const outputText = useMemo(() => {
    if (!activeTransform) return text;
    const lineSel = lineMode && selectedLines.size > 0 ? selectedLines : null;
    const dir =
      activeTransform === "auto" ? detectDirection(text) : activeTransform;
    return applyFix(text, dir, lineSel);
  }, [text, activeTransform, selectedLines, lineMode]);

  const outputLines = outputText.split("\n");

  const resolvedLabel =
    activeTransform === "auto"
      ? `AUTO → ${detectDirection(text).toUpperCase()}`
      : activeTransform?.toUpperCase();

  const handleApply = (direction) => {
    if (!text) return;
    if (splitView) {
      setActiveTransform(direction);
    } else {
      const lineSet = lineMode && selectedLines.size > 0 ? selectedLines : null;
      const dir = direction === "auto" ? detectDirection(text) : direction;
      setText(applyFix(text, dir, lineSet));
      if (lineSet) setSelectedLines(new Set());
    }
  };

  const handleClearFormatting = () => {
    if (!text) return;
    setText(clearFormatting(text));
    setActiveTransform(null);
  };

  const handleClearAll = () => {
    setText("");
    setActiveTransform(null);
    setSelectedLines(new Set());
  };

  const handleCopy = async () => {
    const value = splitView ? outputText : text;
    if (!value) {
      notify("Nothing to copy");
      return;
    }
    try {
      await navigator.clipboard.writeText(value);
      notify("Copied to clipboard");
    } catch {
      notify("Couldn't copy — select the text and copy it manually");
    }
  };

  const handlePaste = (e) => {
    if (!autoFixOnPaste) return;
    e.preventDefault();
    const pasted = e.clipboardData.getData("text");
    const dir = detectDirection(pasted);
    setText(applyFix(pasted, dir, null));
    setActiveTransform(dir);
    notify(`Auto-fixed as ${dir.toUpperCase()}`);
  };

  const toggleLine = (i) => {
    setSelectedLines((prev) => {
      const next = new Set(prev);
      next.has(i) ? next.delete(i) : next.add(i);
      return next;
    });
  };

  return (
    <Box sx={{ p: { xs: 1.5, sm: 2.5 } }}>
      {/* ── Toolbar ── */}
      <Stack
        direction="row"
        sx={{
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 1,
          mb: 2,
        }}
      >
        {/* Transform buttons */}
        <Stack
          direction="row"
          spacing={1}
          useFlexGap
          sx={{ flexShrink: 0, flexWrap: "wrap" }}
        >
          <Tooltip title="Fix as RTL">
            <EditorButton
              onClick={() => handleApply("rtl")}
              aria-label="fix-rtl"
            >
              <RTLIcon />
            </EditorButton>
          </Tooltip>
          <Tooltip title="Fix as LTR">
            <EditorButton
              onClick={() => handleApply("ltr")}
              aria-label="fix-ltr"
            >
              <LTRIcon />
            </EditorButton>
          </Tooltip>
          <Tooltip title="Auto-detect direction">
            <EditorButton
              onClick={() => handleApply("auto")}
              aria-label="auto-detect"
            >
              <AutoDetectIcon />
            </EditorButton>
          </Tooltip>
          <Tooltip title="Clear formatting">
            <EditorButton
              onClick={handleClearFormatting}
              aria-label="clear-formatting"
            >
              <FormatClearIcon />
            </EditorButton>
          </Tooltip>
          <Tooltip title="Clear all text">
            <EditorButton onClick={handleClearAll} aria-label="clear-all">
              <ClearAllIcon />
            </EditorButton>
          </Tooltip>
        </Stack>

        {/* View options */}
        <Stack
          direction="row"
          spacing={1}
          useFlexGap
          sx={{
            alignItems: "center",
            flexWrap: "wrap",
            width: { xs: "100%", md: "auto" },
          }}
        >
          <FormControlLabel
            control={
              <Switch
                size="small"
                checked={autoFixOnPaste}
                onChange={(e) => setAutoFixOnPaste(e.target.checked)}
              />
            }
            label={<Typography variant="caption">Auto-fix on paste</Typography>}
            sx={{ m: 0, whiteSpace: "nowrap", flexShrink: 0 }}
          />
          <Stack direction="row" spacing={1} sx={{ ml: "auto" }}>
            <Tooltip title={splitView ? "Single view" : "Split view"}>
              <EditorButton
                onClick={() => setSplitView((v) => !v)}
                aria-label="split-view"
                aria-pressed={splitView}
                sx={{
                  color: splitView ? "primary.main" : "inherit",
                  borderColor: splitView ? "primary.main" : "divider",
                }}
              >
                <SplitViewIcon />
              </EditorButton>
            </Tooltip>
            <Tooltip
              title={lineMode ? "Exit line selection" : "Line selection mode"}
            >
              <EditorButton
                onClick={() => {
                  setLineMode((v) => !v);
                  setSelectedLines(new Set());
                }}
                aria-label="line-mode"
                aria-pressed={lineMode}
                sx={{
                  color: lineMode ? "primary.main" : "inherit",
                  borderColor: lineMode ? "primary.main" : "divider",
                }}
              >
                <LineModeIcon />
              </EditorButton>
            </Tooltip>
            <Tooltip title="Copy to clipboard">
              <EditorButton onClick={handleCopy} aria-label="copy">
                <ContentCopyIcon />
              </EditorButton>
            </Tooltip>
          </Stack>
        </Stack>
      </Stack>

      {/* ── Line selection bar ── */}
      {lineMode && (
        <Stack
          direction="row"
          spacing={1}
          useFlexGap
          sx={{ flexWrap: "wrap", alignItems: "center", mb: 1 }}
        >
          <Typography variant="caption" color="text.secondary">
            {selectedLines.size}/{inputLines.length} selected
          </Typography>
          <Chip
            size="small"
            label="All"
            variant="outlined"
            onClick={() =>
              setSelectedLines(new Set(inputLines.map((_, i) => i)))
            }
          />
          <Chip
            size="small"
            label="None"
            variant="outlined"
            onClick={() => setSelectedLines(new Set())}
          />
          {selectedLines.size === 0 && (
            <Typography
              variant="caption"
              color="text.secondary"
              sx={{ fontStyle: "italic" }}
            >
              No selection = all lines
            </Typography>
          )}
        </Stack>
      )}

      {/* ── Content area ── */}
      <Box sx={{ borderTop: "1px solid", borderColor: "divider", pt: 1 }}>
        {splitView ? (
          <Grid container spacing={0}>
            {/* Left: input */}
            <Grid
              size={{ xs: 12, md: 6 }}
              sx={{
                borderRight: { md: "1px solid" },
                borderBottom: { xs: "1px solid", md: 0 },
                borderColor: "divider",
              }}
            >
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{ display: "block", px: 1, pt: 0.5 }}
              >
                Input
              </Typography>
              {lineMode ? (
                <LineList
                  lines={inputLines}
                  selectedLines={selectedLines}
                  onToggle={toggleLine}
                />
              ) : (
                <TextArea
                  rows={10}
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  onPaste={handlePaste}
                  placeholder="Write your text here..."
                  aria-label="Text to fix"
                />
              )}
            </Grid>

            {/* Right: output */}
            <Grid size={{ xs: 12, md: 6 }} sx={{ bgcolor: "action.hover" }}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 0.5,
                  px: 1,
                  pt: 0.5,
                }}
              >
                <Typography variant="caption" color="text.secondary">
                  Output
                </Typography>
                {activeTransform && (
                  <Chip
                    size="small"
                    label={resolvedLabel}
                    color="primary"
                    sx={{ height: 16, fontSize: "0.65rem" }}
                  />
                )}
              </Box>
              {lineMode ? (
                <LineList
                  lines={outputLines}
                  highlightChanged={true}
                  referenceLines={inputLines}
                />
              ) : (
                <TextArea
                  rows={10}
                  value={outputText}
                  readOnly
                  aria-label="Fixed text"
                  style={{ backgroundColor: "transparent" }}
                />
              )}
            </Grid>
          </Grid>
        ) : lineMode ? (
          <LineList
            lines={inputLines}
            selectedLines={selectedLines}
            onToggle={toggleLine}
          />
        ) : (
          <TextArea
            rows={10}
            value={text}
            onChange={(e) => setText(e.target.value)}
            onPaste={handlePaste}
            placeholder="Write your text here..."
            aria-label="Text to fix"
          />
        )}
      </Box>

      <Snackbar
        open={notification.open}
        autoHideDuration={2000}
        onClose={() => setNotification((n) => ({ ...n, open: false }))}
        message={notification.message}
        anchorOrigin={{ horizontal: "center", vertical: "top" }}
      />
    </Box>
  );
}
