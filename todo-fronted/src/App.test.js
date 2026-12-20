
import { render, screen, act } from "@testing-library/react";
import { Provider } from "react-redux";
import axios from "axios";
import App from "./App";
import store from "./redux/store";

jest.mock("axios");

test("renders the Todo application", async () => {
  axios.get.mockResolvedValue({ data: [] });


  await act(async () => {
    render(
      <Provider store={store}>
        <App />
      </Provider>
    );
  });

  expect(
    screen.getByRole("heading", { name: /todo app/i })
  ).toBeInTheDocument();

  expect(
    screen.getByRole("button", { name: /add todo/i })
  ).toBeInTheDocument();

  // Wait for the asynchronous API request and Redux update.
  expect(
    await screen.findByRole("heading", {
      name: /sorry! no todos found/i,
    })
  ).toBeInTheDocument();
});
