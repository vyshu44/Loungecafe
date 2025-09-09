
export enum EnvLabel {
  mode = "App Mode",
  url = "apiBaseURL",
}

export default function getEnvironmentVariables(label: EnvLabel): string {
  const runtimeConfig = useRuntimeConfig();
  switch (label) {
    case EnvLabel.mode:
      return runtimeConfig.public.mode;
    case EnvLabel.url:
      return runtimeConfig.public.apiBaseUrl;
    default:
      return "";
  }
}
