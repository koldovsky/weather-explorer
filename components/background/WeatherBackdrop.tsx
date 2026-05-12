import type { WeatherKind } from "@/lib/weather/icons";
import styles from "./Backdrop.module.css";

type ThemeKey =
  | "clear-day"
  | "clear-night"
  | "partly-cloudy"
  | "cloudy"
  | "rain"
  | "snow"
  | "thunder"
  | "fog"
  | "drizzle";

type Props = {
  kind: WeatherKind;
  isNight: boolean;
};

function themeOf(kind: WeatherKind, isNight: boolean): ThemeKey {
  if (kind === "clear") return isNight ? "clear-night" : "clear-day";
  return kind;
}

export function WeatherBackdrop({ kind, isNight }: Props) {
  const theme = themeOf(kind, isNight);
  const rootClass = `${styles.root} ${styles[`kind-${theme}`] ?? ""}`;

  return (
    <div
      aria-hidden
      data-kind={theme}
      data-night={isNight ? "true" : "false"}
      className={rootClass}
    >
      <div className={styles.gradient} />
      {renderLayers(theme)}
    </div>
  );
}

function renderLayers(theme: ThemeKey) {
  switch (theme) {
    case "clear-day":
      return <div className={`${styles.layer} ${styles.sun}`} />;
    case "clear-night":
      return (
        <>
          <div className={`${styles.layer} ${styles.stars}`} />
          <div className={`${styles.layer} ${styles.moon}`} />
        </>
      );
    case "partly-cloudy":
      return (
        <>
          <div className={`${styles.layer} ${styles.cloud} ${styles.cloudA}`} />
          <div className={`${styles.layer} ${styles.cloud} ${styles.cloudC}`} />
        </>
      );
    case "cloudy":
      return (
        <>
          <div className={`${styles.layer} ${styles.cloud} ${styles.cloudA}`} />
          <div className={`${styles.layer} ${styles.cloud} ${styles.cloudB}`} />
          <div className={`${styles.layer} ${styles.cloud} ${styles.cloudC}`} />
        </>
      );
    case "rain":
    case "drizzle":
      return (
        <>
          <div className={`${styles.layer} ${styles.cloud} ${styles.cloudB}`} />
          <div className={`${styles.layer} ${styles.rain}`} />
        </>
      );
    case "snow":
      return (
        <>
          <div className={`${styles.layer} ${styles.cloud} ${styles.cloudB}`} />
          <div className={`${styles.layer} ${styles.snow}`} />
        </>
      );
    case "thunder":
      return (
        <>
          <div className={`${styles.layer} ${styles.cloud} ${styles.cloudB}`} />
          <div className={`${styles.layer} ${styles.rain}`} />
          <div className={`${styles.layer} ${styles.flash}`} />
        </>
      );
    case "fog":
      return (
        <>
          <div className={`${styles.layer} ${styles.fogBand} ${styles.fogA}`} />
          <div className={`${styles.layer} ${styles.fogBand} ${styles.fogB}`} />
        </>
      );
    default:
      return null;
  }
}
