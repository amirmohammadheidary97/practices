Practical decision rule

Scenario | Preferred choice
Input value, modal visibility => useState
Complex local state transitions => useReducer
Theme, locale, auth configuration => Context
Compound components => Context
Complex shared state without external library => Context + useReducer
Cross-module application state => Zustand
Server state and caching => TanStack Query

Important: Context is not automatically better than Zustand for shared state. For frequently changing state, Zustand's selective subscriptions often provide better rendering control.

difference between consume and subscribe :

// Subscribes only to count
const count = useStore((state) => state.count);

// Reads current value without subscribing
const count = useStore.getState().count;

\*\* : Unlike Zustand's getState(), Context has no built-in imperative API for reading its current value without subscribing.
