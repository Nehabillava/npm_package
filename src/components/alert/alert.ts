import "../button/button";
import "../icon/icon";
import "./alert.css";

export type AlertType = "Default" | "Success" | "Warning" | "Error";

export interface AlertProps {
  type?: AlertType;
  title?: string;
  description?: string;
  showDescription?: boolean;
  showLeadingIcon?: boolean;
  leadingIcon?: Node | null;
  showPrimaryButton?: boolean;
  showSecondaryButton?: boolean;
  showClose?: boolean;
  className?: string;
}

const CheckSquareIcon = (): HTMLElement => {
  const icon = document.createElement("cg-icon");
  icon.setAttribute("name", "check-square");
  icon.setAttribute("size", "24x24");
  return icon;
};

const CloseIcon = (): HTMLElement => {
  const icon = document.createElement("cg-icon");
  icon.setAttribute("name", "x");
  icon.setAttribute("size", "16x16");
  return icon;
};

export const Alert = ({
  type = "Default",
  title = "Item added successfully",
  description = "This is an alert with icon, title and description.",
  showDescription = true,
  showLeadingIcon = true,
  leadingIcon = null,
  showPrimaryButton = true,
  showSecondaryButton = true,
  showClose = true,
  className = "",
}: AlertProps = {}): HTMLDivElement => {
  const typeClass = `cg-alert--${type.toLowerCase()}`;

  // Alert container
  const alert = document.createElement("div");

  alert.className = `cg-alert ${typeClass} ${className}`.trim();
  alert.setAttribute("role", "alert");

  // Inner container
  const inner = document.createElement("div");
  inner.className = "cg-alert__inner";

  // Content container
  const content = document.createElement("div");
  content.className = "cg-alert__content";

  // Leading icon
  if (showLeadingIcon) {
    const icon = document.createElement("span");
    icon.className = "cg-alert__icon";

    if (leadingIcon instanceof Node) {
      icon.appendChild(leadingIcon);
    } else {
      icon.appendChild(CheckSquareIcon());
    }

    content.appendChild(icon);
  }

  // Text container
  const text = document.createElement("div");
  text.className = "cg-alert__text";

  const heading = document.createElement("p");
  heading.className = "cg-alert__title";
  heading.textContent = title;

  text.appendChild(heading);

  if (showDescription) {
    const descriptionText = document.createElement("p");

    descriptionText.className = "cg-alert__description";
    descriptionText.textContent = description;

    text.appendChild(descriptionText);
  }

  content.appendChild(text);

  // Actions container
  const actions = document.createElement("div");
  actions.className = "cg-alert__actions";

  // Primary button - Existing CocoGrid Button component
  if (showPrimaryButton) {
    const primaryButton = document.createElement("cg-button");

    primaryButton.setAttribute("variant", "primary");
    primaryButton.setAttribute("size", "md");
    primaryButton.textContent = "Button";

    actions.appendChild(primaryButton);
  }

  // Secondary button - Existing CocoGrid Button component
  if (showSecondaryButton) {
    const secondaryButton = document.createElement("cg-button");

    secondaryButton.setAttribute("variant", "ghost");
    secondaryButton.setAttribute("size", "md");
    secondaryButton.textContent = "Button";

    actions.appendChild(secondaryButton);
  }

  // Close button - Native HTML button
  if (showClose) {
    const closeButton = document.createElement("button");

    closeButton.type = "button";
    closeButton.className = "cg-alert__close";
    closeButton.setAttribute("aria-label", "Close");

    closeButton.appendChild(CloseIcon());

    closeButton.addEventListener("click", () => {
      alert.remove();
    });

    actions.appendChild(closeButton);
  }

  // Assemble component
  inner.append(content, actions);

  const accent = document.createElement("span");
  accent.className = "cg-alert__accent";

  alert.append(inner, accent);

  return alert;
};

export default Alert;
