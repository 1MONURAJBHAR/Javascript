import { createSlice } from "@reduxjs/toolkit"

const initialState = {
    status: false,    // could be true or false
    userData: null,   // stores the logged-in user's data
}

const authSlice = createSlice({
  name: "auth",          // slice name, used for action types like "auth/login"
  initialState,          // starting state
  reducers: {            // functions that modify state
        login: (state, action) => {
            state.status = true;
            state.userData = action.payload.userData;
        },
        logout: (state) => {
            state.status = false;
            state.userData = null;
        }
    }
});

export const { login, logout } = authSlice.actions;

export default authSlice.reducer;


/**| Concept                            | Meaning                                      |
| ---------------------------------- | -------------------------------------------- |
| `createSlice`                      | Creates reducers + actions together          |
| `initialState`                     | Default values for `auth` state              |
| `login()`                          | Sets `status = true` and stores user data    |
| `logout()`                         | Resets `status = false` and clears user data |
| `export default authSlice.reducer` | The function that updates the Redux store    |
| `export const { login, logout }`   | Ready-made actions to dispatch               |
 */