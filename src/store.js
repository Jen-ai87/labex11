import { createStore } from 'redux';

// Initial STATE (0)
const initialState = {
  user: null,
  token: null,
  isAuthenticated: false,
  message: ''
};

// ACTION TYPES (3)
const LOGIN = 'LOGIN';
const LOGOUT = 'LOGOUT';
const SET_MESSAGE = 'SET_MESSAGE';

// Helper function to create JWT token 
function createJWTToken(username, role) {
  // JWT has 3 parts: header.payload.signature
  const header = { alg: 'HS256', typ: 'JWT' };
  const payload = { 
    username, 
    role, 
    iat: Math.floor(Date.now() / 1000),
    exp: Math.floor(Date.now() / 1000) + (60 * 60) // 1 hour expiry
  };
  
  // Base64 encoded string
  const encodedHeader = btoa(JSON.stringify(header));
  const encodedPayload = btoa(JSON.stringify(payload));
  const signature = btoa(`${encodedHeader}.${encodedPayload}.secret`);
  
  return `${encodedHeader}.${encodedPayload}.${signature}`;
}

// ACTION CREATORS (3)
export const login = (username, password) => {
  // Simulate login - in real app, this would be an API call
  if (username && password === 'password123') {
    // Generate JWT token
    const token = createJWTToken(username, 'user');
    
    return {
      type: LOGIN,
      payload: { username, token }
    };
  }
  
  return {
    type: SET_MESSAGE,
    payload: 'Invalid credentials'
  };
};

export const logout = () => ({
  type: LOGOUT
});

// REDUCER (2) - pure function that updates state based on actions
function authReducer(state = initialState, action) {
  switch (action.type) {
    case LOGIN:
      return {
        ...state,
        user: action.payload.username,
        token: action.payload.token,
        isAuthenticated: true,
        message: 'Login successful!'
      };
    
    case LOGOUT:
      return {
        ...state,
        user: null,
        token: null,
        isAuthenticated: false,
        message: 'Logged out'
      };
    
    case SET_MESSAGE:
      return {
        ...state,
        message: action.payload
      };
    
    default:
      return state;
  }
}

// STORE (1) - holds the entire state of the app
const store = createStore(authReducer);

export default store;