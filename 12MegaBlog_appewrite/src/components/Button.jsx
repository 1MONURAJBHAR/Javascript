import React from "react";

export default function Button({
  children,
  type = "button",
  bgColor = "bg-blue-600",
  textColor = "text-white",
  className = "",
  ...props
}) {
  return (
    <button className={`px-4 py-2 rounded-lg ${bgColor} ${textColor} ${className}`} {...props}>
        {children}
   </button>
  );
}
//{children} — this displays whatever you put inside the <Button> when using it (e.g., text or icon).


/**This Button component is a custom, reusable button that:
Lets you easily change its background color, text color, and style.
Accepts children (text or icons inside the button).
Works with any button type (submit, reset, etc.).
Passes down any other props like onClick. 


| Prop        | Meaning                                             | Default Value   |
| ----------- | --------------------------------------------------- | --------------- |
| `children`  | Content inside the button (like "Login" or an icon) | —               |
| `type`      | Type of button (`button`, `submit`, or `reset`)     | `"button"`      |
| `bgColor`   | Tailwind background color                           | `"bg-blue-600"` |
| `textColor` | Tailwind text color                                 | `"text-white"`  |
| `className` | Any extra custom classes                            | `""`            |
| `...props`  | Any other props like `onClick`, `disabled`, etc.    | —               |





  return (
    <button
      className={`px-4 py-2 rounded-lg ${bgColor} ${textColor} ${className} ${type}`}
      {...props}
    >
      {children}
    </button>
  );
}
🔹 Inside the return:
<button> → standard HTML button element.
className — applies Tailwind classes dynamically:
px-4 py-2 → padding inside button.
rounded-lg → rounded corners.
${bgColor} → background color (passed from prop).
${textColor} → text color (passed from prop).
${className} → adds any custom styles.
${type} ❌ → this is unnecessary here — type should be passed as a prop, not as a CSS class.




In Simple Terms
This component is like a universal button template.
You can reuse it anywhere like this:

<Button>Click Me</Button>

<Button bgColor="bg-green-600" onClick={handleSubmit}>
  Submit
</Button>

<Button type="submit" bgColor="bg-red-600" textColor="text-black">
  Delete
</Button>

Each one will have consistent padding and rounded corners — but with your chosen colors.


| Concept          | Description                                                      |
| ---------------- | ---------------------------------------------------------------- |
| **Purpose**      | Create a single button component usable throughout your app.     |
| **Customizable** | Change color, type, or extra styles with props.                  |
| **Children**     | Anything inside `<Button>...</Button>` is rendered as its label. |
| **Improvement**  | Use `type={type}` instead of adding it in the className string.  |

*/