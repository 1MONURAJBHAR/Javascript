import React, { useId } from "react";

function Select({ options, label, className, ...props }, ref) {

  
  const id = useId();
//Generates a unique, stable ID for this component.
//This ID will be assigned to both <label htmlFor> and <select id>, linking them for accessibility.

  return (
    <div className="w-full">
      {/**If the label prop is provided, it renders a <label> element.
          The htmlFor={id} attribute connects the label with the corresponding <select> field.
          Currently, the className is empty (""), but you can style it if needed. */}
      {label && (
        <label htmlFor={id} className="">
          {label}
        </label>
      )}
      {/** The ...props ensures this select can still receive event handlers or other attributes from its parent.*/}
      <select
        {...props}
        id={id}
        ref={ref}
        className={`px-3 py-2 rounded-lg bg-white text-black outline-none focus:bg-gray-50 duration-200 border border-gray-200 w-full ${className}`}
      >
        {options?.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}

        {/**Loops through the options array.
            For each option, it renders an <option> tag.
            The same string is used as both key, value, and inner text. */}
      </select>
    </div>
  );
}

export default React.forwardRef(Select);
/**This line makes the component support refs using forwardRef.
That means if a parent (e.g., a form using React Hook Form) needs to directly reference this <select> input, it will work properly. 

This component creates a fully customizable, accessible dropdown input with Tailwind styles and React Hook Form compatibility.*/




/**| Prop        | Purpose                                                               |
| ----------- | --------------------------------------------------------------------- |
| `options`   | An array of values for the dropdown menu.                             |
| `label`     | Optional text label shown above the select box.                       |
| `className` | Custom styling classes you can pass from the parent component        .|
| `...props`  | Any extra props like `onChange`, `value`, or `name`.                  |
| `ref`       | Used to forward a reference for React Hook Form or direct DOM access. |




| Concept              | Explanation                                                              |
| -------------------- | ------------------------------------------------------------------------ |
| **Purpose**          | Custom, styled reusable `<select>` dropdown                              |
| **useId()**          | Generates a unique ID for label–select pairing                           |
| **forwardRef()**     | Allows passing a ref for external control (important for form libraries) |
| **options prop**     | Dynamically generates list items                                         |
| **Tailwind classes** | Gives a clean, modern UI                                                 |
| **...props**         | Keeps it flexible for events/attributes                                  |
*/