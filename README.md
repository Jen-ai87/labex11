# Redux + JWT Demo App

A simple login app that shows how Redux and JWT tokens work together.

## What it does

This is a basic authentication app where you can log in and see how the state changes. When you log in, it creates a JWT token and stores it in Redux. You can see the token and what's inside it.

## How to run it

```bash
npm install
npm start
```

The app will open at http://localhost:3000

## Login credentials

- Username: any username
- Password: `password123`

## What you'll see

After logging in, the app shows:
- Your current user state
- The JWT token that was created
- What's inside the token (decoded)
- How Redux manages all of this

## Redux concepts covered

**State** - The app keeps track of user info, token, and whether you're logged in

**Store** - Everything is saved in one central place (check store.js)

**Reducer** - The authReducer function handles what happens when you login or logout

**Actions** - login() and logout() are the actions you can trigger

**Dispatch** - When you click the login button, dispatch sends the action to the store

**Subscribe** - The app automatically updates when the state changes (using useSelector)

## JWT token

The app creates a JWT token when you log in. This token contains your username and role, and it expires in 1 hour. In a real app, the backend would create this token, but here we're doing it in the frontend just to demonstrate how it works.

## Files

- `src/store.js` - Redux store, actions, and reducer
- `src/App.js` - Main component with login form
- `src/index.js` - Wraps app with Redux Provider

## Note

This is for learning purposes only. In a real application, you'd never generate JWT tokens on the frontend or store the secret key there. The backend would handle all of that.
