export async function release(api, target) {
  const previous = await api.current();
  await api.activate(target);
  for (let attempt = 0; attempt < 3; attempt++) {
    const version = await api.current();
    if (version === target) return api.publish(target);
    if (version !== previous) throw new Error("Deployment changed");
  }
  throw new Error("Activation timed out");
}
