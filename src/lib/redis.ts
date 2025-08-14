// lib/redis-queue.ts
import { Redis } from '@upstash/redis';
const VTON_QUEUE:string=process.env.VTON_QUEUE!


class RedisQueue {
  private redis: Redis;
  private queueName: string;
  
  constructor(queueName: string = VTON_QUEUE) {
    this.redis = new Redis({
      url: process.env.UPSTASH_REDIS_REST_URL!,
      token: process.env.UPSTASH_REDIS_REST_TOKEN!,
    });
    this.queueName = queueName;
  }

  // Add job to queue (LPUSH - add to left/head)
  async addJob(jobData: VTONJobData): Promise<number> {
    try {
      const jobWithTimestamp = {
        ...jobData,
        queuedAt: new Date().toISOString()
      };
      
      const serializedJob = JSON.stringify(jobWithTimestamp);
      
      // Add to queue (LPUSH adds to head, workers pull from tail with RPOP)
      const queueLength = await this.redis.lpush(this.queueName, serializedJob);
      
      return queueLength;
      
    } catch (error) {
      console.error('❌ Error adding job to queue:', error);
      throw new Error(`Failed to add job to queue: ${error}`);
    }
  }

  // Get queue length for monitoring
  async getQueueLength(): Promise<number> {
    try {
      return await this.redis.llen(this.queueName);
    } catch (error) {
      console.error('❌ Error getting queue length:', error);
      throw new Error(`Failed to get queue length: ${error}`);
    }
  }

  // Get queue health info
  async getQueueHealth() {
    try {
      const length = await this.getQueueLength();
      
      return {
        queueLength: length,
        status: length === 0 ? 'empty' : length < 10 ? 'normal' : length < 50 ? 'busy' : 'overloaded',
        estimatedWaitTime: `${length * 3} seconds`, // Rough estimate
        timestamp: new Date().toISOString()
      };
    } catch (error) {
      return {
        queueLength: -1,
        status: 'error',
        // error: error.message
      };
    }
  }

  // Health check
  async healthCheck(): Promise<boolean> {
    try {
      const testKey = `health:${Date.now()}`;
      await this.redis.set(testKey, 'ok', { ex: 5 }); // 5 second expiry
      const result = await this.redis.get(testKey);
      await this.redis.del(testKey);
      
      return result === 'ok';
    } catch (error) {
      console.error('❌ Redis health check failed:', error);
      return false;
    }
  }
}

export default RedisQueue;
