 - What is JSX, and why is it used?
 Ans:JSX (JavaScript XML) is a syntax extension for JavaScript that looks similar to HTML but is used in React.
 Makes code more readable and declarative.
 Easier to write UI components.
 Allows embedding JavaScript logic inside UI using {}.

 - What is the difference between State and Props?
 Ans:
 State:[Internal data of a component,Controlled by the component itself,To manage component’s local changes]
 Props:[Data passed from parent to child component,Controlled by the parent,To pass data & functions between components]

 - What is the useState hook, and how does it work?
 Ans:useState is a React Hook that allows you to add and manage state in a functional component.
 count is stores the current state value.
 setCount are function used to update the state.
 Updating the state triggers a re-render of the component with the new value.

 - How can you share state between components in React?
 Props is Pass state from a parent component to child components.
Lifting State Up are  Move state to the closest common parent so multiple children can access it.
Context API are Share state globally without passing props manually.

 - How is event handling done in React?
 In React, events are handled similar to DOM events but with camelCase syntax and by passing a function.
 Event handlers are written in camelCase (onClick, not onclick).
 Pass a function reference, not a function call (onClick={handleClick} not onClick={handleClick()}).
