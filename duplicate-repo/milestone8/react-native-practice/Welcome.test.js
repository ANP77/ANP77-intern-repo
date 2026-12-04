import { render, screen } from "@testing-library/react-native";
import Welcome from "./Welcome";

test ('renders the welcome message', async () => {
    await render(<Welcome />);

    expect(screen.getByText("Welcome!")).toBeTruthy();
});