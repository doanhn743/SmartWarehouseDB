
import { Injectable } from '@angular/core';

/* Private types ---------------------------------------------------------------------------------*/
type LogLevel = 'debug' | 'info' | 'warn' | 'error';
const COMPONENT_ENABLE_MAP = new Map<string, boolean>([
  ['_DashboardPage', true],
  ['_QrScan', true]
]);

interface LogEntry {
  readonly tag: string;
  readonly level: LogLevel;
  readonly message: unknown;
  readonly timestamp: unknown;
  readonly context?: unknown;
  readonly data?: unknown;
}

/* Public types ----------------------------------------------------------------------------------*/

@Injectable({
  providedIn: 'root',
})
export class LoggingService {
  
  /* Private properties --------------------------------------------------------------------------*/
  private readonly isEnabled = true;
  private readonly minLevel: LogLevel = 'debug';

  private readonly levelPriority: Record<LogLevel, number> = {
    debug: 0,
    info: 1,
    warn: 2,
    error: 3,
  };

  /* Public properties ---------------------------------------------------------------------------*/

  /* Constructor ---------------------------------------------------------------------------------*/

  /* Private methods -----------------------------------------------------------------------------*/
  private log(
    tag: string,
    level: LogLevel,
    message: unknown,
    data?: unknown,
  ): void {
    if (!this.isEnabled) {
      return;
    }

    if (!this.isAllowedLevel(level)) {
      return;
    }

    if (COMPONENT_ENABLE_MAP.get(tag) === false) {
      return;
    }    

    const entry: LogEntry = {
      tag,
      level,
      message,
      timestamp: new Date().toISOString(),
      data,
    };

    this.output(entry);
  }

  private isAllowedLevel(level: LogLevel): boolean {
    return (
      this.levelPriority[level]
      >= this.levelPriority[this.minLevel]
    );
  }

  private output(entry: LogEntry): void {
    const prefix = `[${entry.timestamp}] [${entry.level.toUpperCase()}]`;

    switch (entry.level) {
      case 'debug':
        console.debug(prefix, entry.tag, entry.message, entry.data ?? '');
        break;

      case 'info':
        console.info(prefix, entry.tag, entry.message, entry.data ?? '');
        break;

      case 'warn':
        console.warn(prefix, entry.tag, entry.message, entry.data ?? '');
        break;

      case 'error':
        console.error(prefix, entry.tag, entry.message, entry.data ?? '');
        break;

      default:
        console.log(prefix, entry.tag, entry.message, entry.data ?? '');
    }
  }

  /* Public methods ------------------------------------------------------------------------------*/
  public debug(
    tag: string,
    message: unknown,
    ...data: unknown[]
  ): void {
    this.log(tag, 'debug', message, data);
  }

  public info(
    tag: string,
    message: unknown,
    ...data: unknown[]
  ): void {
    this.log(tag, 'info', message, data);
  }

  public warn(
    tag: string,
    message: unknown,
    ...data: unknown[]
  ): void {
    this.log(tag, 'warn', message, data);
  }  

  public error(
    tag: string,
    message: unknown,
    ...data: unknown[]
  ): void {
    this.log(tag, 'error', message, data);
  }
}

/* END OF FILE ************************************************************************************/