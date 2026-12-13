import { createMemo } from 'solid-js';
import { useClock } from '../clock.js';
import {
  formatHeaderTime,
  formatMinutesAgo,
  getMinutesAgoFromTimestamp,
  getTimePillClassFromMinutes
} from '../lib/time.js';

export function TimeLabel(props) {
  const now = useClock();
  const minutes = createMemo(() =>
    getMinutesAgoFromTimestamp(props.checkedOutAtMs, now())
  );
  const pillClass = createMemo(() =>
    getTimePillClassFromMinutes(
      props.checkedOutAtMs,
      props.confirmed,
      minutes()
    )
  );

  return (
    <div
      class={[props.baseClass, pillClass()]}
      data-child-id={props.childId}
    >
      {formatMinutesAgo(minutes())}
    </div>
  );
}

export function HeaderTime() {
  const now = useClock();
  const text = createMemo(() => formatHeaderTime(now()));
  return <>{text()}</>;
}
