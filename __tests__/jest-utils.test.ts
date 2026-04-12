import { describe, expect, it } from "@jest/globals";
import { State } from "react-native-gesture-handler";
import {
  fireGestureHandler,
  getByGestureTestId,
} from "react-native-gesture-handler/jest-utils";

describe("react-native-gesture-handler/jest-utils", () => {
  it("can be imported", () => {
    expect(fireGestureHandler).toBeDefined();
    expect(getByGestureTestId).toBeDefined();
  });
});
