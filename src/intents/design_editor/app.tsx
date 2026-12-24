import { useEffect, useRef, useState } from "react";
import {
  Alert,
  Button,
  Rows,
  Select,
  Text,
  TextInput,
  Title,
} from "@canva/app-ui-kit";
import { requestExport, selection } from "@canva/design";
import { requestOpenExternalUrl } from "@canva/platform";
import {
  OnomarkError,
  searchTrademarks,
  type Envelope,
  type TrademarkResult,
  type Verdict,
} from "../../api";
import { S } from "../../strings";

const PANEL_URL = "https://onomark.com/developers/panel/";
const PRICING_URL = "https://onomark.com/developers/pricing/";
const REPORT_URL = "https://onomark.com/trademark-check/";
const KEY_STORAGE = "onomark_api_key";

const VERDICT_LABEL: Record<Verdict, string> = {
  conflict: S.verdictConflict,
  high_risk: S.verdictHighRisk,
  review: S.verdictReview,
  clear: S.verdictClear,
};

const VERDICT_TONE: Record<Verdict, "critical" | "warn" | "positive"> = {
  conflict: "critical",
  high_risk: "warn",
  review: "warn",
  clear: "positive",
};

function errorMessage(err: unknown): string {
  if (err instanceof OnomarkError) {
    if (err.code === "network_error") return S.errNetwork;
    if (err.status === 401 || err.code === "invalid_key" || err.code === "missing_or_invalid_api_key")
      return S.errInvalidKey;
    if (err.status === 402 || err.code === "insufficient_credits") return S.errCredits;
    if (err.status === 403 || err.code === "key_revoked") return S.errRevoked;
    if (err.status === 429 || err.code === "rate_limited") return S.errRate;
    if (err.status === 502 || err.code === "source_unavailable") return S.errSource;
    return err.message || S.errGeneric;
  }
  return S.errGeneric;
}

