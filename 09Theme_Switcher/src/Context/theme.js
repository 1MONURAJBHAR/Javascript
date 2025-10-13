import { createContext, useContext } from 'react';  //directly import createContext & useContext from react by destructuring.

//Here functions are just declared not defined
/**The function is declared — yes, a function exists with that name.
The function is not really defined with behavior — it has no implementation */
export const ThemeContext = createContext({  //We can add the default "variables" and "functions/methods" in ThemeContext while creating it.
    themeMode: "light",
    darkTheme: () => { },   
    lightTheme: () => { },
})


export const ThemeProvider = ThemeContext.Provider  //we can directly access all values of "ThemeContext" by using this "ThemeProvider".

export default function useTheme() {  //Now we can directly import  "const { themeMode,darkTheme,lightTheme}  = useTheme()"
    return useContext(ThemeContext);
}