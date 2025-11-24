export async function loadClientConfig(clientId) {
  try {
    const config = await import(`./${clientId}.json`);
    return config.default;
  } catch (error) {
    console.warn(`Config for ${clientId} not found. Using default config.`);
    const config = await import(`./default.json`);
    return config.default;
  }
}
