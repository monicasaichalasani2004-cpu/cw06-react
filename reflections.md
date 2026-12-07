# CW-06 — Reflection notes
Monica Sai Chalasani

These are draft concept responses based on the five core modules, not the exact learning hub prompts. Review and personalize after running the project.

1. **HelloWorld and JSX:** JSX allows HTML-like markup inside JavaScript. A class component extends Component and its render method returns the elements shown on the page. JSX uses className instead of class for CSS classes.

2. **Counter and state:** The count belongs to the Counter component's state. Clicking Increase or Decrease calls setState using the previous count. React updates the displayed number when state changes. Reset sets the count back to zero.

3. **List and props:** App passes the inventory array to List through the items prop. List uses map to turn each object into a list element. Each element has a stable key so React can track it when the list changes.

4. **FilteredList:** The search text and category are stored in state. The filter compares names without case sensitivity and checks the selected category. Both conditions must match, except that All accepts any category. An empty result displays a message instead of a blank list.

5. **App integration and styling:** App combines the components and shares the same inventory data with List and FilteredList. The stylesheet uses consistent spacing, green accents, and a responsive two-column layout that becomes one column on smaller screens. A live deployment should be tested separately from the local app.