export const App = () => {
  const [apiKey, setApiKey] = useState("");
  const [name, setName] = useState("");
  const [registers, setRegisters] = useState("both");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<Envelope<TrademarkResult> | null>(null);
  const [exportUrl, setExportUrl] = useState("");

  // Selection events via the stable Selection API (selection.registerOnChange
  // in @canva/design). We deliberately do NOT use @canva/app-hooks: on npm it
  // only exists as a beta, and public apps cannot be released with preview APIs.
  const textEvent = useRef<any>(null);
  const richEvent = useRef<any>(null);
  const [imageSelected, setImageSelected] = useState(false);

  useEffect(() => {
    void selection.registerOnChange({
      scope: "plaintext",
      onChange: (event: any) => {
        textEvent.current = event;
      },
    });
    void selection.registerOnChange({
      scope: "richtext",
      onChange: (event: any) => {
        richEvent.current = event;
      },
    });
    void selection.registerOnChange({
      scope: "image",
      onChange: (event: any) => {
        setImageSelected(event.count > 0);
      },
    });
  }, []);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(KEY_STORAGE);
      if (saved) setApiKey(saved);
    } catch {
      /* storage unavailable: the key simply won't persist */
    }
  }, []);

  const saveKey = () => {
    try {
      window.localStorage.setItem(KEY_STORAGE, apiKey.trim());
    } catch {
      /* ignore */
    }
  };

  const clearKey = () => {
    setApiKey("");
    try {
      window.localStorage.removeItem(KEY_STORAGE);
    } catch {
      /* ignore */
    }
  };

  const useSelectedText = async () => {
    setError("");
    try {
      if (textEvent.current && textEvent.current.count > 0) {
        const draft: any = await textEvent.current.read();
        const text = (draft.contents || [])
          .map((c: any) => c.text || "")
          .join(" ")
          .trim();
        if (text) {
          setName(text.split("\n")[0]);
          return;
        }
      }
      if (richEvent.current && richEvent.current.count > 0) {
        const draft: any = await richEvent.current.read();
        const parts: string[] = [];
        for (const content of draft.contents || []) {
          for (const region of content.readTextRegions()) {
            if (region.text) parts.push(region.text);
          }
        }
        const text = parts.join(" ").trim();
        if (text) setName(text.split("\n")[0]);
      }
    } catch {
      setError(S.errGeneric);
    }
  };

  const runCheck = async () => {
    setError("");
    setResult(null);
    const key = apiKey.trim();
    const query = name.trim();
    if (!key) {
      setError(S.errNoKey);
      return;
    }
    if (query.length < 2) {
      setError(S.errShortName);
      return;
    }
    const countries: ("US" | "CA")[] =
      registers === "us" ? ["US"] : registers === "ca" ? ["CA"] : ["US", "CA"];
    setBusy(true);
    try {
      const envelope = await searchTrademarks(key, query, countries);
      setResult(envelope);
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  const exportDesign = async () => {
    setError("");
    try {
      const response: any = await requestExport({
        acceptedFileTypes: ["png"],
      });
      const first = Array.isArray(response?.result)
        ? response.result[0]
        : response?.result;
      if (first?.url) setExportUrl(first.url);
    } catch {
      setError(S.errGeneric);
    }
  };

  const open = (url: string) => {
    void requestOpenExternalUrl({ url });
  };

  return (
    <Rows spacing="2u">
      <Title size="medium">{S.title}</Title>
      <Text>{S.intro}</Text>

      <Text>{S.nameLabel}</Text>
      <TextInput
        value={name}
        onChange={setName}
        placeholder={S.namePlaceholder}
      />
      <Button variant="secondary" onClick={useSelectedText} stretch>
        {S.useSelectedText}
      </Button>
      {imageSelected && <Text>{S.selectedImageNote}</Text>}

      <Text>{S.registersLabel}</Text>
      <Select
        value={registers}
        onChange={setRegisters}
        options={[
          { value: "both", label: S.bothRegisters },
          { value: "us", label: S.usOnly },
          { value: "ca", label: S.caOnly },
        ]}
      />

      <Button variant="primary" onClick={runCheck} disabled={busy} stretch>
        {busy ? S.checking : S.check}
      </Button>
      <Text size="small">{S.costNote}</Text>

      {error && (
        <Alert tone="critical" onDismiss={() => setError("")}>
          {error}
        </Alert>
      )}

      {result && (
        <Rows spacing="1u">
          <Alert tone={VERDICT_TONE[result.data.verdict]}>
            {VERDICT_LABEL[result.data.verdict]} — “{result.data.query}”
          </Alert>
          <Text>{result.data.explanation}</Text>
          {result.data.matches.map((m, i) => (
            <Text key={i}>
              <b>{m.denominacion}</b> ({m.country}) · {S.owner}:{" "}
              {m.titular || "—"} · {S.status}: {m.estado_registro || "—"}
              {Array.isArray(m.clases) && m.clases.length > 0
                ? ` · ${S.classes} ${m.clases.join(", ")}`
                : ""}
              {m.similitud != null
                ? ` · ${S.similarity} ${Math.round(m.similitud * 100)}%`
                : ""}
            </Text>
          ))}
          {result.data.truncated && <Text size="small">{S.moreMatches}</Text>}
          <Text size="small">
            {S.creditsLine
              .replace("{charged}", String(result.credits_charged))
              .replace("{balance}", String(result.balance_after))}
          </Text>
          <Button variant="secondary" onClick={() => open(REPORT_URL)} stretch>
            {S.fullReport}
          </Button>
        </Rows>
      )}

      <Button variant="secondary" onClick={exportDesign} stretch>
        {S.exportDesign}
      </Button>
      {exportUrl && (
        <Button variant="tertiary" onClick={() => open(exportUrl)} stretch>
          {S.openExport}
        </Button>
      )}

      <Text>{S.keyLabel}</Text>
      {/* The App UI Kit TextInput has no password type (only text/search/tel/url),
          so the key field is a plain input, like in Canva's own examples. */}
      <TextInput
        value={apiKey}
        onChange={setApiKey}
        placeholder={S.keyPlaceholder}
      />
      <Button variant="secondary" onClick={saveKey} stretch>
        {S.saveKey}
      </Button>
      <Button variant="tertiary" onClick={clearKey} stretch>
        {S.clearKey}
      </Button>
      <Button variant="tertiary" onClick={() => open(PANEL_URL)} stretch>
        {S.getKey}
      </Button>
      <Text size="small">{S.keyHelp}</Text>
      <Text size="small">{S.notLegalAdvice}</Text>
    </Rows>
  );
};
