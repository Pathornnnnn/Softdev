type LogFn = (message?: any, ...optionalParams: any[]) => void;

const prefix = "[softdev]";

function formatMsg(msg: any) {
  if (typeof msg === "object") {
    try {
      return JSON.stringify(msg);
    } catch {
      return String(msg);
    }
  }
  return String(msg);
}

export const log = {
  info: ((message?: any, ...params: any[]) =>
    // eslint-disable-next-line no-console
    console.info(`${prefix} INFO: ${formatMsg(message)}`, ...params)) as LogFn,
  warn: ((message?: any, ...params: any[]) =>
    // eslint-disable-next-line no-console
    console.warn(`${prefix} WARN: ${formatMsg(message)}`, ...params)) as LogFn,
  error: ((message?: any, ...params: any[]) =>
    // eslint-disable-next-line no-console
    console.error(
      `${prefix} ERROR: ${formatMsg(message)}`,
      ...params
    )) as LogFn,
  debug: ((message?: any, ...params: any[]) =>
    // eslint-disable-next-line no-console
    console.debug(
      `${prefix} DEBUG: ${formatMsg(message)}`,
      ...params
    )) as LogFn,
};
