import { fibonacci } from "./my-custom-module/fibonacci";

const hello = (): string => {
  return "world!";
};

export { fibonacci, hello };
export type { MathFunction } from "./typings";
