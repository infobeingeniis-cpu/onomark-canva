import { prepareDesignEditor } from "@canva/intents/design";
import designEditor from "./intents/design_editor";

// Register the Design Editor intent synchronously, as soon as the app loads,
// and only once (Canva's rule for intents). Rendering happens later, inside
// the intent's render method.
prepareDesignEditor(designEditor);
