// Type guards for runtime type checking of extension messages
import type { ExtensionMessage } from "./messages";

export function isExtensionMessage(
  message: unknown,
): message is ExtensionMessage {
  return (
    typeof message === "object" &&
    message !== null &&
    "type" in message &&
    typeof (message as Record<string, unknown>).type === "string"
  );
}
