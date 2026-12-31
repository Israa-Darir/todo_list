export default function StatePanel({ state }) {
  return <pre dir="ltr">{JSON.stringify(state, null, 2)}</pre>;
}
