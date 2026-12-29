export const initialState = { count: 0 }

// Takes old state and action, returns new state
export function counterReducer(state, action) {
  switch (action.type) {
    case 'increment':
      return { count: state.count + 1 }
    case 'decrement':
      return { count: state.count - 1 }
    case 'add':
      return { count: state.count + action.payload }
    case 'reset':
      return initialState
    default:
      return state
  }
}
