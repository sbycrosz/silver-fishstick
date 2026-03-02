import HomeScreen, { CustomText } from "../HomeScreen";

import { render } from "@testing-library/react-native";

const add = (x: number, y: number) => x + y;
describe("<HomeScreen />", () => {
  it("should renders Text correctly on HomeScreen", () => {
    const { getByText } = render(<HomeScreen />);
    getByText("Welcome!");
  });

  describe("add", () => {
    it("should add two number", () => {
      expect(add(1, 2)).toEqual(3);
    });
  });
});
