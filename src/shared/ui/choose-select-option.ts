import { fireEvent, screen, within } from "@testing-library/react";

export function chooseSelectOption(
  label: string,
  optionName: string,
  root: typeof screen | ReturnType<typeof within> = screen
) {
  fireEvent.click(root.getByLabelText(label));
  fireEvent.click(screen.getByRole("option", { name: optionName }));
}
