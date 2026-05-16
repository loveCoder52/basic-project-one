import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
    users: []
}

export const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        addUser: (state, action) => {
            const user = {
                id: nanoid(),
                username: action.payload
            }
            state.users.push(user)
        },
        setUsers: (state, action) => {
            state.users = action.payload
        }
    }
})

export const { addUser, setUsers } = userSlice.actions

export default userSlice.reducer