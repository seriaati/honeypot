export const EMOJI = "🍯";
export const CUSTOM_EMOJI_ID = "1450060724943720600";
export const CUSTOM_EMOJI = `<:honeypot:${CUSTOM_EMOJI_ID}>`;

export const HAS_MESSAGE_INTENT = process.env.HAS_MESSAGE_INTENT === "true" || process.env.HAS_MESSAGE_INTENT === "1";

export const TIMEOUT_ACTIONS = {
    "timeout-1h": { seconds: 60 * 60, duration: "1 hour" },
    "timeout-1d": { seconds: 24 * 60 * 60, duration: "1 day" },
    "timeout-1w": { seconds: 7 * 24 * 60 * 60, duration: "1 week" },
    // Discord rejects timeouts more than 28 days ahead, so leave a minute of slack for clock skew
    "timeout-28d": { seconds: 28 * 24 * 60 * 60 - 60, duration: "28 days" },
} as const;
export type TimeoutAction = keyof typeof TIMEOUT_ACTIONS;

export function isTimeoutAction(action: string): action is TimeoutAction {
    return Object.hasOwn(TIMEOUT_ACTIONS, action);
}
