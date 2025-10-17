/**It creates a reusable, styled <input> field that can also show a label above it.
You can control:
--> Input type (text, email, password, etc.)
--> Extra CSS (via className)
--> Label text
--> Use ref for direct access (useful in forms) */

import React, { useId } from "react";
/**You import React and the useId hook.
  useId() automatically creates a unique ID for each input (useful when you have multiple inputs on one page). */

const Input = React.forwardRef(function Input({ label, type = "text", className = "", ...props }, ref )  //"Object" and "ref" are passed as "parameters" in this input function
 {
   const id = useId(); // creates a unique ID for each input
   return (
     <div className="w-full">
       {label && (
         <label className="inline-block mb-1 pl-1" htmlFor={id}>
           {label}
         </label>
       )}
       <input
         type={type}
         className={`px-3 py-2 rounded-lg bg-white text-black outline-none focus:bg-gray-50 duration-200 border border-gray-200 w-full ${className}`}
         ref={ref}
         {...props}
         id={id}
       />
     </div>
   );
 });

export default Input;




/**What This Component Does
It creates a reusable, styled <input> field that can also show a label above it.
You can control:
Input type (text, email, password, etc.)
Extra CSS (via className)
Label text
Use ref for direct access (useful in forms)

🧱 Line-by-Line Explanation
import React, { useId } from "react";


You import React and the useId hook.
👉 useId() automatically creates a unique ID for each input (useful when you have multiple inputs on one page).

const Input = React.forwardRef(function Input(
  { label, type = "text", className = "", ...props },
  ref
) {


This defines a reusable component using React.forwardRef.
Why forwardRef?
It allows parent components to directly access this input (for example, to focus it).

Inside the parentheses:

{ label, type, className, ...props } → these are the props you can pass.

ref → a reference that gets forwarded to the <input> element.

Prop	Meaning	Default
label	Text label shown above the input	none
type	Input type (text, email, password, etc.)	"text"
className	Extra styling you want to add	""
...props	Any other input attributes (placeholder, onChange, etc.)	—
const id = useId();


👉 Creates a unique ID for this input.
You’ll use it in both the <label> and <input> so they’re linked.

return (
  <div className="w-full">
    {label && (
      <label className="inline-block mb-1 pl-1" htmlFor={id}>
        {label}
      </label>
    )}


Wraps everything in a <div> (so the label and input stay together).
If the user passed a label, it shows it using a <label> tag.
htmlFor={id} connects the label to the input (so clicking the label focuses the input).

    <input
      type={type}
      className={`px-3 py-2 rounded-lg bg-white text-black outline-none focus:bg-gray-50 duration-200 border border-gray-200 w-full ${className}`}
      ref={ref}
      {...props}
      id={id}
    />
  </div>
);


This is the input box itself:
type={type} → decides what kind of input it is (text, password, etc.).
className → Tailwind styling for padding, color, borders, and focus effect.
ref={ref} → lets parent components directly control this input.
{...props} → spreads any extra props (like placeholder, onChange, value, etc.).
id={id} → connects the label and input.
export default Input;


Exports it so you can use it in other components.

✅ In Simple Terms
This Input component is a ready-made input box that:
Looks clean and consistent everywhere.
Can easily show a label.
Supports all normal input props.
Can be controlled with a ref (for focusing or reading value).

🧠 Example Usage
<Input
  label="Email"
  type="email"
  placeholder="Enter your email"
  onChange={(e) => setEmail(e.target.value)}
/>

<Input
  label="Password"
  type="password"
  placeholder="Enter your password"
/>


You’ll get:

Email
[   Enter your email     ]

Password
[   Enter your password  ]


Each will have its own unique ID automatically — no need to manually write one. */