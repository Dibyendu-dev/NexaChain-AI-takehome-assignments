import cron from 'node-cron';
import { processDailyROI } from '../services/ROIService.js';

export function startROICron() {
  cron.schedule('0 0 * * *', async () => {
    console.log('[ROI Cron] Starting daily ROI processing...');
    try {
      const result = await processDailyROI();
      console.log(
        `[ROI Cron] Complete — processed: ${result.processed}, skipped: ${result.skipped}, errors: ${result.errors.length}`
      );
      if (result.errors.length > 0) {
        console.error('[ROI Cron] Errors:', result.errors);
      }
    } catch (error) {
      console.error('[ROI Cron] Failed:', error.message);
    }
  });

  console.log('[ROI Cron] Scheduled for 00:00 daily');
}
