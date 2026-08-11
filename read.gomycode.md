Project Overview

This project demonstrates how to inspect and debug a React application containing:

Components
Props
State
State updates
Component hierarchy
Runtime debugging

The application contains a UserProfile component that receives props from App and a Counter component that manages its own state.

Component Structure
App
├── UserProfile
└── Counter
App

The App component manages the username state:

const [username, setUsername] = useState("Abdou");

The username is passed to UserProfile through props.

UserProfile

Receives:

name
profession

and displays the user's information.

Counter

Manages its own count state:

const [count, setCount] = useState(0);

The Increase button updates the counter.

React Developer Tools

React Developer Tools was used to inspect the application's component tree and examine:

Component hierarchy
Props
State values
State changes
Runtime behavior

The App, UserProfile, and Counter components were inspected individually.

Debugging Process
1. Inspecting the Component Tree

The React Developer Tools Components panel was opened to inspect the structure:

App
├── UserProfile
└── Counter

This made it possible to see how the components were connected.

2. Inspecting State

The App component was inspected to verify the username state.

Initial value:

username: "Abdou"

After clicking Change Username:

username: "Developer"

The change was reflected in the UserProfile component.

The Counter component was also inspected to verify its count state.

count: 0

After clicking Increase:

count: 1

The state continued increasing correctly.

3. Identifying the Bug

An intentional error was introduced into App.jsx.

Incorrect code:

<UserProfile
  name={userName}
  profession="Full Stack Developer"
/>

The application used userName, but the actual state variable was:

username

This resulted in an undefined variable error.

4. Fixing the Bug

The incorrect variable was replaced:

name={userName}

with:

name={username}

The corrected component became:

<UserProfile
  name={username}
  profession="Full Stack Developer"
/>
Final Result

After fixing the issue:

The application loads correctly.
UserProfile receives the correct props.
The username displays correctly.
The username can be changed using the button.
The counter state updates correctly.
React Developer Tools correctly displays the component tree, props, and state.
Technologies Used
React
Vite
JavaScript
CSS
React Developer Tools
Conclusion

This project demonstrated how React Developer Tools can be used to understand a component hierarchy, inspect props and state, identify incorrect values, and diagnose runtime problems.

The debugging process helped verify the flow of data from state in App to props in UserProfile and confirmed that state updates correctly trigger UI changes.