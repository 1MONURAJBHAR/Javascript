import React from 'react'
import useTheme from '../Context/theme.js';

export default function ThemeBtn() {

    const { themeMode, darkTheme, lightTheme} = useTheme()

    const onChangeBtn = (e) => {
      const darkModeStatus = e.currentTarget.checked; //e.currentTarget--> refers to the dom element that the event handler is attached to (i.e: the input element). .checked--> it will check that the button is checked or not, checked-->"true", unchecked-->"false"
        if (darkModeStatus) {
           darkTheme();
        } else {
            lightTheme();
       }
    }


  return (
    <label className="relative inline-flex items-center cursor-pointer">
      <input type="checkbox" value="" className="sr-only peer" onChange={onChangeBtn} checked={themeMode=== "dark"} />  {/**The checkbox will appear checked (✅) only when themeMode is equal to "dark". If themeMode is "light", the checkbox will appear unchecked (⬜). */}
      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
      <span className="ml-3 text-sm font-medium text-gray-900">
        Toggle Theme
      </span>
    </label>
  );
}
















/**First, What is e?
 * 
In React event handlers (like onChange, onClick, etc.),
e stands for the event object that React passes automatically.

Example:

function handleChange(e) {
  console.log(e);
}


When you attach it to an input:
<input type="checkbox" onChange={handleChange} />
React calls your function every time the checkbox is clicked, passing in the event object.

🧩 Now, What is e.currentTarget?
e.currentTarget refers to the DOM element that the event handler is attached to.
In this case, it’s the <input> element itself.

So, inside:
<input type="checkbox" onChange={(e) => console.log(e.currentTarget)} />


e.currentTarget is the actual checkbox DOM element.

✅ Finally, What is .checked?
The .checked property is a boolean that tells whether a checkbox (or radio button) is checked or not.

So:
e.currentTarget.checked


returns:
true → if the checkbox is checked ✅
false → if it’s unchecked ⬜

⚙️ Example
function handleChange(e) {
  console.log(e.currentTarget.checked);
}

<input 
  type="checkbox" 
  onChange={handleChange}
/>


When you check/uncheck the box:
Checking → logs true
Unchecking → logs false

💡 Real-world Example in Dark Mode Toggle
const handleThemeChange = (e) => {
  if (e.currentTarget.checked) {
    setThemeMode("dark");
  } else {
    setThemeMode("light");
  }
};

return (
  <input
    type="checkbox"
    checked={themeMode === "dark"}
    onChange={handleThemeChange}
  />
);


✅ Here:
When checkbox is checked → sets dark theme
When unchecked → sets light theme



| Expression                | Meaning                                                |
| ------------------------- | ------------------------------------------------------ |
| `e`                       | React event object                                     |
| `e.currentTarget`         | The element that triggered the event (the checkbox)    |
| `e.currentTarget.checked` | Boolean — whether checkbox is checked (`true`/`false`) |
*/