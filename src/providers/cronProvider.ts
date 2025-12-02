import cron from 'node-cron';
import config from '../config';

export class CronProvider {
  static scheduleEmailFetcher(callback: () => void) {
    cron.schedule(config.cron.emailFetcher, callback);
    console.log('Email fetcher cron job scheduled');
  }

  static scheduleInterviewAssignment(callback: () => void) {
    cron.schedule(config.cron.scheduler, callback);
    console.log('Interview assignment cron job scheduled');
  }
}
