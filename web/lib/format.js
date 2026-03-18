export function formatTimestamp(unixSeconds) {
  if (!unixSeconds || unixSeconds === 0n) return "-";
  const date = new Date(Number(unixSeconds) * 1000);
  return date.toLocaleString();
}

export function shortAddress(address) {
  if (!address || address.length < 10) return address || "Not connected";
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}
